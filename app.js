(()=>{var Gc=0,Il=1,Wc=2;var Pl=1,qc=2,vi=3,Ii=0,Rn=1,mn=2,Fi=0,ds=1,Fr=2,Ll=3,Ul=4,Oi=5,Ji=100,Xc=101,Yc=102,Zc=103,Jc=104,jc=200,ui=201,$c=202,Kc=203,Ta=204,ji=205,Qc=206,tu=207,eu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,Ya=0,Za=1,Ja=2,ps=3,ja=4,$a=5,Ka=6,Qa=7,Dl=0,lu=1,cu=2,hi=0,uu=1,hu=2,fu=3,du=4,pu=5,mu=6,gu=7;var Nl=300,Ss=301,bs=302,to=303,eo=304,Or=306,ms=1e3,Zi=1001,wa=1002,Sn=1003,vu=1004;var Br=1005;var ln=1006,no=1007;var In=1008;var si=1009,Fl=1010,Ol=1011,sr=1012,rr=1013,ri=1014,Yn=1015,es=1016,io=1017,so=1018,ar=1020,Bl=35902,zl=35899,kl=1021,Vl=1022,bn=1023,Zs=1026,or=1027,zr=1028,ro=1029,Hl=1030,ao=1031;var lr=1033,kr=33776,Vr=33777,Hr=33778,Gr=33779,oo=35840,lo=35841,co=35842,uo=35843,ho=36196,fo=37492,po=37496,mo=37808,go=37809,vo=37810,xo=37811,_o=37812,yo=37813,Mo=37814,So=37815,bo=37816,To=37817,wo=37818,Eo=37819,Ao=37820,Co=37821,Ro=36492,Io=36494,Po=36495,Lo=36283,Uo=36284,Do=36285,No=36286;var Sr=2300,Ea=2301,Sa=2302,Tl=2400,wl=2401,El=2402;var xu=3200,_u=3201;var yu=0,Mu=1,Tn="",$n="srgb",Pi="srgb-linear",br="linear",Xe="srgb";var fs=7680;var Al=519,Su=512,bu=513,Tu=514,Gl=515,wu=516,Eu=517,Au=518,Cu=519,Cl=35044,Wl=35048;var Zn="300 es",ci=2e3,Tr=2001;var Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,Aa=180/Math.PI;function Wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function Qo(i,t,e){return(1-e)*i+e*t}function vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],p=r[o+1],x=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=x,t[e+3]=S;return}if(f!==S||c!==h||l!==p||u!==x){let m=1-a,d=c*h+l*p+u*x+f*S,C=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let D=Math.sqrt(w),I=Math.atan2(D,d*C);m=Math.sin(m*I)/D,a=Math.sin(a*I)/D}let T=a*C;if(c=c*m+h*T,l=l*m+p*T,u=u*m+x*T,f=f*m+S*T,m===1-a){let D=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=D,l*=D,u*=D,f*=D}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*p-l*h,t[e+1]=c*x+u*h+l*f-a*p,t[e+2]=l*x+u*p+a*h-c*f,t[e+3]=u*x-a*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new H,Ec=new qn,Ee=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],S=s[0],m=s[3],d=s[6],C=s[1],w=s[4],T=s[7],D=s[2],I=s[5],R=s[8];return r[0]=o*S+a*C+c*D,r[3]=o*m+a*w+c*I,r[6]=o*d+a*T+c*R,r[1]=l*S+u*C+f*D,r[4]=l*m+u*w+f*I,r[7]=l*d+u*T+f*R,r[2]=h*S+p*C+x*D,r[5]=h*m+p*w+x*I,r[8]=h*d+p*T+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,x=e*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=f*S,t[1]=(s*l-u*n)*S,t[2]=(a*n-s*o)*S,t[3]=h*S,t[4]=(u*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=p*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Ee;function ql(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=Js("canvas");return i.style.display="block",i}var Ac={};function js(i){i in Ac||(Ac[i]=!0,console.warn(i))}function Iu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cc=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uh(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xe&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:br,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),i}var ke=Uh();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Js("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dh=0,$s=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nh=0,il=new H,Cn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=ln,o=In,a=bn,c=si,l=i.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Wr(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Nl;Cn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],x=c[9],S=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,T=(p+1)/2,D=(d+1)/2,I=(u+h)/4,R=(f+S)/4,P=(x+m)/4;return w>T&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=R/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=I/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=P/r),this.set(n,s,r,e),this}let C=Math.sqrt((m-x)*(m-x)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(f-S)/C,this.z=(h-u)/C,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Cn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),sa.subVectors(this.max,xr),Ns.subVectors(t.a,xr),Fs.subVectors(t.b,xr),Os.subVectors(t.c,xr),Vi.subVectors(Fs,Ns),Hi.subVectors(Os,Fs),ls.subVectors(Ns,Os);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-ls.y,ls.x,0];return!sl(e,Ns,Fs,Os,sa)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,Ns,Fs,Os,sa))?!1:(ra.crossVectors(Vi,Hi),e=[ra.x,ra.y,ra.z],sl(e,Ns,Fs,Os,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new H,new H,new H,new H,new H,new H,new H,new H],ai=new H,ia=new $i,Ns=new H,Fs=new H,Os=new H,Vi=new H,Hi=new H,ls=new H,xr=new H,sa=new H,ra=new H,cs=new H;function sl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Fh=new $i,_r=new H,rl=new H,Ks=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(rl)),this.expandByPoint(_r.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wi=new H,al=new H,aa=new H,Gi=new H,ol=new H,oa=new H,ll=new H,Qs=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){al.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(al);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=Gi.dot(this.direction),c=-Gi.dot(aa),l=Gi.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){let S=1/u;f*=S,h*=S,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(al).addScaledVector(aa,h),p}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){ol.subVectors(e,t),oa.subVectors(n,t),ll.crossVectors(ol,oa);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let c=a*this.direction.dot(oa.crossVectors(Gi,oa));if(c<0)return null;let l=a*this.direction.dot(ol.cross(Gi));if(l<0||c+l>o)return null;let u=-a*Gi.dot(ll);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,h,p,x,S,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,h,p,x,S,m)}set(t,e,n,s,r,o,a,c,l,u,f,h,p,x,S,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,p=o*f,x=a*u,S=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=h-S*l,e[9]=-a*c,e[2]=S-h*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,p=c*f,x=l*u,S=l*f;e[0]=h+S*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=S+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,p=c*f,x=l*u,S=l*f;e[0]=h-S*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=S-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,p=o*f,x=a*u,S=a*f;e[0]=c*u,e[4]=x*l-p,e[8]=h*l+S,e[1]=c*f,e[5]=S*l+h,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,p=o*l,x=a*c,S=a*l;e[0]=c*u,e[4]=S-h*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+x,e[10]=h-S*f}else if(t.order==="XZY"){let h=o*c,p=o*l,x=a*c,S=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+S,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=S*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Oh,t,Bh)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Wi.crossVectors(n,Jn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Wi.crossVectors(n,Jn)),Wi.normalize(),la.crossVectors(Jn,Wi),s[0]=Wi.x,s[4]=la.x,s[8]=Jn.x,s[1]=Wi.y,s[5]=la.y,s[9]=Jn.y,s[2]=Wi.z,s[6]=la.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],S=n[6],m=n[10],d=n[14],C=n[3],w=n[7],T=n[11],D=n[15],I=s[0],R=s[4],P=s[8],_=s[12],y=s[1],E=s[5],B=s[9],et=s[13],X=s[2],rt=s[6],J=s[10],at=s[14],j=s[3],mt=s[7],It=s[11],zt=s[15];return r[0]=o*I+a*y+c*X+l*j,r[4]=o*R+a*E+c*rt+l*mt,r[8]=o*P+a*B+c*J+l*It,r[12]=o*_+a*et+c*at+l*zt,r[1]=u*I+f*y+h*X+p*j,r[5]=u*R+f*E+h*rt+p*mt,r[9]=u*P+f*B+h*J+p*It,r[13]=u*_+f*et+h*at+p*zt,r[2]=x*I+S*y+m*X+d*j,r[6]=x*R+S*E+m*rt+d*mt,r[10]=x*P+S*B+m*J+d*It,r[14]=x*_+S*et+m*at+d*zt,r[3]=C*I+w*y+T*X+D*j,r[7]=C*R+w*E+T*rt+D*mt,r[11]=C*P+w*B+T*J+D*It,r[15]=C*_+w*et+T*at+D*zt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],S=t[7],m=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*p-n*c*p)+S*(+e*c*p-e*l*h+r*o*h-s*o*p+s*l*u-r*c*u)+m*(+e*l*f-e*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+d*(-s*a*u-e*c*f+e*a*h+s*o*f-n*o*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],S=t[13],m=t[14],d=t[15],C=f*m*l-S*h*l+S*c*p-a*m*p-f*c*d+a*h*d,w=x*h*l-u*m*l-x*c*p+o*m*p+u*c*d-o*h*d,T=u*S*l-x*f*l+x*a*p-o*S*p-u*a*d+o*f*d,D=x*f*c-u*S*c-x*a*h+o*S*h+u*a*m-o*f*m,I=e*C+n*w+s*T+r*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return t[0]=C*R,t[1]=(S*h*r-f*m*r-S*s*p+n*m*p+f*s*d-n*h*d)*R,t[2]=(a*m*r-S*c*r+S*s*l-n*m*l-a*s*d+n*c*d)*R,t[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*p-n*c*p)*R,t[4]=w*R,t[5]=(u*m*r-x*h*r+x*s*p-e*m*p-u*s*d+e*h*d)*R,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*R,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*p+e*c*p)*R,t[8]=T*R,t[9]=(x*f*r-u*S*r-x*n*p+e*S*p+u*n*d-e*f*d)*R,t[10]=(o*S*r-x*a*r+x*n*l-e*S*l-o*n*d+e*a*d)*R,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*p-e*a*p)*R,t[12]=D*R,t[13]=(u*S*s-x*f*s+x*n*h-e*S*h-u*n*m+e*f*m)*R,t[14]=(x*a*s-o*S*s-x*n*c+e*S*c+o*n*m-e*a*m)*R,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*h+e*a*h)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,x=r*f,S=o*u,m=o*f,d=a*f,C=c*l,w=c*u,T=c*f,D=n.x,I=n.y,R=n.z;return s[0]=(1-(S+d))*D,s[1]=(p+T)*D,s[2]=(x-w)*D,s[3]=0,s[4]=(p-T)*I,s[5]=(1-(h+d))*I,s[6]=(m+C)*I,s[7]=0,s[8]=(x+w)*R,s[9]=(m-C)*R,s[10]=(1-(h+S))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,u=1/o,f=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),x,S;if(c)x=r/(o-r),S=o*r/(o-r);else if(a===ci)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Tr)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),x,S;if(c)x=1/(o-r),S=o/(o-r);else if(a===ci)x=-2/(o-r),S=-(o+r)/(o-r);else if(a===Tr)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new H,oi=new Be,Oh=new H(0,0,0),Bh=new H(1,1,1),Wi=new H,la=new H,Jn=new H,Ic=new Be,Pc=new qn,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zh=0,Lc=new H,zs=new qn,Ei=new Be,ca=new H,yr=new H,kh=new H,Vh=new qn,Uc=new H(1,0,0),Dc=new H(0,1,0),Nc=new H(0,0,1),Fc={type:"added"},Hh={type:"removed"},ks={type:"childadded",child:null},cl={type:"childremoved",child:null},ni=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Xn,n=new qn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ee}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(yr,ca,this.up):Ei.lookAt(ca,yr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hh),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Vh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ni.DEFAULT_UP=new H(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new H,Ai=new H,ul=new H,Ci=new H,Vs=new H,Hs=new H,Oc=new H,hl=new H,fl=new H,dl=new H,pl=new Pe,ml=new Pe,gl=new Pe,Yi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ai.subVectors(n,e),ul.subVectors(t,e);let o=li.dot(li),a=li.dot(Ai),c=li.dot(ul),l=Ai.dot(Ai),u=Ai.dot(ul),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,n),gl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ai.subVectors(t,e),li.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),li.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),hl.subVectors(t,n);let c=Vs.dot(hl),l=Hs.dot(hl);if(c<=0&&l<=0)return e.copy(n);fl.subVectors(t,s);let u=Vs.dot(fl),f=Hs.dot(fl);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Vs,o);dl.subVectors(t,r);let p=Vs.dot(dl),x=Hs.dot(dl);if(x>=0&&p<=x)return e.copy(r);let S=p*l-c*x;if(S<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Hs,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Oc.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(Oc,a);let d=1/(m+S+h);return o=S*d,a=h*d,e.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var He=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=Lh(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vl(o,r,t+1/3),this.g=vl(o,r,t),this.b=vl(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return ke.workingToColorSpace(Dn.copy(this),t),Math.round(Ue(Dn.r*255,0,255))*65536+Math.round(Ue(Dn.g*255,0,255))*256+Math.round(Ue(Dn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=$n){ke.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(ua);let n=Qo(qi.h,ua.h,e),s=Qo(qi.s,ua.s,e),r=Qo(qi.l,ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new He;He.NAMES=Pu;var Gh=0,gs=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=ds,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=ji,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ji&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vs=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new H,ha=new Ae,Wh=0,Wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}};var Ar=class extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cr=class extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qh=0,ti=new Be,xl=new ni,Gs=new H,jn=new $i,Mr=new $i,yn=new H,un=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?Cr:Ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,Mr.min),jn.expandByPoint(yn),yn.addVectors(jn.max,Mr.max),jn.expandByPoint(yn)):(jn.expandByPoint(Mr.min),jn.expandByPoint(Mr.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yn.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(t,l),yn.add(Gs)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new H,c[P]=new H;let l=new H,u=new H,f=new H,h=new Ae,p=new Ae,x=new Ae,S=new H,m=new H;function d(P,_,y){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),h.fromBufferAttribute(r,P),p.fromBufferAttribute(r,_),x.fromBufferAttribute(r,y),u.sub(l),f.sub(l),p.sub(h),x.sub(h);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(E),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(E),a[P].add(S),a[_].add(S),a[y].add(S),c[P].add(m),c[_].add(m),c[y].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let P=0,_=C.length;P<_;++P){let y=C[P],E=y.start,B=y.count;for(let et=E,X=E+B;et<X;et+=3)d(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let w=new H,T=new H,D=new H,I=new H;function R(P){D.fromBufferAttribute(s,P),I.copy(D);let _=a[P];w.copy(_),w.sub(D.multiplyScalar(D.dot(_))).normalize(),T.crossVectors(I,_);let E=T.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,E)}for(let P=0,_=C.length;P<_;++P){let y=C[P],E=y.start,B=y.count;for(let et=E,X=E+B;et<X;et+=3)R(t.getX(et+0)),R(t.getX(et+1)),R(t.getX(et+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,f=new H;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),p=0,x=0;for(let S=0,m=c.length;S<m;S++){a.isInterleavedBufferAttribute?p=c[S]*a.data.stride+a.offset:p=c[S]*u;for(let d=0;d<u;d++)h[x++]=l[p++]}return new Wn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new Be,us=new Qs,fa=new Ks,zc=new H,da=new H,pa=new H,ma=new H,_l=new H,ga=new H,kc=new H,va=new H,Fe=class extends ni{constructor(t=new un,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(_l.fromBufferAttribute(f,t),o?ga.addScaledVector(_l,u):ga.addScaledVector(_l.sub(e),u))}e.add(ga)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(fa.containsPoint(us.origin)===!1&&(us.intersectSphere(fa,zc)===null||us.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),us.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=h.length;x<S;x++){let m=h[x],d=o[m.materialIndex],C=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let T=C,D=w;T<D;T+=3){let I=a.getX(T),R=a.getX(T+1),P=a.getX(T+2);s=xa(this,d,t,n,l,u,f,I,R,P),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=x,d=S;m<d;m+=3){let C=a.getX(m),w=a.getX(m+1),T=a.getX(m+2);s=xa(this,o,t,n,l,u,f,C,w,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=h.length;x<S;x++){let m=h[x],d=o[m.materialIndex],C=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let T=C,D=w;T<D;T+=3){let I=T,R=T+1,P=T+2;s=xa(this,d,t,n,l,u,f,I,R,P),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let m=x,d=S;m<d;m+=3){let C=m,w=m+1,T=m+2;s=xa(this,o,t,n,l,u,f,C,w,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xh(i,t,e,n,s,r,o,a){let c;if(t.side===Rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ii,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(va);return l<e.near||l>e.far?null:{distance:l,point:va.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,da),i.getVertexPosition(c,pa),i.getVertexPosition(l,ma);let u=Xh(i,t,e,n,da,pa,ma,kc);if(u){let f=new H;Yi.getBarycoord(kc,da,pa,ma,f),s&&(u.uv=Yi.getInterpolatedAttribute(s,a,c,l,f,new Ae)),r&&(u.uv1=Yi.getInterpolatedAttribute(r,a,c,l,f,new Ae)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,c,l,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new H,materialIndex:0};Yi.getNormal(da,pa,ma,h.normal),u.face=h,u.barycoord=f}return u}var tr=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(f,2));function x(S,m,d,C,w,T,D,I,R,P,_){let y=T/R,E=D/P,B=T/2,et=D/2,X=I/2,rt=R+1,J=P+1,at=0,j=0,mt=new H;for(let It=0;It<J;It++){let zt=It*E-et;for(let Zt=0;Zt<rt;Zt++){let Xt=Zt*y-B;mt[S]=Xt*C,mt[m]=zt*w,mt[d]=X,l.push(mt.x,mt.y,mt.z),mt[S]=0,mt[m]=0,mt[d]=I>0?1:-1,u.push(mt.x,mt.y,mt.z),f.push(Zt/R),f.push(1-It/P),at+=1}}for(let It=0;It<P;It++)for(let zt=0;zt<R;zt++){let Zt=h+zt+rt*It,Xt=h+zt+rt*(It+1),re=h+(zt+1)+rt*(It+1),Se=h+(zt+1)+rt*It;c.push(Zt,Xt,Se),c.push(Xt,re,Se),j+=6}a.addGroup(p,j,_),p+=j,h+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Yh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var Lu={clone:Ts,merge:Fn},Zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zh,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ui=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new H,Vc=new Ae,Hc=new Ae,Mn=class extends Ui{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Hc),e.subVectors(Hc,Vc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,qs=1,Pa=class extends ni{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ws,qs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Ws,qs,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Ws,qs,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Ws,qs,t,e);a.layers=this.layers,this.add(a);let c=new Mn(Ws,qs,t,e);c.layers=this.layers,this.add(c);let l=new Mn(Ws,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Rr=class extends Cn{constructor(t=[],e=Ss,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tr(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Fi});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===In&&(e.minFilter=ln),new Pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Nn=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},jh={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),d=this._getHandJoint(l,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var mi=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gi=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Sn,u=Sn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var yl=new H,$h=new H,Kh=new Ee,ei=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yl.subVectors(n,e).cross($h.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kh.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Ks,Qh=new Ae(.5,.5),_a=new H,Ir=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],S=r[9],m=r[10],d=r[11],C=r[12],w=r[13],T=r[14],D=r[15];if(s[0].setComponents(l-o,p-u,d-x,D-C).normalize(),s[1].setComponents(l+o,p+u,d+x,D+C).normalize(),s[2].setComponents(l+a,p+f,d+S,D+w).normalize(),s[3].setComponents(l-a,p-f,d-S,D-w).normalize(),n)s[4].setComponents(c,h,m,T).normalize(),s[5].setComponents(l-c,p-h,d-m,D-T).normalize();else if(s[4].setComponents(l-c,p-h,d-m,D-T).normalize(),e===ci)s[5].setComponents(l+c,p+h,d+m,D+T).normalize();else if(e===Tr)s[5].setComponents(c,h,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Qh.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_a.x=s.normal.x>0?t.max.x:t.min.x,_a.y=s.normal.y>0?t.max.y:t.min.y,_a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends Cn{constructor(t,e,n,s,r=ln,o=ln,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}};var Lr=class extends Cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xs=class extends Cn{constructor(t,e,n=ri,s,r,o,a=Sn,c=Sn,l,u=Zs,f=1){if(u!==Zs&&u!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ur=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var _s=class i extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,u=new Ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dr=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,S=[],m=n/2,d=0;C(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(p,2));function C(){let T=new H,D=new H,I=0,R=(e-t)/n;for(let P=0;P<=r;P++){let _=[],y=P/r,E=y*(e-t)+t;for(let B=0;B<=s;B++){let et=B/s,X=et*c+a,rt=Math.sin(X),J=Math.cos(X);D.x=E*rt,D.y=-y*n+m,D.z=E*J,f.push(D.x,D.y,D.z),T.set(rt,R,J).normalize(),h.push(T.x,T.y,T.z),p.push(et,1-y),_.push(x++)}S.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let y=S[_][P],E=S[_+1][P],B=S[_+1][P+1],et=S[_][P+1];(t>0||_!==0)&&(u.push(y,E,et),I+=3),(e>0||_!==r-1)&&(u.push(E,B,et),I+=3)}l.addGroup(d,I,0),d+=I}function w(T){let D=x,I=new Ae,R=new H,P=0,_=T===!0?t:e,y=T===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*y,0),h.push(0,y,0),p.push(.5,.5),x++;let E=x;for(let B=0;B<=s;B++){let X=B/s*c+a,rt=Math.cos(X),J=Math.sin(X);R.x=_*J,R.y=m*y,R.z=_*rt,f.push(R.x,R.y,R.z),h.push(0,y,0),I.x=rt*.5+.5,I.y=J*.5*y+.5,p.push(I.x,I.y),x++}for(let B=0;B<s;B++){let et=D+B,X=E+B;T===!0?u.push(X,X+1,et):u.push(X+1,X,et),P+=3}l.addGroup(d,P,T===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ua=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ae:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new Be;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ya=new H,Ml=new Yl,Sl=new Yl,bl=new Yl,ys=class extends Ua{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);S<1e-4&&(S=1),x<1e-4&&(x=S),m<1e-4&&(m=S),Ml.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,S,m),Sl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,S,m),bl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,S,m)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Sl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),bl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Ml.calc(c),Sl.calc(c),bl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ii=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,p=[],x=[],S=[],m=[];for(let d=0;d<u;d++){let C=d*h-o;for(let w=0;w<l;w++){let T=w*f-r;x.push(T,-C,0),S.push(0,0,1),m.push(w/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let C=0;C<a;C++){let w=C+l*d,T=C+l*(d+1),D=C+1+l*(d+1),I=C+1+l*d;p.push(w,T,I),p.push(T,D,I)}this.setIndex(p),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(S,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new H,h=new H,p=[],x=[],S=[],m=[];for(let d=0;d<=n;d++){let C=[],w=d/n,T=0;d===0&&o===0?T=.5/e:d===n&&c===Math.PI&&(T=-.5/e);for(let D=0;D<=e;D++){let I=D/e;f.x=-t*Math.cos(s+I*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+I*r)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),S.push(h.x,h.y,h.z),m.push(I+T,1-w),C.push(l++)}u.push(C)}for(let d=0;d<n;d++)for(let C=0;C<e;C++){let w=u[d][C+1],T=u[d][C],D=u[d+1][C],I=u[d+1][C+1];(d!==0||o>0)&&p.push(w,T,I),(d!==n-1||c<Math.PI)&&p.push(T,D,I)}this.setIndex(p),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(S,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Da=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ma(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=t,a=2*e-n;break;case El:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=t,c=2*n-e;break;case El:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),S=x*x,m=S*x,d=-h*m+2*h*S-h*x,C=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*x+1,w=(-1-p)*m+(1.5+p)*S+.5*x,T=p*m-p*S;for(let D=0;D!==a;++D)r[D]=d*o[u+D]+C*o[l+D]+w*o[c+D]+T*o[f+D];return r}},Oa=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},Ba=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&tf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let S=e[f+x];if(S!==e[h+x]||S!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ea;var Ki=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Sr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var ka=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="number";var Va=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Nr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Kn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Sr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="vector";var ba={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ga=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uu=new Ga,ir=class{constructor(t){this.manager=t!==void 0?t:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=new WeakMap,Wa=class extends ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ba.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Xs.get(o);f===void 0&&(f=[],Xs.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Js("img");function c(){u(),e&&e(this);let f=Xs.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Xs.delete(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),ba.remove(`image:${t}`);let h=Xs.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}Xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ba.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Ni=class extends ir{constructor(t){super(t)}load(t,e,n,s){let r=new Cn,o=new Wa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var qa=class extends Ui{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ts=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xa=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zl="\\[\\]\\.:\\/",ef=new RegExp("["+Zl+"]","g"),Jl="[^"+Zl+"]",nf="[^"+Zl.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",Jl),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),lf=new RegExp("^"+sf+rf+af+of+"$"),cf=["material","materials","bones","map"],Rl=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Rl;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J0=new Float32Array(1);function jl(i,t,e,n){let s=uf(n);switch(e){case kl:return i*t;case zr:return i*t/s.components*s.byteLength;case ro:return i*t/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case ao:return i*t*2/s.components*s.byteLength;case Vl:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case lr:return i*t*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:case uo:return Math.max(i,16)*Math.max(t,8)/4;case oo:case co:return Math.max(i,8)*Math.max(t,8)/2;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Io:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lo:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uf(i){switch(i){case si:case Fl:return{byteLength:1,components:1};case sr:case Ol:case es:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case ri:case rr:case Yn:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ih(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ff(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],S=f[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++h,f[h]=S)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let S=f[p];i.bufferSubData(l,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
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
#endif`,hd=`struct PhysicalMaterial {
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
}`,fd=`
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sd=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define TOON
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
}`,zp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:df,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:vf,alphatest_pars_fragment:xf,aomap_fragment:_f,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:Tf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Af,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:Uf,color_pars_vertex:Df,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:Wf,envmap_fragment:qf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:rd,envmap_vertex:Jf,fog_vertex:jf,fog_pars_vertex:$f,fog_fragment:Kf,fog_pars_fragment:Qf,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:ud,lights_physical_pars_fragment:hd,lights_fragment_begin:fd,lights_fragment_maps:dd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:xd,map_fragment:_d,map_pars_fragment:yd,map_particle_fragment:Md,map_particle_pars_fragment:Sd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Td,morphinstance_vertex:wd,morphcolor_vertex:Ed,morphnormal_vertex:Ad,morphtarget_pars_vertex:Cd,morphtarget_vertex:Rd,normal_fragment_begin:Id,normal_fragment_maps:Pd,normal_pars_fragment:Ld,normal_pars_vertex:Ud,normal_vertex:Dd,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:zd,opaque_fragment:kd,packing:Vd,premultiplied_alpha_fragment:Hd,project_vertex:Gd,dithering_fragment:Wd,dithering_pars_fragment:qd,roughnessmap_fragment:Xd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Zd,shadowmap_pars_vertex:Jd,shadowmap_vertex:jd,shadowmask_pars_fragment:$d,skinbase_vertex:Kd,skinning_pars_vertex:Qd,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:up,worldpos_vertex:hp,background_vert:fp,background_frag:dp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:vp,depth_vert:xp,depth_frag:_p,distanceRGBA_vert:yp,distanceRGBA_frag:Mp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:Tp,linedashed_frag:wp,meshbasic_vert:Ep,meshbasic_frag:Ap,meshlambert_vert:Cp,meshlambert_frag:Rp,meshmatcap_vert:Ip,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Up,meshphong_vert:Dp,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Vp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:qp},kt={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},xi={basic:{uniforms:Fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new He(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Fn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Fn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new He(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Fn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Fn([kt.points,kt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Fn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Fn([kt.common,kt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Fn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Fn([kt.sprite,kt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:Fn([kt.common,kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:Fn([kt.lights,kt.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};xi.physical={uniforms:Fn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Fo={r:0,b:0,g:0},ws=new Xn,Xp=new Be;function Yp(i,t,e,n,s,r,o){let a=new He(0),c=r===!0?0:1,l,u,f=null,h=0,p=null;function x(w){let T=w.isScene===!0?w.background:null;return T&&T.isTexture&&(T=(w.backgroundBlurriness>0?e:t).get(T)),T}function S(w){let T=!1,D=x(w);D===null?d(a,c):D&&D.isColor&&(d(D,1),T=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,T){let D=x(T);D&&(D.isCubeTexture||D.mapping===Or)?(u===void 0&&(u=new Fe(new tr(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Ts(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ws.copy(T.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(ws)),u.material.toneMapped=ke.getTransfer(D.colorSpace)!==Xe,(f!==D||h!==D.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=D,h=D.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Fe(new ii(2,2),new Ge({name:"BackgroundMaterial",uniforms:Ts(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ke.getTransfer(D.colorSpace)!==Xe,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||h!==D.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=D,h=D.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function d(w,T){w.getRGB(Fo,Xl(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,T,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),c=T,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,d(a,c)},render:S,addToRenderList:m,dispose:C}}function Zp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(y,E,B,et,X){let rt=!1,J=f(et,B,E);r!==J&&(r=J,l(r.object)),rt=p(y,et,B,X),rt&&x(y,et,B,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,T(y,E,B,et),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,E,B){let et=B.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let rt=X[E.id];rt===void 0&&(rt={},X[E.id]=rt);let J=rt[et];return J===void 0&&(J=h(c()),rt[et]=J),J}function h(y){let E=[],B=[],et=[];for(let X=0;X<e;X++)E[X]=0,B[X]=0,et[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:B,attributeDivisors:et,object:y,attributes:{},index:null}}function p(y,E,B,et){let X=r.attributes,rt=E.attributes,J=0,at=B.getAttributes();for(let j in at)if(at[j].location>=0){let It=X[j],zt=rt[j];if(zt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(zt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(zt=y.instanceColor)),It===void 0||It.attribute!==zt||zt&&It.data!==zt.data)return!0;J++}return r.attributesNum!==J||r.index!==et}function x(y,E,B,et){let X={},rt=E.attributes,J=0,at=B.getAttributes();for(let j in at)if(at[j].location>=0){let It=rt[j];It===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(It=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(It=y.instanceColor));let zt={};zt.attribute=It,It&&It.data&&(zt.data=It.data),X[j]=zt,J++}r.attributes=X,r.attributesNum=J,r.index=et}function S(){let y=r.newAttributes;for(let E=0,B=y.length;E<B;E++)y[E]=0}function m(y){d(y,0)}function d(y,E){let B=r.newAttributes,et=r.enabledAttributes,X=r.attributeDivisors;B[y]=1,et[y]===0&&(i.enableVertexAttribArray(y),et[y]=1),X[y]!==E&&(i.vertexAttribDivisor(y,E),X[y]=E)}function C(){let y=r.newAttributes,E=r.enabledAttributes;for(let B=0,et=E.length;B<et;B++)E[B]!==y[B]&&(i.disableVertexAttribArray(B),E[B]=0)}function w(y,E,B,et,X,rt,J){J===!0?i.vertexAttribIPointer(y,E,B,X,rt):i.vertexAttribPointer(y,E,B,et,X,rt)}function T(y,E,B,et){S();let X=et.attributes,rt=B.getAttributes(),J=E.defaultAttributeValues;for(let at in rt){let j=rt[at];if(j.location>=0){let mt=X[at];if(mt===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor)),mt!==void 0){let It=mt.normalized,zt=mt.itemSize,Zt=t.get(mt);if(Zt===void 0)continue;let Xt=Zt.buffer,re=Zt.type,Se=Zt.bytesPerElement,$=re===i.INT||re===i.UNSIGNED_INT||mt.gpuType===rr;if(mt.isInterleavedBufferAttribute){let G=mt.data,wt=G.stride,$t=mt.offset;if(G.isInstancedInterleavedBuffer){for(let Bt=0;Bt<j.locationSize;Bt++)d(j.location+Bt,G.meshPerAttribute);y.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Bt=0;Bt<j.locationSize;Bt++)m(j.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Bt=0;Bt<j.locationSize;Bt++)w(j.location+Bt,zt/j.locationSize,re,It,wt*Se,($t+zt/j.locationSize*Bt)*Se,$)}else{if(mt.isInstancedBufferAttribute){for(let G=0;G<j.locationSize;G++)d(j.location+G,mt.meshPerAttribute);y.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let G=0;G<j.locationSize;G++)m(j.location+G);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let G=0;G<j.locationSize;G++)w(j.location+G,zt/j.locationSize,re,It,zt*Se,zt/j.locationSize*G*Se,$)}}else if(J!==void 0){let It=J[at];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(j.location,It);break;case 3:i.vertexAttrib3fv(j.location,It);break;case 4:i.vertexAttrib4fv(j.location,It);break;default:i.vertexAttrib1fv(j.location,It)}}}}C()}function D(){P();for(let y in n){let E=n[y];for(let B in E){let et=E[B];for(let X in et)u(et[X].object),delete et[X];delete E[B]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let B in E){let et=E[B];for(let X in et)u(et[X].object),delete et[X];delete E[B]}delete n[y.id]}function R(y){for(let E in n){let B=n[E];if(B[y.id]===void 0)continue;let et=B[y.id];for(let X in et)u(et[X].object),delete et[X];delete B[y.id]}}function P(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:m,disableUnusedAttributes:C}}function Jp(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,n,1)}function c(l,u,f,h){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let S=0;S<f;S++)x+=u[S]*h[S];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Yn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:C,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:D,maxSamples:I}}function $p(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let C=r?0:n,w=C*4,T=d.clippingState||null;c.value=T,T=u(x,h,w,p);for(let D=0;D!==w;++D)T[D]=e[D];d.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=c.value,x!==!0||m===null){let d=p+S*4,C=h.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,T=p;w!==S;++w,T+=4)o.copy(f[w]).applyMatrix4(C,a),o.normal.toArray(m,T),m[T+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function Kp(i){let t=new WeakMap;function e(o,a){return a===to?o.mapping=Ss:a===eo&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===to||a===eo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new La(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ur=4,Du=[.125,.215,.35,.446,.526,.582],Cs=20,$l=new qa,Nu=new He,Kl=null,Ql=0,tc=0,ec=!1,As=(1+Math.sqrt(5))/2,cr=1/As,Fu=[new H(-As,cr,0),new H(As,cr,0),new H(-cr,0,As),new H(cr,0,As),new H(0,As,-cr),new H(0,As,cr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Qp=new H,zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qp}=r;Kl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,Ql,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:es,format:bn,colorSpace:Pi,depthBuffer:!1},s=Ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tm(r)),this._blurMaterial=em(r,t,e)}return s}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,n,s,r){let c=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Nu),f.toneMapping=hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let S=new vs({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new Fe(new tr,S),d=!1,C=t.background;C?C.isColor&&(S.color.copy(C),t.background=null,d=!0):(S.color.copy(Nu),d=!0);for(let w=0;w<6;w++){let T=w%3;T===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):T===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let D=this._cubeSize;Oo(s,T*D,w>2?D:0,D,D),f.setRenderTarget(s),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,$l)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fu[(s-r-1)%Fu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Fe(this._lodPlanes[s],l),h=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Cs-1),S=r/x,m=isFinite(r)?1+Math.floor(u*S):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let d=[],C=0;for(let R=0;R<Cs;++R){let P=R/S,_=Math.exp(-P*P/2);d.push(_),R===0?C+=_:R<m&&(C+=2*_)}for(let R=0;R<d.length;R++)d[R]=d[R]/C;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:w}=this;h.dTheta.value=x,h.mipInt.value=w-n;let T=this._sizeLods[s],D=3*T*(s>w-ur?s-w+ur:0),I=4*(this._cubeSize-T);Oo(e,D,I,3*T,2*T),c.setRenderTarget(e),c.render(f,$l)}};function tm(i){let t=[],e=[],n=[],s=i,r=i-ur+1+Du.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ur?c=Du[o-i+ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,S=3,m=2,d=1,C=new Float32Array(S*x*p),w=new Float32Array(m*x*p),T=new Float32Array(d*x*p);for(let I=0;I<p;I++){let R=I%3*2/3-1,P=I>2?0:-1,_=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];C.set(_,S*x*I),w.set(h,m*x*I);let y=[I,I,I,I,I,I];T.set(y,d*x*I)}let D=new un;D.setAttribute("position",new Wn(C,S)),D.setAttribute("uv",new Wn(w,m)),D.setAttribute("faceIndex",new Wn(T,d)),t.push(D),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ou(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function em(i,t,e){let n=new Float32Array(Cs),s=new H(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Bu(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function zu(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function nm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===to||c===eo,u=c===Ss||c===bs;if(l||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new zo(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new zo(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function l(f){let h=[],p=f.index,x=f.attributes.position,S=0;if(p!==null){let C=p.array;S=p.version;for(let w=0,T=C.length;w<T;w+=3){let D=C[w+0],I=C[w+1],R=C[w+2];h.push(D,I,I,R,R,D)}}else if(x!==void 0){let C=x.array;S=x.version;for(let w=0,T=C.length/3-1;w<T;w+=3){let D=w+0,I=w+1,R=w+2;h.push(D,I,I,R,R,D)}}else return;let m=new(ql(h)?Cr:Ar)(h,1);m.version=S;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function rm(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,r,h*o),e.update(p,n,1)}function l(h,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,h*o,x),e.update(p,n,x))}function u(h,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function f(h,p,x,S){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],S[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,S,0,x);let d=0;for(let C=0;C<x;C++)d+=p[C]*S[C];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),S===!0&&(w=3);let T=a.attributes.position.count*w,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let I=new Float32Array(T*D*4*f),R=new wr(I,T,D,f);R.type=Yn,R.needsUpdate=!0;let P=w*4;for(let y=0;y<f;y++){let E=m[y],B=d[y],et=C[y],X=T*D*4*y;for(let rt=0;rt<E.count;rt++){let J=rt*P;p===!0&&(s.fromBufferAttribute(E,rt),I[X+J+0]=s.x,I[X+J+1]=s.y,I[X+J+2]=s.z,I[X+J+3]=0),x===!0&&(s.fromBufferAttribute(B,rt),I[X+J+4]=s.x,I[X+J+5]=s.y,I[X+J+6]=s.z,I[X+J+7]=0),S===!0&&(s.fromBufferAttribute(et,rt),I[X+J+8]=s.x,I[X+J+9]=s.y,I[X+J+10]=s.z,I[X+J+11]=et.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new Ae(T,D)},n.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function lm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var sh=new Cn,ku=new xs(1,1),rh=new wr,ah=new Ia,oh=new Rr,Vu=[],Hu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),qu=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vo(i,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),vn(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),vn(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),vn(e,n)}}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ku.compareFunction=Gl,r=ku):r=sh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ah,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||oh,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rh,s)}function Cm(i){switch(i){case 5126:return cm;case 35664:return um;case 35665:return hm;case 35666:return fm;case 35674:return dm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return vm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return Mm;case 36295:return Sm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Am}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Im(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Um(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Om(i,t){i.uniform2iv(this.addr,t)}function Bm(i,t){i.uniform3iv(this.addr,t)}function zm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function Vm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Wm(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sh,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ah,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||oh,r[o])}function Ym(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rh,r[o])}function Zm(i){switch(i){case 5126:return Rm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Um;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Vm;case 36295:return Hm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}var ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cm(e.type)}},sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}},rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),o=nc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xu(e,l===void 0?new ic(a,i,t):new sc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new rc(a),Xu(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jm=37297,$m=0;function Km(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zu=new Ee;function Qm(i){ke._getMatrix(Zu,ke.workingColorSpace,i);let t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ju(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Km(i.getShaderSource(t),a)}else return r}function t0(i,t){let e=Qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e0(i,t){let e;switch(t){case uu:e="Linear";break;case hu:e="Reinhard";break;case fu:e="Cineon";break;case du:e="ACESFilmic";break;case mu:e="AgX";break;case gu:e="Neutral";break;case pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new H;function n0(){ke.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function s0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qr(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(a0,l0)}var o0=new Map;function l0(i,t){let e=Ce[t];if(e===void 0){let n=o0.get(t);if(n!==void 0)e=Ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(c0,u0)}function u0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function h0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function f0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function p0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dl:t="ENVMAP_BLENDING_MULTIPLY";break;case lu:t="ENVMAP_BLENDING_MIX";break;case cu:t="ENVMAP_BLENDING_ADD";break}return t}function m0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=h0(e),l=f0(e),u=d0(e),f=p0(e),h=m0(e),p=i0(e),x=s0(r),S=s.createProgram(),m,d,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qr).join(`
`),d.length>0&&(d+=`
`)):(m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),d=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Ce.tonemapping_pars_fragment:"",e.toneMapping!==hi?e0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,t0("linearToOutputTexel",e.outputColorSpace),n0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=ac(o),o=ju(o,e),o=$u(o,e),a=ac(a),a=ju(a,e),a=$u(a,e),o=Ku(o),a=Ku(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Zn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=C+m+o,T=C+d+a,D=Yu(s,s.VERTEX_SHADER,w),I=Yu(s,s.FRAGMENT_SHADER,T);s.attachShader(S,D),s.attachShader(S,I),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function R(E){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(S)||"",et=s.getShaderInfoLog(D)||"",X=s.getShaderInfoLog(I)||"",rt=B.trim(),J=et.trim(),at=X.trim(),j=!0,mt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,D,I);else{let It=Ju(s,D,"vertex"),zt=Ju(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+rt+`
`+It+`
`+zt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(J===""||at==="")&&(mt=!1);mt&&(E.diagnostics={runnable:j,programLog:rt,vertexShader:{log:J,prefix:m},fragmentShader:{log:at,prefix:d}})}s.deleteShader(D),s.deleteShader(I),P=new hr(s,S),_=r0(s,S)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(S,jm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=D,this.fragmentShader=I,this}var v0=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lc(t),e.set(t,n)),n}},lc=class{constructor(t){this.id=v0++,this.code=t,this.usedTimes=0}};function x0(i,t,e,n,s,r,o){let a=new Er,c=new oc,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,E,B,et){let X=B.fog,rt=et.geometry,J=_.isMeshStandardMaterial?B.environment:null,at=(_.isMeshStandardMaterial?e:t).get(_.envMap||J),j=at&&at.mapping===Or?at.image.height:null,mt=x[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let It=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,zt=It!==void 0?It.length:0,Zt=0;rt.morphAttributes.position!==void 0&&(Zt=1),rt.morphAttributes.normal!==void 0&&(Zt=2),rt.morphAttributes.color!==void 0&&(Zt=3);let Xt,re,Se,$;if(mt){let z=xi[mt];Xt=z.vertexShader,re=z.fragmentShader}else Xt=_.vertexShader,re=_.fragmentShader,c.update(_),Se=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let G=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),$t=et.isInstancedMesh===!0,Bt=et.isBatchedMesh===!0,_e=!!_.map,ce=!!_.matcap,L=!!at,ve=!!_.aoMap,Nt=!!_.lightMap,Wt=!!_.bumpMap,Ht=!!_.normalMap,le=!!_.displacementMap,Gt=!!_.emissiveMap,xe=!!_.metalnessMap,We=!!_.roughnessMap,K=_.anisotropy>0,v=_.clearcoat>0,g=_.dispersion>0,U=_.iridescence>0,k=_.sheen>0,tt=_.transmission>0,V=K&&!!_.anisotropyMap,pt=v&&!!_.clearcoatMap,ot=v&&!!_.clearcoatNormalMap,St=v&&!!_.clearcoatRoughnessMap,Ct=U&&!!_.iridescenceMap,_t=U&&!!_.iridescenceThicknessMap,Et=k&&!!_.sheenColorMap,ie=k&&!!_.sheenRoughnessMap,Ot=!!_.specularMap,At=!!_.specularColorMap,Kt=!!_.specularIntensityMap,F=tt&&!!_.transmissionMap,gt=tt&&!!_.thicknessMap,dt=!!_.gradientMap,vt=!!_.alphaMap,yt=_.alphaTest>0,ct=!!_.alphaHash,Qt=!!_.extensions,ye=hi;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ye=i.toneMapping);let b={shaderID:mt,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:re,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&et._colorsTexture!==null,instancing:$t,instancingColor:$t&&et.instanceColor!==null,instancingMorph:$t&&et.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Pi,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:ce,envMap:L,envMapMode:L&&at.mapping,envMapCubeUVHeight:j,aoMap:ve,lightMap:Nt,bumpMap:Wt,normalMap:Ht,displacementMap:h&&le,emissiveMap:Gt,normalMapObjectSpace:Ht&&_.normalMapType===Mu,normalMapTangentSpace:Ht&&_.normalMapType===yu,metalnessMap:xe,roughnessMap:We,anisotropy:K,anisotropyMap:V,clearcoat:v,clearcoatMap:pt,clearcoatNormalMap:ot,clearcoatRoughnessMap:St,dispersion:g,iridescence:U,iridescenceMap:Ct,iridescenceThicknessMap:_t,sheen:k,sheenColorMap:Et,sheenRoughnessMap:ie,specularMap:Ot,specularColorMap:At,specularIntensityMap:Kt,transmission:tt,transmissionMap:F,thicknessMap:gt,gradientMap:dt,opaque:_.transparent===!1&&_.blending===ds&&_.alphaToCoverage===!1,alphaMap:vt,alphaTest:yt,alphaHash:ct,combine:_.combine,mapUv:_e&&S(_.map.channel),aoMapUv:ve&&S(_.aoMap.channel),lightMapUv:Nt&&S(_.lightMap.channel),bumpMapUv:Wt&&S(_.bumpMap.channel),normalMapUv:Ht&&S(_.normalMap.channel),displacementMapUv:le&&S(_.displacementMap.channel),emissiveMapUv:Gt&&S(_.emissiveMap.channel),metalnessMapUv:xe&&S(_.metalnessMap.channel),roughnessMapUv:We&&S(_.roughnessMap.channel),anisotropyMapUv:V&&S(_.anisotropyMap.channel),clearcoatMapUv:pt&&S(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&S(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&S(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&S(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&S(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&S(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&S(_.sheenRoughnessMap.channel),specularMapUv:Ot&&S(_.specularMap.channel),specularColorMapUv:At&&S(_.specularColorMap.channel),specularIntensityMapUv:Kt&&S(_.specularIntensityMap.channel),transmissionMapUv:F&&S(_.transmissionMap.channel),thicknessMapUv:gt&&S(_.thicknessMap.channel),alphaMapUv:vt&&S(_.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Ht||K),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!rt.attributes.uv&&(_e||vt),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:et.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:Zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&ke.getTransfer(_.map.colorSpace)===Xe,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&ke.getTransfer(_.emissiveMap.colorSpace)===Xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return b.vertexUv1s=l.has(1),b.vertexUv2s=l.has(2),b.vertexUv3s=l.has(3),l.clear(),b}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(C(y,_),w(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function C(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function T(_){let y=x[_.type],E;if(y){let B=xi[y];E=Lu.clone(B.uniforms)}else E=_.uniforms;return E}function D(_,y){let E;for(let B=0,et=u.length;B<et;B++){let X=u[B];if(X.cacheKey===y){E=X,++E.usedTimes;break}}return E===void 0&&(E=new g0(i,y,_,r),u.push(E)),E}function I(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function R(_){c.remove(_)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:T,acquireProgram:D,releaseProgram:I,releaseShaderCache:R,programs:u,dispose:P}}function _0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,p,x,S,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:S,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=S,d.group=m),t++,d}function a(f,h,p,x,S,m){let d=o(f,h,p,x,S,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,h,p,x,S,m){let d=o(f,h,p,x,S,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,h){e.length>1&&e.sort(f||y0),n.length>1&&n.sort(h||th),s.length>1&&s.sort(h||th)}function u(){for(let f=t,h=i.length;f<h;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function M0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new eh,i.set(n,[o])):s>=r.length?(o=new eh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new He};break;case"SpotLight":e={position:new H,direction:new H,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new He,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new He,groundColor:new He};break;case"RectAreaLight":e={color:new He,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function b0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T0=0;function w0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E0(i){let t=new S0,e=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Be,o=new Be;function a(l){let u=0,f=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,x=0,S=0,m=0,d=0,C=0,w=0,T=0,D=0,I=0,R=0;l.sort(w0);for(let _=0,y=l.length;_<y;_++){let E=l[_],B=E.color,et=E.intensity,X=E.distance,rt=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=B.r*et,f+=B.g*et,h+=B.b*et;else if(E.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(E.sh.coefficients[J],et);R++}else if(E.isDirectionalLight){let J=t.get(E);if(J.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let at=E.shadow,j=e.get(E);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=rt,n.directionalShadowMatrix[p]=E.shadow.matrix,C++}n.directional[p]=J,p++}else if(E.isSpotLight){let J=t.get(E);J.position.setFromMatrixPosition(E.matrixWorld),J.color.copy(B).multiplyScalar(et),J.distance=X,J.coneCos=Math.cos(E.angle),J.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),J.decay=E.decay,n.spot[S]=J;let at=E.shadow;if(E.map&&(n.spotLightMap[D]=E.map,D++,at.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[S]=at.matrix,E.castShadow){let j=e.get(E);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=rt,T++}S++}else if(E.isRectAreaLight){let J=t.get(E);J.color.copy(B).multiplyScalar(et),J.halfWidth.set(E.width*.5,0,0),J.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=J,m++}else if(E.isPointLight){let J=t.get(E);if(J.color.copy(E.color).multiplyScalar(E.intensity),J.distance=E.distance,J.decay=E.decay,E.castShadow){let at=E.shadow,j=e.get(E);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=rt,n.pointShadowMatrix[x]=E.shadow.matrix,w++}n.point[x]=J,x++}else if(E.isHemisphereLight){let J=t.get(E);J.skyColor.copy(E.color).multiplyScalar(et),J.groundColor.copy(E.groundColor).multiplyScalar(et),n.hemi[d]=J,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==S||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==C||P.numPointShadows!==w||P.numSpotShadows!==T||P.numSpotMaps!==D||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=T+D-I,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,P.directionalLength=p,P.pointLength=x,P.spotLength=S,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=C,P.numPointShadows=w,P.numSpotShadows=T,P.numSpotMaps=D,P.numLightProbes=R,n.version=T0++)}function c(l,u){let f=0,h=0,p=0,x=0,S=0,m=u.matrixWorldInverse;for(let d=0,C=l.length;d<C;d++){let w=l[d];if(w.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(w.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),h++}else if(w.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),S++}}}return{setup:a,setupView:c,state:n}}function nh(i){let t=new E0(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function A0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nh(i),t.set(s,[a])):r>=o.length?(a=new nh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function I0(i,t,e){let n=new Ir,s=new Ae,r=new Ae,o=new Pe,a=new Da({depthPacking:_u}),c=new Na,l={},u=e.maxTextureSize,f={[Ii]:Rn,[Rn]:Ii,[mn]:mn},h=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:C0,fragmentShader:R0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new un;x.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Fe(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let d=this.type;this.render=function(I,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Fi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let et=d!==vi&&this.type===vi,X=d===vi&&this.type!==vi;for(let rt=0,J=I.length;rt<J;rt++){let at=I[rt],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let mt=j.getFrameExtents();if(s.multiply(mt),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/mt.x),s.x=r.x*mt.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/mt.y),s.y=r.y*mt.y,j.mapSize.y=r.y)),j.map===null||et===!0||X===!0){let zt=this.type!==vi?{minFilter:Sn,magFilter:Sn}:{};j.map!==null&&j.map.dispose(),j.map=new dn(s.x,s.y,zt),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let It=j.getViewportCount();for(let zt=0;zt<It;zt++){let Zt=j.getViewport(zt);o.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),B.viewport(o),j.updateMatrices(at,zt),n=j.getFrustum(),T(R,P,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===vi&&C(j,P),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,E)};function C(I,R){let P=t.update(S);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new dn(s.x,s.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(R,null,P,h,S,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(R,null,P,p,S,null)}function w(I,R,P,_){let y=null,E=P.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(E!==void 0)y=E;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let B=y.uuid,et=R.uuid,X=l[B];X===void 0&&(X={},l[B]=X);let rt=X[et];rt===void 0&&(rt=y.clone(),X[et]=rt,R.addEventListener("dispose",D)),y=rt}if(y.visible=R.visible,y.wireframe=R.wireframe,_===vi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:f[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=P}return y}function T(I,R,P,_,y){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===vi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,I.matrixWorld);let et=t.update(I),X=I.material;if(Array.isArray(X)){let rt=et.groups;for(let J=0,at=rt.length;J<at;J++){let j=rt[J],mt=X[j.materialIndex];if(mt&&mt.visible){let It=w(I,mt,_,y);I.onBeforeShadow(i,I,R,P,et,It,j),i.renderBufferDirect(P,null,et,It,I,j),I.onAfterShadow(i,I,R,P,et,It,j)}}}else if(X.visible){let rt=w(I,X,_,y);I.onBeforeShadow(i,I,R,P,et,rt,null),i.renderBufferDirect(P,null,et,rt,I,null),I.onAfterShadow(i,I,R,P,et,rt,null)}}let B=I.children;for(let et=0,X=B.length;et<X;et++)T(B[et],R,P,_,y)}function D(I){I.target.removeEventListener("dispose",D);for(let P in l){let _=l[P],y=I.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var P0={[Ya]:Za,[Ja]:Ka,[ja]:Qa,[ps]:$a,[Za]:Ya,[Ka]:Ja,[Qa]:ja,[$a]:ps};function L0(i,t){function e(){let F=!1,gt=new Pe,dt=null,vt=new Pe(0,0,0,0);return{setMask:function(yt){dt!==yt&&!F&&(i.colorMask(yt,yt,yt,yt),dt=yt)},setLocked:function(yt){F=yt},setClear:function(yt,ct,Qt,ye,b){b===!0&&(yt*=ye,ct*=ye,Qt*=ye),gt.set(yt,ct,Qt,ye),vt.equals(gt)===!1&&(i.clearColor(yt,ct,Qt,ye),vt.copy(gt))},reset:function(){F=!1,dt=null,vt.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,dt=null,vt=null,yt=null;return{setReversed:function(ct){if(gt!==ct){let Qt=t.get("EXT_clip_control");ct?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),gt=ct;let ye=yt;yt=null,this.setClear(ye)}},getReversed:function(){return gt},setTest:function(ct){ct?G(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(ct){dt!==ct&&!F&&(i.depthMask(ct),dt=ct)},setFunc:function(ct){if(gt&&(ct=P0[ct]),vt!==ct){switch(ct){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=ct}},setLocked:function(ct){F=ct},setClear:function(ct){yt!==ct&&(gt&&(ct=1-ct),i.clearDepth(ct),yt=ct)},reset:function(){F=!1,dt=null,vt=null,yt=null,gt=!1}}}function s(){let F=!1,gt=null,dt=null,vt=null,yt=null,ct=null,Qt=null,ye=null,b=null;return{setTest:function(z){F||(z?G(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(z){gt!==z&&!F&&(i.stencilMask(z),gt=z)},setFunc:function(z,W,Z){(dt!==z||vt!==W||yt!==Z)&&(i.stencilFunc(z,W,Z),dt=z,vt=W,yt=Z)},setOp:function(z,W,Z){(ct!==z||Qt!==W||ye!==Z)&&(i.stencilOp(z,W,Z),ct=z,Qt=W,ye=Z)},setLocked:function(z){F=z},setClear:function(z){b!==z&&(i.clearStencil(z),b=z)},reset:function(){F=!1,gt=null,dt=null,vt=null,yt=null,ct=null,Qt=null,ye=null,b=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,p=[],x=null,S=!1,m=null,d=null,C=null,w=null,T=null,D=null,I=null,R=new He(0,0,0),P=0,_=!1,y=null,E=null,B=null,et=null,X=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,at=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=at>=2);let mt=null,It={},zt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Xt=new Pe().fromArray(zt),re=new Pe().fromArray(Zt);function Se(F,gt,dt,vt){let yt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(F,ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<dt;Qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(gt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return ct}let $={};$[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(ps),Wt(!1),Ht(Il),G(i.CULL_FACE),ve(Fi);function G(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function wt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function $t(F,gt){return f[F]!==gt?(i.bindFramebuffer(F,gt),f[F]=gt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Bt(F,gt){let dt=p,vt=!1;if(F){dt=h.get(gt),dt===void 0&&(dt=[],h.set(gt,dt));let yt=F.textures;if(dt.length!==yt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Qt=yt.length;ct<Qt;ct++)dt[ct]=i.COLOR_ATTACHMENT0+ct;dt.length=yt.length,vt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(dt)}function _e(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ce={[Ji]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[Yc]:i.FUNC_REVERSE_SUBTRACT};ce[Zc]=i.MIN,ce[Jc]=i.MAX;let L={[jc]:i.ZERO,[ui]:i.ONE,[$c]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[iu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[Kc]:i.ONE_MINUS_SRC_COLOR,[ji]:i.ONE_MINUS_SRC_ALPHA,[nu]:i.ONE_MINUS_DST_COLOR,[tu]:i.ONE_MINUS_DST_ALPHA,[su]:i.CONSTANT_COLOR,[ru]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(F,gt,dt,vt,yt,ct,Qt,ye,b,z){if(F===Fi){S===!0&&(wt(i.BLEND),S=!1);return}if(S===!1&&(G(i.BLEND),S=!0),F!==Oi){if(F!==m||z!==_){if((d!==Ji||T!==Ji)&&(i.blendEquation(i.FUNC_ADD),d=Ji,T=Ji),z)switch(F){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}C=null,w=null,D=null,I=null,R.set(0,0,0),P=0,m=F,_=z}return}yt=yt||gt,ct=ct||dt,Qt=Qt||vt,(gt!==d||yt!==T)&&(i.blendEquationSeparate(ce[gt],ce[yt]),d=gt,T=yt),(dt!==C||vt!==w||ct!==D||Qt!==I)&&(i.blendFuncSeparate(L[dt],L[vt],L[ct],L[Qt]),C=dt,w=vt,D=ct,I=Qt),(ye.equals(R)===!1||b!==P)&&(i.blendColor(ye.r,ye.g,ye.b,b),R.copy(ye),P=b),m=F,_=!1}function Nt(F,gt){F.side===mn?wt(i.CULL_FACE):G(i.CULL_FACE);let dt=F.side===Rn;gt&&(dt=!dt),Wt(dt),F.blending===ds&&F.transparent===!1?ve(Fi):ve(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let vt=F.stencilWrite;a.setTest(vt),vt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Gt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function Ht(F){F!==Gc?(G(i.CULL_FACE),F!==E&&(F===Il?i.cullFace(i.BACK):F===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),E=F}function le(F){F!==B&&(J&&i.lineWidth(F),B=F)}function Gt(F,gt,dt){F?(G(i.POLYGON_OFFSET_FILL),(et!==gt||X!==dt)&&(i.polygonOffset(gt,dt),et=gt,X=dt)):wt(i.POLYGON_OFFSET_FILL)}function xe(F){F?G(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function We(F){F===void 0&&(F=i.TEXTURE0+rt-1),mt!==F&&(i.activeTexture(F),mt=F)}function K(F,gt,dt){dt===void 0&&(mt===null?dt=i.TEXTURE0+rt-1:dt=mt);let vt=It[dt];vt===void 0&&(vt={type:void 0,texture:void 0},It[dt]=vt),(vt.type!==F||vt.texture!==gt)&&(mt!==dt&&(i.activeTexture(dt),mt=dt),i.bindTexture(F,gt||$[F]),vt.type=F,vt.texture=gt)}function v(){let F=It[mt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(F){Xt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Xt.copy(F))}function ie(F){re.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function Ot(F,gt){let dt=l.get(gt);dt===void 0&&(dt=new WeakMap,l.set(gt,dt));let vt=dt.get(F);vt===void 0&&(vt=i.getUniformBlockIndex(gt,F.name),dt.set(F,vt))}function At(F,gt){let vt=l.get(gt).get(F);c.get(gt)!==vt&&(i.uniformBlockBinding(gt,vt,F.__bindingPointIndex),c.set(gt,vt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},mt=null,It={},f={},h=new WeakMap,p=[],x=null,S=!1,m=null,d=null,C=null,w=null,T=null,D=null,I=null,R=new He(0,0,0),P=0,_=!1,y=null,E=null,B=null,et=null,X=null,Xt.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:wt,bindFramebuffer:$t,drawBuffers:Bt,useProgram:_e,setBlending:ve,setMaterial:Nt,setFlipSided:Wt,setCullFace:Ht,setLineWidth:le,setPolygonOffset:Gt,setScissorTest:xe,activeTexture:We,bindTexture:K,unbindTexture:v,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Ct,texImage3D:_t,updateUBOMapping:Ot,uniformBlockBinding:At,texStorage2D:ot,texStorage3D:St,texSubImage2D:k,texSubImage3D:tt,compressedTexSubImage2D:V,compressedTexSubImage3D:pt,scissor:Et,viewport:ie,reset:Kt}}function U0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(v,g){return p?new OffscreenCanvas(v,g):Js("canvas")}function S(v,g,U){let k=1,tt=K(v);if((tt.width>U||tt.height>U)&&(k=U/Math.max(tt.width,tt.height)),k<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let V=Math.floor(k*tt.width),pt=Math.floor(k*tt.height);f===void 0&&(f=x(V,pt));let ot=g?x(V,pt):f;return ot.width=V,ot.height=pt,ot.getContext("2d").drawImage(v,0,0,V,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+V+"x"+pt+")."),ot}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),v;return v}function m(v){return v.generateMipmaps}function d(v){i.generateMipmap(v)}function C(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(v,g,U,k,tt=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let V=g;if(g===i.RED&&(U===i.FLOAT&&(V=i.R32F),U===i.HALF_FLOAT&&(V=i.R16F),U===i.UNSIGNED_BYTE&&(V=i.R8)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(V=i.R8UI),U===i.UNSIGNED_SHORT&&(V=i.R16UI),U===i.UNSIGNED_INT&&(V=i.R32UI),U===i.BYTE&&(V=i.R8I),U===i.SHORT&&(V=i.R16I),U===i.INT&&(V=i.R32I)),g===i.RG&&(U===i.FLOAT&&(V=i.RG32F),U===i.HALF_FLOAT&&(V=i.RG16F),U===i.UNSIGNED_BYTE&&(V=i.RG8)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(V=i.RG8UI),U===i.UNSIGNED_SHORT&&(V=i.RG16UI),U===i.UNSIGNED_INT&&(V=i.RG32UI),U===i.BYTE&&(V=i.RG8I),U===i.SHORT&&(V=i.RG16I),U===i.INT&&(V=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(V=i.RGB8UI),U===i.UNSIGNED_SHORT&&(V=i.RGB16UI),U===i.UNSIGNED_INT&&(V=i.RGB32UI),U===i.BYTE&&(V=i.RGB8I),U===i.SHORT&&(V=i.RGB16I),U===i.INT&&(V=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),U===i.UNSIGNED_INT&&(V=i.RGBA32UI),U===i.BYTE&&(V=i.RGBA8I),U===i.SHORT&&(V=i.RGBA16I),U===i.INT&&(V=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),g===i.RGBA){let pt=tt?br:ke.getTransfer(k);U===i.FLOAT&&(V=i.RGBA32F),U===i.HALF_FLOAT&&(V=i.RGBA16F),U===i.UNSIGNED_BYTE&&(V=pt===Xe?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function T(v,g){let U;return v?g===null||g===ri||g===ar?U=i.DEPTH24_STENCIL8:g===Yn?U=i.DEPTH32F_STENCIL8:g===sr&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ri||g===ar?U=i.DEPTH_COMPONENT24:g===Yn?U=i.DEPTH_COMPONENT32F:g===sr&&(U=i.DEPTH_COMPONENT16),U}function D(v,g){return m(v)===!0||v.isFramebufferTexture&&v.minFilter!==Sn&&v.minFilter!==ln?Math.log2(Math.max(g.width,g.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?g.mipmaps.length:1}function I(v){let g=v.target;g.removeEventListener("dispose",I),P(g),g.isVideoTexture&&u.delete(g)}function R(v){let g=v.target;g.removeEventListener("dispose",R),y(g)}function P(v){let g=n.get(v);if(g.__webglInit===void 0)return;let U=v.source,k=h.get(U);if(k){let tt=k[g.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&_(v),Object.keys(k).length===0&&h.delete(U)}n.remove(v)}function _(v){let g=n.get(v);i.deleteTexture(g.__webglTexture);let U=v.source,k=h.get(U);delete k[g.__cacheKey],o.memory.textures--}function y(v){let g=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(g.__webglFramebuffer[k]))for(let tt=0;tt<g.__webglFramebuffer[k].length;tt++)i.deleteFramebuffer(g.__webglFramebuffer[k][tt]);else i.deleteFramebuffer(g.__webglFramebuffer[k]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[k])}else{if(Array.isArray(g.__webglFramebuffer))for(let k=0;k<g.__webglFramebuffer.length;k++)i.deleteFramebuffer(g.__webglFramebuffer[k]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let k=0;k<g.__webglColorRenderbuffer.length;k++)g.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[k]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=v.textures;for(let k=0,tt=U.length;k<tt;k++){let V=n.get(U[k]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(U[k])}n.remove(v)}let E=0;function B(){E=0}function et(){let v=E;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),E+=1,v}function X(v){let g=[];return g.push(v.wrapS),g.push(v.wrapT),g.push(v.wrapR||0),g.push(v.magFilter),g.push(v.minFilter),g.push(v.anisotropy),g.push(v.internalFormat),g.push(v.format),g.push(v.type),g.push(v.generateMipmaps),g.push(v.premultiplyAlpha),g.push(v.flipY),g.push(v.unpackAlignment),g.push(v.colorSpace),g.join()}function rt(v,g){let U=n.get(v);if(v.isVideoTexture&&xe(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&U.__version!==v.version){let k=v.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(U,v,g);return}}else v.isExternalTexture&&(U.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function J(v,g){let U=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){$(U,v,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function at(v,g){let U=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){$(U,v,g);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function j(v,g){let U=n.get(v);if(v.version>0&&U.__version!==v.version){G(U,v,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let mt={[ms]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},It={[Sn]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},zt={[Su]:i.NEVER,[Cu]:i.ALWAYS,[bu]:i.LESS,[Gl]:i.LEQUAL,[Tu]:i.EQUAL,[Au]:i.GEQUAL,[wu]:i.GREATER,[Eu]:i.NOTEQUAL};function Zt(v,g){if(g.type===Yn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===ln||g.magFilter===no||g.magFilter===Br||g.magFilter===In||g.minFilter===ln||g.minFilter===no||g.minFilter===Br||g.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,mt[g.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,mt[g.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,mt[g.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,It[g.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,It[g.minFilter]),g.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,zt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Sn||g.minFilter!==Br&&g.minFilter!==In||g.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Xt(v,g){let U=!1;v.__webglInit===void 0&&(v.__webglInit=!0,g.addEventListener("dispose",I));let k=g.source,tt=h.get(k);tt===void 0&&(tt={},h.set(k,tt));let V=X(g);if(V!==v.__cacheKey){tt[V]===void 0&&(tt[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),tt[V].usedTimes++;let pt=tt[v.__cacheKey];pt!==void 0&&(tt[v.__cacheKey].usedTimes--,pt.usedTimes===0&&_(g)),v.__cacheKey=V,v.__webglTexture=tt[V].texture}return U}function re(v,g,U){return Math.floor(Math.floor(v/U)/g)}function Se(v,g,U,k){let V=v.updateRanges;if(V.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,k,g.data);else{V.sort((_t,Et)=>_t.start-Et.start);let pt=0;for(let _t=1;_t<V.length;_t++){let Et=V[pt],ie=V[_t],Ot=Et.start+Et.count,At=re(ie.start,g.width,4),Kt=re(Et.start,g.width,4);ie.start<=Ot+1&&At===Kt&&re(ie.start+ie.count-1,g.width,4)===At?Et.count=Math.max(Et.count,ie.start+ie.count-Et.start):(++pt,V[pt]=ie)}V.length=pt+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let _t=0,Et=V.length;_t<Et;_t++){let ie=V[_t],Ot=Math.floor(ie.start/4),At=Math.ceil(ie.count/4),Kt=Ot%g.width,F=Math.floor(Ot/g.width),gt=At,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Kt,F,gt,dt,U,k,g.data)}v.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function $(v,g,U){let k=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(k=i.TEXTURE_3D);let tt=Xt(v,g),V=g.source;e.bindTexture(k,v.__webglTexture,i.TEXTURE0+U);let pt=n.get(V);if(V.version!==pt.__version||tt===!0){e.activeTexture(i.TEXTURE0+U);let ot=ke.getPrimaries(ke.workingColorSpace),St=g.colorSpace===Tn?null:ke.getPrimaries(g.colorSpace),Ct=g.colorSpace===Tn||ot===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let _t=S(g.image,!1,s.maxTextureSize);_t=We(g,_t);let Et=r.convert(g.format,g.colorSpace),ie=r.convert(g.type),Ot=w(g.internalFormat,Et,ie,g.colorSpace,g.isVideoTexture);Zt(k,g);let At,Kt=g.mipmaps,F=g.isVideoTexture!==!0,gt=pt.__version===void 0||tt===!0,dt=V.dataReady,vt=D(g,_t);if(g.isDepthTexture)Ot=T(g.format===or,g.type),gt&&(F?e.texStorage2D(i.TEXTURE_2D,1,Ot,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Ot,_t.width,_t.height,0,Et,ie,null));else if(g.isDataTexture)if(Kt.length>0){F&&gt&&e.texStorage2D(i.TEXTURE_2D,vt,Ot,Kt[0].width,Kt[0].height);for(let yt=0,ct=Kt.length;yt<ct;yt++)At=Kt[yt],F?dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,At.width,At.height,Et,ie,At.data):e.texImage2D(i.TEXTURE_2D,yt,Ot,At.width,At.height,0,Et,ie,At.data);g.generateMipmaps=!1}else F?(gt&&e.texStorage2D(i.TEXTURE_2D,vt,Ot,_t.width,_t.height),dt&&Se(g,_t,Et,ie)):e.texImage2D(i.TEXTURE_2D,0,Ot,_t.width,_t.height,0,Et,ie,_t.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){F&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ot,Kt[0].width,Kt[0].height,_t.depth);for(let yt=0,ct=Kt.length;yt<ct;yt++)if(At=Kt[yt],g.format!==bn)if(Et!==null)if(F){if(dt)if(g.layerUpdates.size>0){let Qt=jl(At.width,At.height,g.format,g.type);for(let ye of g.layerUpdates){let b=At.data.subarray(ye*Qt/At.data.BYTES_PER_ELEMENT,(ye+1)*Qt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,ye,At.width,At.height,1,Et,b)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,At.width,At.height,_t.depth,Et,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Ot,At.width,At.height,_t.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,At.width,At.height,_t.depth,Et,ie,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Ot,At.width,At.height,_t.depth,0,Et,ie,At.data)}else{F&&gt&&e.texStorage2D(i.TEXTURE_2D,vt,Ot,Kt[0].width,Kt[0].height);for(let yt=0,ct=Kt.length;yt<ct;yt++)At=Kt[yt],g.format!==bn?Et!==null?F?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,At.width,At.height,Et,ie,At.data):e.texImage2D(i.TEXTURE_2D,yt,Ot,At.width,At.height,0,Et,ie,At.data)}else if(g.isDataArrayTexture)if(F){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ot,_t.width,_t.height,_t.depth),dt)if(g.layerUpdates.size>0){let yt=jl(_t.width,_t.height,g.format,g.type);for(let ct of g.layerUpdates){let Qt=_t.data.subarray(ct*yt/_t.data.BYTES_PER_ELEMENT,(ct+1)*yt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,_t.width,_t.height,1,Et,ie,Qt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Et,ie,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,_t.width,_t.height,_t.depth,0,Et,ie,_t.data);else if(g.isData3DTexture)F?(gt&&e.texStorage3D(i.TEXTURE_3D,vt,Ot,_t.width,_t.height,_t.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Et,ie,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,_t.width,_t.height,_t.depth,0,Et,ie,_t.data);else if(g.isFramebufferTexture){if(gt)if(F)e.texStorage2D(i.TEXTURE_2D,vt,Ot,_t.width,_t.height);else{let yt=_t.width,ct=_t.height;for(let Qt=0;Qt<vt;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,Ot,yt,ct,0,Et,ie,null),yt>>=1,ct>>=1}}else if(Kt.length>0){if(F&&gt){let yt=K(Kt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ot,yt.width,yt.height)}for(let yt=0,ct=Kt.length;yt<ct;yt++)At=Kt[yt],F?dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Et,ie,At):e.texImage2D(i.TEXTURE_2D,yt,Ot,Et,ie,At);g.generateMipmaps=!1}else if(F){if(gt){let yt=K(_t);e.texStorage2D(i.TEXTURE_2D,vt,Ot,yt.width,yt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,ie,_t)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Et,ie,_t);m(g)&&d(k),pt.__version=V.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function G(v,g,U){if(g.image.length!==6)return;let k=Xt(v,g),tt=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+U);let V=n.get(tt);if(tt.version!==V.__version||k===!0){e.activeTexture(i.TEXTURE0+U);let pt=ke.getPrimaries(ke.workingColorSpace),ot=g.colorSpace===Tn?null:ke.getPrimaries(g.colorSpace),St=g.colorSpace===Tn||pt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ct=g.isCompressedTexture||g.image[0].isCompressedTexture,_t=g.image[0]&&g.image[0].isDataTexture,Et=[];for(let ct=0;ct<6;ct++)!Ct&&!_t?Et[ct]=S(g.image[ct],!0,s.maxCubemapSize):Et[ct]=_t?g.image[ct].image:g.image[ct],Et[ct]=We(g,Et[ct]);let ie=Et[0],Ot=r.convert(g.format,g.colorSpace),At=r.convert(g.type),Kt=w(g.internalFormat,Ot,At,g.colorSpace),F=g.isVideoTexture!==!0,gt=V.__version===void 0||k===!0,dt=tt.dataReady,vt=D(g,ie);Zt(i.TEXTURE_CUBE_MAP,g);let yt;if(Ct){F&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Kt,ie.width,ie.height);for(let ct=0;ct<6;ct++){yt=Et[ct].mipmaps;for(let Qt=0;Qt<yt.length;Qt++){let ye=yt[Qt];g.format!==bn?Ot!==null?F?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt,0,0,ye.width,ye.height,Ot,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt,Kt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt,0,0,ye.width,ye.height,Ot,At,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt,Kt,ye.width,ye.height,0,Ot,At,ye.data)}}}else{if(yt=g.mipmaps,F&&gt){yt.length>0&&vt++;let ct=K(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Kt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(_t){F?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Et[ct].width,Et[ct].height,Ot,At,Et[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Kt,Et[ct].width,Et[ct].height,0,Ot,At,Et[ct].data);for(let Qt=0;Qt<yt.length;Qt++){let b=yt[Qt].image[ct].image;F?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt+1,0,0,b.width,b.height,Ot,At,b.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt+1,Kt,b.width,b.height,0,Ot,At,b.data)}}else{F?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ot,At,Et[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Kt,Ot,At,Et[ct]);for(let Qt=0;Qt<yt.length;Qt++){let ye=yt[Qt];F?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt+1,0,0,Ot,At,ye.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Qt+1,Kt,Ot,At,ye.image[ct])}}}m(g)&&d(i.TEXTURE_CUBE_MAP),V.__version=tt.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function wt(v,g,U,k,tt,V){let pt=r.convert(U.format,U.colorSpace),ot=r.convert(U.type),St=w(U.internalFormat,pt,ot,U.colorSpace),Ct=n.get(g),_t=n.get(U);if(_t.__renderTarget=g,!Ct.__hasExternalTextures){let Et=Math.max(1,g.width>>V),ie=Math.max(1,g.height>>V);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,V,St,Et,ie,g.depth,0,pt,ot,null):e.texImage2D(tt,V,St,Et,ie,0,pt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),Gt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,tt,_t.__webglTexture,0,le(g)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,tt,_t.__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(v,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,v),g.depthBuffer){let k=g.depthTexture,tt=k&&k.isDepthTexture?k.type:null,V=T(g.stencilBuffer,tt),pt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=le(g);Gt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,V,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,V,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,V,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,v)}else{let k=g.textures;for(let tt=0;tt<k.length;tt++){let V=k[tt],pt=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),St=w(V.internalFormat,pt,ot,V.colorSpace),Ct=le(g);U&&Gt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,St,g.width,g.height):Gt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,St,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,St,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(v,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(g.depthTexture);k.__renderTarget=g,(!k.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),rt(g.depthTexture,0);let tt=k.__webglTexture,V=le(g);if(g.depthTexture.format===Zs)Gt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(g.depthTexture.format===or)Gt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function _e(v){let g=n.get(v),U=v.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==v.depthTexture){let k=v.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),k){let tt=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,k.removeEventListener("dispose",tt)};k.addEventListener("dispose",tt),g.__depthDisposeCallback=tt}g.__boundDepthTexture=k}if(v.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let k=v.texture.mipmaps;k&&k.length>0?Bt(g.__webglFramebuffer[0],v):Bt(g.__webglFramebuffer,v)}else if(U){g.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[k]),g.__webglDepthbuffer[k]===void 0)g.__webglDepthbuffer[k]=i.createRenderbuffer(),$t(g.__webglDepthbuffer[k],v,!1);else{let tt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,V)}}else{let k=v.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),$t(g.__webglDepthbuffer,v,!1);else{let tt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,V)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(v,g,U){let k=n.get(v);g!==void 0&&wt(k.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&_e(v)}function L(v){let g=v.texture,U=n.get(v),k=n.get(g);v.addEventListener("dispose",R);let tt=v.textures,V=v.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=g.version,o.memory.textures++),V){U.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[ot]=[];for(let St=0;St<g.mipmaps.length;St++)U.__webglFramebuffer[ot][St]=i.createFramebuffer()}else U.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let ot=0;ot<g.mipmaps.length;ot++)U.__webglFramebuffer[ot]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(pt)for(let ot=0,St=tt.length;ot<St;ot++){let Ct=n.get(tt[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(v.samples>0&&Gt(v)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ot=0;ot<tt.length;ot++){let St=tt[ot];U.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ot]);let Ct=r.convert(St.format,St.colorSpace),_t=r.convert(St.type),Et=w(St.internalFormat,Ct,_t,St.colorSpace,v.isXRRenderTarget===!0),ie=le(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Et,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,U.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(U.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,g);for(let ot=0;ot<6;ot++)if(g.mipmaps&&g.mipmaps.length>0)for(let St=0;St<g.mipmaps.length;St++)wt(U.__webglFramebuffer[ot][St],v,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St);else wt(U.__webglFramebuffer[ot],v,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(g)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ot=0,St=tt.length;ot<St;ot++){let Ct=tt[ot],_t=n.get(Ct),Et=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Et=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,_t.__webglTexture),Zt(Et,Ct),wt(U.__webglFramebuffer,v,Ct,i.COLOR_ATTACHMENT0+ot,Et,0),m(Ct)&&d(Et)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ot=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,k.__webglTexture),Zt(ot,g),g.mipmaps&&g.mipmaps.length>0)for(let St=0;St<g.mipmaps.length;St++)wt(U.__webglFramebuffer[St],v,g,i.COLOR_ATTACHMENT0,ot,St);else wt(U.__webglFramebuffer,v,g,i.COLOR_ATTACHMENT0,ot,0);m(g)&&d(ot),e.unbindTexture()}v.depthBuffer&&_e(v)}function ve(v){let g=v.textures;for(let U=0,k=g.length;U<k;U++){let tt=g[U];if(m(tt)){let V=C(v),pt=n.get(tt).__webglTexture;e.bindTexture(V,pt),d(V),e.unbindTexture()}}}let Nt=[],Wt=[];function Ht(v){if(v.samples>0){if(Gt(v)===!1){let g=v.textures,U=v.width,k=v.height,tt=i.COLOR_BUFFER_BIT,V=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(v),ot=g.length>1;if(ot)for(let Ct=0;Ct<g.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);let St=v.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Ct=0;Ct<g.length;Ct++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Ct]);let _t=n.get(g[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,U,k,0,0,U,k,tt,i.NEAREST),c===!0&&(Nt.length=0,Wt.length=0,Nt.push(i.COLOR_ATTACHMENT0+Ct),v.depthBuffer&&v.resolveDepthBuffer===!1&&(Nt.push(V),Wt.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<g.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Ct]);let _t=n.get(g[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){let g=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function le(v){return Math.min(s.maxSamples,v.samples)}function Gt(v){let g=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function xe(v){let g=o.render.frame;u.get(v)!==g&&(u.set(v,g),v.update())}function We(v,g){let U=v.colorSpace,k=v.format,tt=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||U!==Pi&&U!==Tn&&(ke.getTransfer(U)===Xe?(k!==bn||tt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),g}function K(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=B,this.setTexture2D=rt,this.setTexture2DArray=J,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=ce,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Gt}function D0(i,t){function e(n,s=Tn){let r,o=ke.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===rr)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===es)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===bn)return i.RGBA;if(n===Zs)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===zr)return i.RED;if(n===ro)return i.RED_INTEGER;if(n===Hl)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===lr)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Gr)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===fo)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Io||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Uo||n===Do||n===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new cc,d={},C=e.getContextAttributes(),w=null,T=null,D=[],I=[],R=new Ae,P=null,_=new Mn;_.viewport=new Pe;let y=new Mn;y.viewport=new Pe;let E=[_,y],B=new Xa,et=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let G=D[$];return G===void 0&&(G=new er,D[$]=G),G.getTargetRaySpace()},this.getControllerGrip=function($){let G=D[$];return G===void 0&&(G=new er,D[$]=G),G.getGripSpace()},this.getHand=function($){let G=D[$];return G===void 0&&(G=new er,D[$]=G),G.getHandSpace()};function rt($){let G=I.indexOf($.inputSource);if(G===-1)return;let wt=D[G];wt!==void 0&&(wt.update($.inputSource,$.frame,l||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function J(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",at);for(let $=0;$<D.length;$++){let G=I[$];G!==null&&(I[$]=null,D[$].disconnect(G))}et=null,X=null,m.reset();for(let $ in d)delete d[$];t.setRenderTarget(w),p=null,h=null,f=null,s=null,T=null,Se.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",J),s.addEventListener("inputsourceschange",at),C.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,$t=null,Bt=null;C.depth&&(Bt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=C.stencil?or:Zs,$t=C.stencil?ar:ri);let _e={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(_e),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new dn(h.textureWidth,h.textureHeight,{format:bn,type:si,depthTexture:new xs(h.textureWidth,h.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new dn(p.framebufferWidth,p.framebufferHeight,{format:bn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at($){for(let G=0;G<$.removed.length;G++){let wt=$.removed[G],$t=I.indexOf(wt);$t>=0&&(I[$t]=null,D[$t].disconnect(wt))}for(let G=0;G<$.added.length;G++){let wt=$.added[G],$t=I.indexOf(wt);if($t===-1){for(let _e=0;_e<D.length;_e++)if(_e>=I.length){I.push(wt),$t=_e;break}else if(I[_e]===null){I[_e]=wt,$t=_e;break}if($t===-1)break}let Bt=D[$t];Bt&&Bt.connect(wt)}}let j=new H,mt=new H;function It($,G,wt){j.setFromMatrixPosition(G.matrixWorld),mt.setFromMatrixPosition(wt.matrixWorld);let $t=j.distanceTo(mt),Bt=G.projectionMatrix.elements,_e=wt.projectionMatrix.elements,ce=Bt[14]/(Bt[10]-1),L=Bt[14]/(Bt[10]+1),ve=(Bt[9]+1)/Bt[5],Nt=(Bt[9]-1)/Bt[5],Wt=(Bt[8]-1)/Bt[0],Ht=(_e[8]+1)/_e[0],le=ce*Wt,Gt=ce*Ht,xe=$t/(-Wt+Ht),We=xe*-Wt;if(G.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(We),$.translateZ(xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Bt[10]===-1)$.projectionMatrix.copy(G.projectionMatrix),$.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let K=ce+xe,v=L+xe,g=le-We,U=Gt+($t-We),k=ve*L/v*K,tt=Nt*L/v*K;$.projectionMatrix.makePerspective(g,U,k,tt,K,v),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function zt($,G){G===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(G.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let G=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),B.near=y.near=_.near=G,B.far=y.far=_.far=wt,(et!==B.near||X!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),et=B.near,X=B.far),B.layers.mask=$.layers.mask|6,_.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;let $t=$.parent,Bt=B.cameras;zt(B,$t);for(let _e=0;_e<Bt.length;_e++)zt(Bt[_e],$t);Bt.length===2?It(B,_,y):B.projectionMatrix.copy(_.projectionMatrix),Zt($,B,$t)};function Zt($,G,wt){wt===null?$.matrix.copy(G.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(G.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(G.projectionMatrix),$.projectionMatrixInverse.copy(G.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Aa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return d[$]};let Xt=null;function re($,G){if(u=G.getViewerPose(l||o),x=G,u!==null){let wt=u.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let $t=!1;wt.length!==B.cameras.length&&(B.cameras.length=0,$t=!0);for(let L=0;L<wt.length;L++){let ve=wt[L],Nt=null;if(p!==null)Nt=p.getViewport(ve);else{let Ht=f.getViewSubImage(h,ve);Nt=Ht.viewport,L===0&&(t.setRenderTargetTextures(T,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(T))}let Wt=E[L];Wt===void 0&&(Wt=new Mn,Wt.layers.enable(L),Wt.viewport=new Pe,E[L]=Wt),Wt.matrix.fromArray(ve.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(ve.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),L===0&&(B.matrix.copy(Wt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),$t===!0&&B.cameras.push(Wt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let L=f.getDepthInformation(wt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Bt&&Bt.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<wt.length;L++){let ve=wt[L].camera;if(ve){let Nt=d[ve];Nt||(Nt=new Ur,d[ve]=Nt);let Wt=f.getCameraImage(ve);Nt.sourceTexture=Wt}}}}for(let wt=0;wt<D.length;wt++){let $t=I[wt],Bt=D[wt];$t!==null&&Bt!==void 0&&Bt.update($t,G,l||o)}Xt&&Xt($,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let Se=new ih;Se.setAnimationLoop(re),this.setAnimationLoop=function($){Xt=$},this.dispose=function(){}}},Es=new Xn,O0=new Be;function B0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Xl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,C,w,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,T)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,C,w):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let C=t.get(d),w=C.envMap,T=C.envMapRotation;w&&(m.envMap.value=w,Es.copy(T),Es.x*=-1,Es.y*=-1,Es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Es)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,C,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*C,m.scale.value=w*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,C){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let C=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,w){let T=w.program;n.uniformBlockBinding(C,T)}function l(C,w){let T=s[C.id];T===void 0&&(x(C),T=u(C),s[C.id]=T,C.addEventListener("dispose",m));let D=w.program;n.updateUBOMapping(C,D);let I=t.render.frame;r[C.id]!==I&&(h(C),r[C.id]=I)}function u(C){let w=f();C.__bindingPointIndex=w;let T=i.createBuffer(),D=C.__size,I=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,T),T}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(C){let w=s[C.id],T=C.uniforms,D=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,R=T.length;I<R;I++){let P=Array.isArray(T[I])?T[I]:[T[I]];for(let _=0,y=P.length;_<y;_++){let E=P[_];if(p(E,I,_,D)===!0){let B=E.__offset,et=Array.isArray(E.value)?E.value:[E.value],X=0;for(let rt=0;rt<et.length;rt++){let J=et[rt],at=S(J);typeof J=="number"||typeof J=="boolean"?(E.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,B+X,E.__data)):J.isMatrix3?(E.__data[0]=J.elements[0],E.__data[1]=J.elements[1],E.__data[2]=J.elements[2],E.__data[3]=0,E.__data[4]=J.elements[3],E.__data[5]=J.elements[4],E.__data[6]=J.elements[5],E.__data[7]=0,E.__data[8]=J.elements[6],E.__data[9]=J.elements[7],E.__data[10]=J.elements[8],E.__data[11]=0):(J.toArray(E.__data,X),X+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(C,w,T,D){let I=C.value,R=w+"_"+T;if(D[R]===void 0)return typeof I=="number"||typeof I=="boolean"?D[R]=I:D[R]=I.clone(),!0;{let P=D[R];if(typeof I=="number"||typeof I=="boolean"){if(P!==I)return D[R]=I,!0}else if(P.equals(I)===!1)return P.copy(I),!0}return!1}function x(C){let w=C.uniforms,T=0,D=16;for(let R=0,P=w.length;R<P;R++){let _=Array.isArray(w[R])?w[R]:[w[R]];for(let y=0,E=_.length;y<E;y++){let B=_[y],et=Array.isArray(B.value)?B.value:[B.value];for(let X=0,rt=et.length;X<rt;X++){let J=et[X],at=S(J),j=T%D,mt=j%at.boundary,It=j+mt;T+=mt,It!==0&&D-It<at.storage&&(T+=D-It),B.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=T,T+=at.storage}}}let I=T%D;return I>0&&(T+=D-I),C.__size=T,C.__cache={},this}function S(C){let w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=48,w.storage=48):C.isMatrix4?(w.boundary=64,w.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),w}function m(C){let w=C.target;w.removeEventListener("dispose",m);let T=o.indexOf(w.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ko=class{constructor(t={}){let{canvas:e=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),S=new Int32Array(4),m=null,d=null,C=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1;this._outputColorSpace=$n;let I=0,R=0,P=null,_=-1,y=null,E=new Pe,B=new Pe,et=null,X=new He(0),rt=0,J=e.width,at=e.height,j=1,mt=null,It=null,zt=new Pe(0,0,J,at),Zt=new Pe(0,0,J,at),Xt=!1,re=new Ir,Se=!1,$=!1,G=new Be,wt=new H,$t=new Pe,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ce(){return P===null?j:1}let L=n;function ve(M,N){return e.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let N="webgl2";if(L=ve(N,M),L===null)throw ve(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Nt,Wt,Ht,le,Gt,xe,We,K,v,g,U,k,tt,V,pt,ot,St,Ct,_t,Et,ie,Ot,At,Kt;function F(){Nt=new im(L),Nt.init(),Ot=new D0(L,Nt),Wt=new jp(L,Nt,t,Ot),Ht=new L0(L,Nt),Wt.reversedDepthBuffer&&h&&Ht.buffers.depth.setReversed(!0),le=new am(L),Gt=new _0,xe=new U0(L,Nt,Ht,Gt,Wt,Ot,le),We=new Kp(T),K=new nm(T),v=new ff(L),At=new Zp(L,v),g=new sm(L,v,le,At),U=new lm(L,g,v,le),_t=new om(L,Wt,xe),ot=new $p(Gt),k=new x0(T,We,K,Nt,Wt,At,ot),tt=new B0(T,Gt),V=new M0,pt=new A0(Nt),Ct=new Yp(T,We,K,Ht,U,p,c),St=new I0(T,U,Wt),Kt=new z0(L,le,Wt,Ht),Et=new Jp(L,Nt,le),ie=new rm(L,Nt,le),le.programs=k.programs,T.capabilities=Wt,T.extensions=Nt,T.properties=Gt,T.renderLists=V,T.shadowMap=St,T.state=Ht,T.info=le}F();let gt=new uc(T,L);this.xr=gt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=Nt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Nt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M!==void 0&&(j=M,this.setSize(J,at,!1))},this.getSize=function(M){return M.set(J,at)},this.setSize=function(M,N,nt=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=M,at=N,e.width=Math.floor(M*j),e.height=Math.floor(N*j),nt===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(J*j,at*j).floor()},this.setDrawingBufferSize=function(M,N,nt){J=M,at=N,j=nt,e.width=Math.floor(M*nt),e.height=Math.floor(N*nt),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(zt)},this.setViewport=function(M,N,nt,it){M.isVector4?zt.set(M.x,M.y,M.z,M.w):zt.set(M,N,nt,it),Ht.viewport(E.copy(zt).multiplyScalar(j).round())},this.getScissor=function(M){return M.copy(Zt)},this.setScissor=function(M,N,nt,it){M.isVector4?Zt.set(M.x,M.y,M.z,M.w):Zt.set(M,N,nt,it),Ht.scissor(B.copy(Zt).multiplyScalar(j).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(M){Ht.setScissorTest(Xt=M)},this.setOpaqueSort=function(M){mt=M},this.setTransparentSort=function(M){It=M},this.getClearColor=function(M){return M.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,nt=!0){let it=0;if(M){let q=!1;if(P!==null){let bt=P.texture.format;q=bt===lr||bt===ao||bt===ro}if(q){let bt=P.texture.type,Dt=bt===si||bt===ri||bt===sr||bt===ar||bt===io||bt===so,Vt=Ct.getClearColor(),Rt=Ct.getClearAlpha(),qt=Vt.r,se=Vt.g,ne=Vt.b;Dt?(x[0]=qt,x[1]=se,x[2]=ne,x[3]=Rt,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=qt,S[1]=se,S[2]=ne,S[3]=Rt,L.clearBufferiv(L.COLOR,0,S))}else it|=L.COLOR_BUFFER_BIT}N&&(it|=L.DEPTH_BUFFER_BIT),nt&&(it|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ct.dispose(),V.dispose(),pt.dispose(),Gt.dispose(),We.dispose(),K.dispose(),U.dispose(),At.dispose(),Kt.dispose(),k.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Z),gt.removeEventListener("sessionend",Q),ut.stop()};function dt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let M=le.autoReset,N=St.enabled,nt=St.autoUpdate,it=St.needsUpdate,q=St.type;F(),le.autoReset=M,St.enabled=N,St.autoUpdate=nt,St.needsUpdate=it,St.type=q}function yt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ct(M){let N=M.target;N.removeEventListener("dispose",ct),Qt(N)}function Qt(M){ye(M),Gt.remove(M)}function ye(M){let N=Gt.get(M).programs;N!==void 0&&(N.forEach(function(nt){k.releaseProgram(nt)}),M.isShaderMaterial&&k.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,nt,it,q,bt){N===null&&(N=Bt);let Dt=q.isMesh&&q.matrixWorld.determinant()<0,Vt=Jt(M,N,nt,it,q);Ht.setMaterial(it,Dt);let Rt=nt.index,qt=1;if(it.wireframe===!0){if(Rt=g.getWireframeAttribute(nt),Rt===void 0)return;qt=2}let se=nt.drawRange,ne=nt.attributes.position,Te=se.start*qt,Re=(se.start+se.count)*qt;bt!==null&&(Te=Math.max(Te,bt.start*qt),Re=Math.min(Re,(bt.start+bt.count)*qt)),Rt!==null?(Te=Math.max(Te,0),Re=Math.min(Re,Rt.count)):ne!=null&&(Te=Math.max(Te,0),Re=Math.min(Re,ne.count));let Ve=Re-Te;if(Ve<0||Ve===1/0)return;At.setup(q,it,Vt,nt,Rt);let ze,De=Et;if(Rt!==null&&(ze=v.get(Rt),De=ie,De.setIndex(ze)),q.isMesh)it.wireframe===!0?(Ht.setLineWidth(it.wireframeLinewidth*ce()),De.setMode(L.LINES)):De.setMode(L.TRIANGLES);else if(q.isLine){let he=it.linewidth;he===void 0&&(he=1),Ht.setLineWidth(he*ce()),q.isLineSegments?De.setMode(L.LINES):q.isLineLoop?De.setMode(L.LINE_LOOP):De.setMode(L.LINE_STRIP)}else q.isPoints?De.setMode(L.POINTS):q.isSprite&&De.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))De.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let he=q._multiDrawStarts,Mt=q._multiDrawCounts,Ft=q._multiDrawCount,be=Rt?v.get(Rt).bytesPerElement:1,hn=Gt.get(it).currentProgram.getUniforms();for(let Ze=0;Ze<Ft;Ze++)hn.setValue(L,"_gl_DrawID",Ze),De.render(he[Ze]/be,Mt[Ze])}else if(q.isInstancedMesh)De.renderInstances(Te,Ve,q.count);else if(nt.isInstancedBufferGeometry){let he=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Mt=Math.min(nt.instanceCount,he);De.renderInstances(Te,Ve,Mt)}else De.render(Te,Ve)};function b(M,N,nt){M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=Rn,M.needsUpdate=!0,Lt(M,N,nt),M.side=Ii,M.needsUpdate=!0,Lt(M,N,nt),M.side=mn):Lt(M,N,nt)}this.compile=function(M,N,nt=null){nt===null&&(nt=M),d=pt.get(nt),d.init(N),w.push(d),nt.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),M!==nt&&M.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();let it=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){let Vt=bt[Dt];b(Vt,nt,q),it.add(Vt)}else b(bt,nt,q),it.add(bt)}),d=w.pop(),it},this.compileAsync=function(M,N,nt=null){let it=this.compile(M,N,nt);return new Promise(q=>{function bt(){if(it.forEach(function(Dt){Gt.get(Dt).currentProgram.isReady()&&it.delete(Dt)}),it.size===0){q(M);return}setTimeout(bt,10)}Nt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let z=null;function W(M){z&&z(M)}function Z(){ut.stop()}function Q(){ut.start()}let ut=new ih;ut.setAnimationLoop(W),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(M){z=M,gt.setAnimationLoop(M),M===null?ut.stop():ut.start()},gt.addEventListener("sessionstart",Z),gt.addEventListener("sessionend",Q),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(N),N=gt.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,N,P),d=pt.get(M,w.length),d.init(N),w.push(d),G.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),re.setFromProjectionMatrix(G,ci,N.reversedDepth),$=this.localClippingEnabled,Se=ot.init(this.clippingPlanes,$),m=V.get(M,C.length),m.init(),C.push(m),gt.enabled===!0&&gt.isPresenting===!0){let bt=T.xr.getDepthSensingMesh();bt!==null&&lt(bt,N,-1/0,T.sortObjects)}lt(M,N,0,T.sortObjects),m.finish(),T.sortObjects===!0&&m.sort(mt,It),_e=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,_e&&Ct.addToRenderList(m,M),this.info.render.frame++,Se===!0&&ot.beginShadows();let nt=d.state.shadowsArray;St.render(nt,M,N),Se===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,q=m.transmissive;if(d.setupLights(),N.isArrayCamera){let bt=N.cameras;if(q.length>0)for(let Dt=0,Vt=bt.length;Dt<Vt;Dt++){let Rt=bt[Dt];Ut(it,q,M,Rt)}_e&&Ct.render(M);for(let Dt=0,Vt=bt.length;Dt<Vt;Dt++){let Rt=bt[Dt];ht(m,M,Rt,Rt.viewport)}}else q.length>0&&Ut(it,q,M,N),_e&&Ct.render(M),ht(m,M,N);P!==null&&R===0&&(xe.updateMultisampleRenderTarget(P),xe.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(T,M,N),At.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(d=w[w.length-1],Se===!0&&ot.setGlobalState(T.clippingPlanes,d.state.camera)):d=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function lt(M,N,nt,it){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)nt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||re.intersectsSprite(M)){it&&$t.setFromMatrixPosition(M.matrixWorld).applyMatrix4(G);let Dt=U.update(M),Vt=M.material;Vt.visible&&m.push(M,Dt,Vt,nt,$t.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||re.intersectsObject(M))){let Dt=U.update(M),Vt=M.material;if(it&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),$t.copy(M.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),$t.copy(Dt.boundingSphere.center)),$t.applyMatrix4(M.matrixWorld).applyMatrix4(G)),Array.isArray(Vt)){let Rt=Dt.groups;for(let qt=0,se=Rt.length;qt<se;qt++){let ne=Rt[qt],Te=Vt[ne.materialIndex];Te&&Te.visible&&m.push(M,Dt,Te,nt,$t.z,ne)}}else Vt.visible&&m.push(M,Dt,Vt,nt,$t.z,null)}}let bt=M.children;for(let Dt=0,Vt=bt.length;Dt<Vt;Dt++)lt(bt[Dt],N,nt,it)}function ht(M,N,nt,it){let q=M.opaque,bt=M.transmissive,Dt=M.transparent;d.setupLightsView(nt),Se===!0&&ot.setGlobalState(T.clippingPlanes,nt),it&&Ht.viewport(E.copy(it)),q.length>0&&Pt(q,N,nt),bt.length>0&&Pt(bt,N,nt),Dt.length>0&&Pt(Dt,N,nt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Ut(M,N,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new dn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?es:si,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let bt=d.state.transmissionRenderTarget[it.id],Dt=it.viewport||E;bt.setSize(Dt.z*T.transmissionResolutionScale,Dt.w*T.transmissionResolutionScale);let Vt=T.getRenderTarget(),Rt=T.getActiveCubeFace(),qt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(X),rt=T.getClearAlpha(),rt<1&&T.setClearColor(16777215,.5),T.clear(),_e&&Ct.render(nt);let se=T.toneMapping;T.toneMapping=hi;let ne=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),Se===!0&&ot.setGlobalState(T.clippingPlanes,it),Pt(M,nt,it),xe.updateMultisampleRenderTarget(bt),xe.updateRenderTargetMipmap(bt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Re=0,Ve=N.length;Re<Ve;Re++){let ze=N[Re],De=ze.object,he=ze.geometry,Mt=ze.material,Ft=ze.group;if(Mt.side===mn&&De.layers.test(it.layers)){let be=Mt.side;Mt.side=Rn,Mt.needsUpdate=!0,ft(De,nt,it,he,Mt,Ft),Mt.side=be,Mt.needsUpdate=!0,Te=!0}}Te===!0&&(xe.updateMultisampleRenderTarget(bt),xe.updateRenderTargetMipmap(bt))}T.setRenderTarget(Vt,Rt,qt),T.setClearColor(X,rt),ne!==void 0&&(it.viewport=ne),T.toneMapping=se}function Pt(M,N,nt){let it=N.isScene===!0?N.overrideMaterial:null;for(let q=0,bt=M.length;q<bt;q++){let Dt=M[q],Vt=Dt.object,Rt=Dt.geometry,qt=Dt.group,se=Dt.material;se.allowOverride===!0&&it!==null&&(se=it),Vt.layers.test(nt.layers)&&ft(Vt,N,nt,Rt,se,qt)}}function ft(M,N,nt,it,q,bt){M.onBeforeRender(T,N,nt,it,q,bt),M.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(T,N,nt,it,M,bt),q.transparent===!0&&q.side===mn&&q.forceSinglePass===!1?(q.side=Rn,q.needsUpdate=!0,T.renderBufferDirect(nt,N,it,q,M,bt),q.side=Ii,q.needsUpdate=!0,T.renderBufferDirect(nt,N,it,q,M,bt),q.side=mn):T.renderBufferDirect(nt,N,it,q,M,bt),M.onAfterRender(T,N,nt,it,q,bt)}function Lt(M,N,nt){N.isScene!==!0&&(N=Bt);let it=Gt.get(M),q=d.state.lights,bt=d.state.shadowsArray,Dt=q.state.version,Vt=k.getParameters(M,q.state,bt,N,nt),Rt=k.getProgramCacheKey(Vt),qt=it.programs;it.environment=M.isMeshStandardMaterial?N.environment:null,it.fog=N.fog,it.envMap=(M.isMeshStandardMaterial?K:We).get(M.envMap||it.environment),it.envMapRotation=it.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,qt===void 0&&(M.addEventListener("dispose",ct),qt=new Map,it.programs=qt);let se=qt.get(Rt);if(se!==void 0){if(it.currentProgram===se&&it.lightsStateVersion===Dt)return fe(M,Vt),se}else Vt.uniforms=k.getUniforms(M),M.onBeforeCompile(Vt,T),se=k.acquireProgram(Vt,Rt),qt.set(Rt,se),it.uniforms=Vt.uniforms;let ne=it.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ne.clippingPlanes=ot.uniform),fe(M,Vt),it.needsLights=pe(M),it.lightsStateVersion=Dt,it.needsLights&&(ne.ambientLightColor.value=q.state.ambient,ne.lightProbe.value=q.state.probe,ne.directionalLights.value=q.state.directional,ne.directionalLightShadows.value=q.state.directionalShadow,ne.spotLights.value=q.state.spot,ne.spotLightShadows.value=q.state.spotShadow,ne.rectAreaLights.value=q.state.rectArea,ne.ltc_1.value=q.state.rectAreaLTC1,ne.ltc_2.value=q.state.rectAreaLTC2,ne.pointLights.value=q.state.point,ne.pointLightShadows.value=q.state.pointShadow,ne.hemisphereLights.value=q.state.hemi,ne.directionalShadowMap.value=q.state.directionalShadowMap,ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ne.spotShadowMap.value=q.state.spotShadowMap,ne.spotLightMatrix.value=q.state.spotLightMatrix,ne.spotLightMap.value=q.state.spotLightMap,ne.pointShadowMap.value=q.state.pointShadowMap,ne.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=se,it.uniformsList=null,se}function Yt(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=hr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function fe(M,N){let nt=Gt.get(M);nt.outputColorSpace=N.outputColorSpace,nt.batching=N.batching,nt.batchingColor=N.batchingColor,nt.instancing=N.instancing,nt.instancingColor=N.instancingColor,nt.instancingMorph=N.instancingMorph,nt.skinning=N.skinning,nt.morphTargets=N.morphTargets,nt.morphNormals=N.morphNormals,nt.morphColors=N.morphColors,nt.morphTargetsCount=N.morphTargetsCount,nt.numClippingPlanes=N.numClippingPlanes,nt.numIntersection=N.numClipIntersection,nt.vertexAlphas=N.vertexAlphas,nt.vertexTangents=N.vertexTangents,nt.toneMapping=N.toneMapping}function Jt(M,N,nt,it,q){N.isScene!==!0&&(N=Bt),xe.resetTextureUnits();let bt=N.fog,Dt=it.isMeshStandardMaterial?N.environment:null,Vt=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Pi,Rt=(it.isMeshStandardMaterial?K:We).get(it.envMap||Dt),qt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,se=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ne=!!nt.morphAttributes.position,Te=!!nt.morphAttributes.normal,Re=!!nt.morphAttributes.color,Ve=hi;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=T.toneMapping);let ze=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,De=ze!==void 0?ze.length:0,he=Gt.get(it),Mt=d.state.lights;if(Se===!0&&($===!0||M!==y)){let cn=M===y&&it.id===_;ot.setState(it,M,cn)}let Ft=!1;it.version===he.__version?(he.needsLights&&he.lightsStateVersion!==Mt.state.version||he.outputColorSpace!==Vt||q.isBatchedMesh&&he.batching===!1||!q.isBatchedMesh&&he.batching===!0||q.isBatchedMesh&&he.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&he.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&he.instancing===!1||!q.isInstancedMesh&&he.instancing===!0||q.isSkinnedMesh&&he.skinning===!1||!q.isSkinnedMesh&&he.skinning===!0||q.isInstancedMesh&&he.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&he.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&he.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&he.instancingMorph===!1&&q.morphTexture!==null||he.envMap!==Rt||it.fog===!0&&he.fog!==bt||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==ot.numPlanes||he.numIntersection!==ot.numIntersection)||he.vertexAlphas!==qt||he.vertexTangents!==se||he.morphTargets!==ne||he.morphNormals!==Te||he.morphColors!==Re||he.toneMapping!==Ve||he.morphTargetsCount!==De)&&(Ft=!0):(Ft=!0,he.__version=it.version);let be=he.currentProgram;Ft===!0&&(be=Lt(it,N,q));let hn=!1,Ze=!1,Vn=!1,jt=be.getUniforms(),en=he.uniforms;if(Ht.useProgram(be.program)&&(hn=!0,Ze=!0,Vn=!0),it.id!==_&&(_=it.id,Ze=!0),hn||y!==M){Ht.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),jt.setValue(L,"projectionMatrix",M.projectionMatrix),jt.setValue(L,"viewMatrix",M.matrixWorldInverse);let pn=jt.map.cameraPosition;pn!==void 0&&pn.setValue(L,wt.setFromMatrixPosition(M.matrixWorld)),Wt.logarithmicDepthBuffer&&jt.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&jt.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Ze=!0,Vn=!0)}if(q.isSkinnedMesh){jt.setOptional(L,q,"bindMatrix"),jt.setOptional(L,q,"bindMatrixInverse");let cn=q.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),jt.setValue(L,"boneTexture",cn.boneTexture,xe))}q.isBatchedMesh&&(jt.setOptional(L,q,"batchingTexture"),jt.setValue(L,"batchingTexture",q._matricesTexture,xe),jt.setOptional(L,q,"batchingIdTexture"),jt.setValue(L,"batchingIdTexture",q._indirectTexture,xe),jt.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&jt.setValue(L,"batchingColorTexture",q._colorsTexture,xe));let _n=nt.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&_t.update(q,nt,be),(Ze||he.receiveShadow!==q.receiveShadow)&&(he.receiveShadow=q.receiveShadow,jt.setValue(L,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(en.envMap.value=Rt,en.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),Ze&&(jt.setValue(L,"toneMappingExposure",T.toneMappingExposure),he.needsLights&&ae(en,Vn),bt&&it.fog===!0&&tt.refreshFogUniforms(en,bt),tt.refreshMaterialUniforms(en,it,j,at,d.state.transmissionRenderTarget[M.id]),hr.upload(L,Yt(he),en,xe)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(hr.upload(L,Yt(he),en,xe),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&jt.setValue(L,"center",q.center),jt.setValue(L,"modelViewMatrix",q.modelViewMatrix),jt.setValue(L,"normalMatrix",q.normalMatrix),jt.setValue(L,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let cn=it.uniformsGroups;for(let pn=0,On=cn.length;pn<On;pn++){let fi=cn[pn];Kt.update(fi,be),Kt.bind(fi,be)}}return be}function ae(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function pe(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,N,nt){let it=Gt.get(M);it.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Gt.get(M.texture).__webglTexture=N,Gt.get(M.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let nt=Gt.get(M);nt.__webglFramebuffer=N,nt.__useDefaultFramebuffer=N===void 0};let tn=L.createFramebuffer();this.setRenderTarget=function(M,N=0,nt=0){P=M,I=N,R=nt;let it=!0,q=null,bt=!1,Dt=!1;if(M){let Rt=Gt.get(M);if(Rt.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(L.FRAMEBUFFER,null),it=!1;else if(Rt.__webglFramebuffer===void 0)xe.setupRenderTarget(M);else if(Rt.__hasExternalTextures)xe.rebindTextures(M,Gt.get(M.texture).__webglTexture,Gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ne=M.depthTexture;if(Rt.__boundDepthTexture!==ne){if(ne!==null&&Gt.has(ne)&&(M.width!==ne.image.width||M.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(M)}}let qt=M.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Dt=!0);let se=Gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(se[N])?q=se[N][nt]:q=se[N],bt=!0):M.samples>0&&xe.useMultisampledRTT(M)===!1?q=Gt.get(M).__webglMultisampledFramebuffer:Array.isArray(se)?q=se[nt]:q=se,E.copy(M.viewport),B.copy(M.scissor),et=M.scissorTest}else E.copy(zt).multiplyScalar(j).floor(),B.copy(Zt).multiplyScalar(j).floor(),et=Xt;if(nt!==0&&(q=tn),Ht.bindFramebuffer(L.FRAMEBUFFER,q)&&it&&Ht.drawBuffers(M,q),Ht.viewport(E),Ht.scissor(B),Ht.setScissorTest(et),bt){let Rt=Gt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,nt)}else if(Dt){let Rt=N;for(let qt=0;qt<M.textures.length;qt++){let se=Gt.get(M.textures[qt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qt,se.__webglTexture,nt,Rt)}}else if(M!==null&&nt!==0){let Rt=Gt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rt.__webglTexture,nt)}_=-1},this.readRenderTargetPixels=function(M,N,nt,it,q,bt,Dt,Vt=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Rt){Ht.bindFramebuffer(L.FRAMEBUFFER,Rt);try{let qt=M.textures[Vt],se=qt.format,ne=qt.type;if(!Wt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-it&&nt>=0&&nt<=M.height-q&&(M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Vt),L.readPixels(N,nt,it,q,Ot.convert(se),Ot.convert(ne),bt))}finally{let qt=P!==null?Gt.get(P).__webglFramebuffer:null;Ht.bindFramebuffer(L.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(M,N,nt,it,q,bt,Dt,Vt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Rt)if(N>=0&&N<=M.width-it&&nt>=0&&nt<=M.height-q){Ht.bindFramebuffer(L.FRAMEBUFFER,Rt);let qt=M.textures[Vt],se=qt.format,ne=qt.type;if(!Wt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.bufferData(L.PIXEL_PACK_BUFFER,bt.byteLength,L.STREAM_READ),M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Vt),L.readPixels(N,nt,it,q,Ot.convert(se),Ot.convert(ne),0);let Re=P!==null?Gt.get(P).__webglFramebuffer:null;Ht.bindFramebuffer(L.FRAMEBUFFER,Re);let Ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Iu(L,Ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,bt),L.deleteBuffer(Te),L.deleteSync(Ve),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,nt=0){let it=Math.pow(2,-nt),q=Math.floor(M.image.width*it),bt=Math.floor(M.image.height*it),Dt=N!==null?N.x:0,Vt=N!==null?N.y:0;xe.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,nt,0,0,Dt,Vt,q,bt),Ht.unbindTexture()};let Ke=L.createFramebuffer(),qe=L.createFramebuffer();this.copyTextureToTexture=function(M,N,nt=null,it=null,q=0,bt=null){bt===null&&(q!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=q,q=0):bt=0);let Dt,Vt,Rt,qt,se,ne,Te,Re,Ve,ze=M.isCompressedTexture?M.mipmaps[bt]:M.image;if(nt!==null)Dt=nt.max.x-nt.min.x,Vt=nt.max.y-nt.min.y,Rt=nt.isBox3?nt.max.z-nt.min.z:1,qt=nt.min.x,se=nt.min.y,ne=nt.isBox3?nt.min.z:0;else{let _n=Math.pow(2,-q);Dt=Math.floor(ze.width*_n),Vt=Math.floor(ze.height*_n),M.isDataArrayTexture?Rt=ze.depth:M.isData3DTexture?Rt=Math.floor(ze.depth*_n):Rt=1,qt=0,se=0,ne=0}it!==null?(Te=it.x,Re=it.y,Ve=it.z):(Te=0,Re=0,Ve=0);let De=Ot.convert(N.format),he=Ot.convert(N.type),Mt;N.isData3DTexture?(xe.setTexture3D(N,0),Mt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(xe.setTexture2DArray(N,0),Mt=L.TEXTURE_2D_ARRAY):(xe.setTexture2D(N,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Ft=L.getParameter(L.UNPACK_ROW_LENGTH),be=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ze=L.getParameter(L.UNPACK_SKIP_ROWS),Vn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ze.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ze.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,se),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ne);let jt=M.isDataArrayTexture||M.isData3DTexture,en=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let _n=Gt.get(M),cn=Gt.get(N),pn=Gt.get(_n.__renderTarget),On=Gt.get(cn.__renderTarget);Ht.bindFramebuffer(L.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let fi=0;fi<Rt;fi++)jt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.get(M).__webglTexture,q,ne+fi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,bt,Ve+fi)),L.blitFramebuffer(qt,se,Dt,Vt,Te,Re,Dt,Vt,L.DEPTH_BUFFER_BIT,L.NEAREST);Ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Gt.has(M)){let _n=Gt.get(M),cn=Gt.get(N);Ht.bindFramebuffer(L.READ_FRAMEBUFFER,Ke),Ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,qe);for(let pn=0;pn<Rt;pn++)jt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,q,ne+pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,q),en?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,bt,Ve+pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,bt),q!==0?L.blitFramebuffer(qt,se,Dt,Vt,Te,Re,Dt,Vt,L.COLOR_BUFFER_BIT,L.NEAREST):en?L.copyTexSubImage3D(Mt,bt,Te,Re,Ve+pn,qt,se,Dt,Vt):L.copyTexSubImage2D(Mt,bt,Te,Re,qt,se,Dt,Vt);Ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else en?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Mt,bt,Te,Re,Ve,Dt,Vt,Rt,De,he,ze.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,bt,Te,Re,Ve,Dt,Vt,Rt,De,ze.data):L.texSubImage3D(Mt,bt,Te,Re,Ve,Dt,Vt,Rt,De,he,ze):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,bt,Te,Re,Dt,Vt,De,he,ze.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,bt,Te,Re,ze.width,ze.height,De,ze.data):L.texSubImage2D(L.TEXTURE_2D,bt,Te,Re,Dt,Vt,De,he,ze);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Vn),bt===0&&N.generateMipmaps&&L.generateMipmap(Mt),Ht.unbindTexture()},this.initRenderTarget=function(M){Gt.get(M).__webglFramebuffer===void 0&&xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?xe.setTextureCube(M,0):M.isData3DTexture?xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?xe.setTexture2DArray(M,0):xe.setTexture2D(M,0),Ht.unbindTexture()},this.resetState=function(){I=0,R=0,P=null,Ht.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var lh="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAIAAgADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDUzxSA4p2M0qpX5xY/ZBgBJ9qlTPYU7aqjmoJ7+O2U8gUrajuTsdo54rNvL+OMHnJqle61uU7fzrBuL4yMSzYFbRhcxlUSNG41TBOKzrvUJCpIbBrLvtbt7VWJbdiuO1Xx2d5VEO0dq7qdOxxVKp0t7fsQwMnJrHl0S6v26lFbpmubi8Wbp97xscdKvjxbqFxIDCpRe1diSRwt31ZuSfD1xErPIC3XBPSktvC0UbhGlUEelZR1LVpwWkmYZ96ZbxXzPvMjHJ6k0uoXR1X9lWdkp3Nub3NVJbuCEnaB7ZqtHbM6Au5LHrzTrjTQEDdaTuS2I+vQQKckZ+lNXxRCxwEJPrVJ9K3sN3QULpkMZyzCly6ambn2NEeJgOVGPc1UufEUkwyr81Q1C0URnygXPqKzILe4DgFTzSsmLnNqG6uJ5AzzME+tdDYXVrEo8xy59KwbXTZmRSwwtXU01IyDJKFH1ocexakdH/a1vtARFB9RTorgud2Tj0rEtjp1sSXnJx71JLrdorARkv8ASo5S/aWN6TVjapwAKqf249xnaxHqayDfrdA4ibA9qWNl2kJ8ufWnyWD2tzZgu42b55GY+masz6pBAmV2hvrXLPbMp3mTH0NRo6K2WYNz/EaGg9pY6JPEEh4UgCrR1BXUbmyx965c6rFECFCkVE+rKF60coe1Op3wFuPmOetXYZnCARbQPWuOt9eijI3nOK1IPE8IwFwKOUaqXN5jcg5ds56USXNzAMgAVjv4mTqGBP1qL+13nbJc4o5TT2hsPqV26HJNVvtNzJkMTT7S/BT56WWcEkqyge9Q4lqqS2yu4AO4irv2CHbuZeagsrmLHzSqAOoFaIvLZBn79S4D9rqU0WKN9oSr0KLIABH+lLFfW7ygJEPqa04mSNA/ApcpoporxaWZMfu8U5tMaNuBih9aWF9u8AVZ/ta3eMN5gzS5HubKohYracx7U4pkOh3FzL3I9agfxJHascEEVCfH/k5WGMk/SocWWqh0iaG0EQw3PvUsFo6OMkYrkP8AhOb+U4SHI960LfX7y4Qb0CH1zUuNi1M6Y2ozy1TeVGi5zXLy39yx+V8CkSa6c4abA9jU2K52dK06xd6RdVC8Z4rAFrMeTOSKT54z3I+tJxGqh0a6oX6NiphcySLxIBXOLcsMDbjHvVqO7RCN35CoaRqm2bCrMTnzCfxqdWcDBbmsg6ju+5uxUkMk8hzzipt2NVc1PtDR9yad9rnb7vNR28RYDdzVyKPByBxSsW3YjjE7YLEgVKW2Dk5qSVgoqlNKBnmpaFctI69SalEyKM1iyXZUH5qat7j1NRYLs22vgOlNW9LnFZS3yvwF5p8crCQHtS5S0zYWQmp4TmqcUgKjJFTpMq45p2sFy7kAUhkFUzeD1pjXYPeiwHClgpqN7kJ3qrc3YQHms6W9Z84rRJs4ZTsXrnUSM/NisK8vi7HkmpJiWX5mwKqNLbo3Jzj1rSMDknUaILgysnBIzVC5sXdCWc1sC7ikOTjAqhqN6g4BArrhGxzSncwbnRo3Ql3wPSsSbQrPeflzXQyXMbZBk/Cs661C2t+4J711pHJKRkx6AjyfImAPatKDTRBtwnT1FRSeLba1X5YtxHeqw8YC5f7oUelOzI5kbUduincy8e9RTliCRhVFZs2uDZ9/isu+1nzF2+YcHsDVKJm6hoz6r9mbrmon8RSOuB0rAYl3znINWFjYp6VVu5k6jZpf2++cHmoJday3zDIqg6bT7etLGAzjAzin0sRzM001nEY2xlue9RzazK2cR7T2qIkqOgpUkGeU3fhU2sVca2uXrALkgUiXNxO+ZJDip3dAPufU4pnmQqAxIoYXJ0USnGc1ZUxWq7uCw9ayXvYt3ysRUbTeYeZMj60JXC5rv4jkiQquBn0qi+tXEwwHOaqmAtyOnrSxxBSBnvWlhcxaW5uZgA7sRTw5VfmJ/GoxHLgBc4qKdZ8fdJFS4BzF+3YSMPmzVi4RccDPqa59ZJ4CGWNsfSrses7UAliINTyicmWiyoQDSSTwcAkg+1VpdRilH3cfWoGXeu4EEUWHzsuI8YlBEpAq9HqkcBH7zOKwWbb7/Sqk8wHfn0qrXF7Ro7CTXVlKgSMv0NWRrMbQbfMYsO9efLeSRnoSO1aljqy7DuQAjvT5B+1Org1pYjksW9a0YvFMSrtEZPpzXEPq0adeQary6ztOYwopOA1VZ30vie5gUND39ag/4S7VJOGxt9zXGW+tSyuAzAVtRvI6btwI70nCw/bmpLq9zPzvIb0U1Jb3V0VLeaT7E1g3F8IR7juKYviaNV25I96hwexsq3mdbHHeTkMW4+ta1nbuhGdpPf1rzxvEz/wXBApE8TXCfNHcHd7mo9kzRV0j16CKSFN4QfjTXup5DhSF9q80tvG982EeUEfWt/TvFTNy/OO461EqbN4V7naQQ3UgwWODTvIuYWzk8Vz8PjGRjiKMn3anv4kuiclT+VZ+zZ0+2TOwtbl/L+Zunapku4mf5n/CuJXxNKoPyHNOTVpJzlhtHrU+zbNFUR3tvLAsgJClfc1eMlo2DlcV54dRyoG9qsi5by9wnP0JodK6NFVsegrc2kajG3NDarCg4YGvNjfy7shy2Pep4NQlfG5jWfsbHTGuj0WPX4VpX8SheFXNcVEzOMhiauWzHIBqHC25t7RM6F9ZuLg4VTg0qRXUxyWK5qjb3QjIA5NXkv3Az0qGkh8yZKbN+N7mpEgjQdaqPePI2M8UBz61NrhzFwBFNOa52/dFUPtAB5NKb6JRjNHKPmLYupM/exVqKVnHLmsRrsOeOlTW940Z+Y/L71DQKRtlcjqTUiYXrVO3ukkAweasFsrnNT5GnMeUXeqpz8wFUJNajQY3CuZ1HVfnKrk/SqcMFxfNkKwX3r0Y0z56VW5v3mvo2VV81mzargDDZNQtoki/MxwKqzqlscEjPqa1UEc7qXLMutSoMA4NZ1zq7sGO8sx7mllMci8HOe9UXiVWyeR7Voo2MZTZHvuLhs7iAT60txZNIPvfrTjNsXEa81ERO2STxWxg2yMabEg/eOPpVW5ghiB2MM0twHOdxNZsgO/BzimkQ2MmcvwHP51CBIvfNSNhTwMmomkZSeK2sYMeryq2ck47VY/tOVQAFNVkugBz+lWYLyIn5losK4xr+RuCppYr+RW/+tV4S2sgGcU8Wtu4yOKl6Forrq7ZwRzVuDVRxkD8qgayh3cc596t29lCgySKl2Y27BJqMZQ1Qe/iY4P6VfurS3CkhhyPWsW5jjBO0jNTyi5h091Dg44NV/tLDIUZqu0KuSGbH0pgCRIQHINaRWhNy2L6Q8eYy57VbtjPL91/wrnGeXzPvEgdKlS7uIiHVjxVWFc6iGW5RsEsB7ir6TT/AChH6+1ciPGV9C2JF3oOMYFMPjZ2fhSgppCbO0aaZMhjurOuLghySB+Vc3N4wZjnr7mqU/ipnJO2lykuZ0wukV/mGD606S8QIQrVxcmvyS+v0pBrLoOec0+W5POdY99x1qo93gk5rAXXCxAKmpDeBwMZFPlI5zbGo4XoG9M0062QMBQtZNtIJnIYlV9RzT5raMMcSE00g5nuXjeNO4y2AaldMgYkFYjh4uhyKabySLqTVWQuc2GilUbhKeKIdZuoWMZuDtPYGstdT3LgsRmqssrsxIYEUctxqR0/9pu+N0hP1ppugxwWzXMC5cnBJxWnY5Zcls/Wk0PnZqJJlxzVwxoEHz4b2rL+0pEuD96nJcCUEqcEUuUOc0FWRRuDscd6hfxJc6ewG4kDioItQaPg8jvmluFjuU3HaT6ZpKKLU2i9bePLiIhkfH1rf074pOuBOquPWuBa1j3EAYqN7IbSUf8ADNV7NGiryXU9kg8cWV/HkAAn0pV8SQq2BNgehrxe0MttNncR+NdPp2qRso3gE+9YSpdjpjXfU9St/EELAAuD+FWjrcKgbec+teewX9qwH7za3oavLeDHEgYdsVm6Zqqx2R1+GMg5AFXLTXraR1w4rz83IfrQGVvuna3txU+y0N1VZ67barCy5DBasnWY0AAZfzryEXk9pg+a2PQmtGy1iefgsDUOCZ0Kuz1WDXrcEZIz9a0YNXt5CMOPzryyK4mJGe/erkN1LCQSxArndNHRHEXPTzcI3KsM/WmvcnjDcVwsGr/KB5hHvmrCavg480n8Kz9nY3VU615gDktTkVZOexrlk1l84P3fWr1vq/GGxj2o5S/am8RsXC8imiUkGNutV7S78xSQwxV2KSKYbWYK/rUOOo1UZFaXUlnLtckg9DW5FeeYoOax5I05UsG9CKbDM1rIFfhfWs5QNFUueVxQ2cHzOQ7YpsmsxWysVUACsO+mktl25+asK9uLiXgN1r0Uj59s39R8XArgYFctea3LNIWXLA9zUY0uefJOfrUsGkSr1BIrRaGMpElvdzSIGJwPSrUFwZMhunrVWS0mjBXAUVXlSRON34CqSM73NlWQDIxmkmu9iEYrKgaZiF5rQismlX5jVeormZd3WSeapGQOfmrZl0n5s4GKrzaGwyysKaZDZQAQcgZpkxRgQAM06WOW2JzyPaqMlztk75rVGbBsIcEZpNxc4C4qWOdGI3AVMssJOOn1qWJIrRSoGwzbSPWr9u6Nx5ufbNNXR1u23Blx9aV9HSAkh+nvSsVsTtbc5WQY+tU5xMuTvOPrUEqFWwspqtOJ8Ehtw9jTsTuWDJJ/ESRQWjx83BrO86bb3/GoJJ5fcmnYhmsRG3OajlRD0xWSNRkj7dKDqmTycGqJuy88ZDfKvHrTQHzgcH0qmurHOO1Srd7znJHvTsK5M9uzZJAx9KpXFijA9jVtbtgAPvU138wdMGmiGZq2SA8k4oazhzncM1caAkZqjPCQ/Xj1qjNsVbJchiwx6Uslqg5GKarFWxnI9KbIXOdoP0piHCJVGTjPtUchxnBP4UwTdmBpplOPl4HvVCE3OjbkY5prXMu/dgnFOLnHP51LaurNgjIppD2GprRKhGjz708zxyDOSM9iKsyW8O3IUD61XPljoBQAsKJM2BU0tqqABkP1FVI22TZTg1vWtzDMgEijPvRYCgtsiR7yMqPWnQXkMZIyR7VYu2SNyrMpiP6VzmoIscpMUmR2xRuO5fub5lkYqMr6Zqg2ussuCCBUMLsCMnNXRDbXKHcoDUWFclh1YSDCvnPrU8N+N33ufaueuEFu52HGPSoBetGc/wAVOyC52a3G/gkHPepMejfga5O111iwV1x71uW14s6jnmlYady7na3KnNP81MfMpU+oogQswGcg0s8I5ABB/SlYd2hi3O1vlkPHSpl1yWDGCTis6S1kzkD8qkto8uFkB/GlYtTZr2niyRpAGJx6YrrdM1uG6Ub1A4rhp9LwBJGPyq/pjyRYDD61m0dUKjPQcW14mxTg9s1SkhksJNwY4HrWPBcZG5SQfTNXYNWXOyYEjp61i4s3UzorXXPMiA4DCpk1Ca4O3ORXP+fEQDEPwq3a3Lx84wKy5DRTZuJLIjdTmtGAltpzk9we1YUGpxOwVvvCtP7fGIwDyPWs+U3jUOhtVjcBWbGamn02W3USRPuQ9K5RtSUr8rEY6VqaD4rMebW6YFCeC1S4GqqGxp93PHJtMnHpW1FOZSPnw1czqpUEXFu/I6gGq9vrEsgAHDCs3E3jM79o28kbWOetRw6gkymGb5XHQ1z9h4jkXCS/TmrVyRcqZom5rJo6YyueMXl1JPKSTUcLonzPyasPGhYntS/Z451wqmuxKx4jYv8Aa8art4FVp9d2k7eR9KnXTIA/z8Z9adJa2UQwcGqRi7lI6mJ4ySTn0AqDzd2Tgn6itdbeyWHeCAfSs67niTIX8KtEtlWW8kRflABqODUbkcA8e9VJrvJIAxUInfPFXYVzXOqTLwW5pU1GaU4yK5rUJZ9vBOe2KzYNXu7SX5ySKSQjuJLOS6A561k3egzbzgtk+lUIvFVwANvFW08USSKNzZNWtBNEC6ZLGcPIQak/siSUHbJuNXI9QW5AJUE04yvFymAOuMVLZSiZBiv7F8EErQ891Mv8S+1bsF99oIWTZmkngkD/ACxq6k9qLl8rMNEl25JOacbkoMMlarRyx8+Vge4qJ3Ugh0UGjmJcLGVJdxbT1B9MVRe8BY8cV0MWn2lyf3jBBU0nhG1ni3wzhvUVHOhchyyyJMSCBUo06OUD5Qc+hroY/BeDkPioZ9EnsTuAyo9KpTTF7Myk8PpIMqSPrT10WWL3UVrWt4FOGQgj1FaKxpcrwOfanzC9mcfNC8RwFNQuZlBypzXbrpEbcsuagudIifPGKfMJ02cU188YwQc0x7lZMbeCeuRXRXXhrfkgk/hWXcaBLEeFJ96tNGTpsovtIyOtQPOUHXn1q79jnQgNEcVDd2rImWjZR6impIycGivDskfLjdmnyWsZyQCPTmqYuRC+Oo/lTpNTIycAfjWiZFmhxgYEjnFAR416ED1xUC3jSZ2nPtUsc0zHDhgPpRcVh/mMVxnNRCUBsGr8UCTLwfmqGSzRnIJGaaArhZS4MZBPpVhLuaEjzY9o9QKmg05lG9ScD0qZmUrtcg/WncVhIZ4bgc4PsaoXtogYlDtPv0pLi0kjffEflojcTDbIxVvWi9iTMcSRSZ6/ShzIy5GfrWu2nhVyZFOemKpNDMshCAOB1FO4rGZ5bseSacsGG5HNXzbtndtP4CkaEZ5yuemaLgVmtkZc7drUJNJbY5PFPcSRsB1WlKrMMY+anuUXINXLKo3lWFalvqskmFLB88VzHkeXLyCK0IWKgMpyRSsM1Z72a2kB2nae2MitG0uYbxASAjDrWdYamsjeXOgdfcVuC3tJITsATI6CgSL9rCk67EkGcdDUhtZLd8FdpHftWDHL9hlJRjj2NaEOtNKmyRsn1IrNm6aL3nqsnOFPfHSrK2RuAHjOT7Viu7Oc/eFXrDWfsAAKce9QzWMi/DcNZS7Zkrds72G4Uep4wKyW1KDU4gAo3eorPInsZd65K9ai1zpjJHVXVmAN8f3utQw3+1vLmYr2qCy1hriNdx+b0NWG01b9SxwD9ajlLv2Lce2QZV+KCEZwGPPrWTG82nTeXIC0Y4B9K2RaJeQBlb5uoINQ0WmXILmZMRl8p7mpjcyW7hhz7isYSug8t88dDWnp9wlxGYpCM9jWbiaKRvadqEd4mGwHFWkv5rN+AStctcW0tlIJYTuA64rc0jWY75RHIgDjjmsXE64TscRJE2MZwKiCmMEiQ5ps7OrfeyfektbOa4YFiefQVscDK940jAkOxFZ7O6j5nJrqP7Ed1yTx6VRuNF8oMzH8KtWIZzq3Em8nJxTZrpiPf3qe6tGVjt61VS3dj83WqTJtcpyyyKxOM/SoxeMjDchI9K3rbTfNGcAiraaXECNy0OQcpziTiZhuG0elT/YIbgdAa6FLW2zjygfwqW2sbYyHK7T2qXMpQOW/scOwVVOKsR6CnA2kV2EemIVJVc1Zt9JVwMjB9KTqFqmc3Y6UsJHy5HvWxa2VuT8wX6Vuro8Zi27cH1qvNoxj5RN1ZuXU2ULEY8JWt8A8SqDjtUD+H30+XJQsBV+wuHs5BuymOxrrLN7e/h+YDJFR7Rlqnc4+3tUlXHk5+oqG48KRXxP7rbn0rtX0YD5o+vakSJ4Ww6Z96PaF+yueb3vw5lMZMEhDds1mW3hvWNMcs6l0B7c17SbWOSLOOtUzZsjfdytTzpFewuecQXUqD94gXHX1q8ksdyuCiyCuxu9BtNRTDoFf1ArAufBE9nJ5luxKdcCjn7EOjYyZNLtW/wCWWM9iKlt9HiXlOAe1bcFjHIqxyna/TNXG8LXUAEiMssfXIp87YKkjEfSV2goB05zUP9kwyNhyFIrqLfTHcBSpBouPCckil0JzT9oHsjmTokY5UhlofQLWVAX+U1tDQrmDjBOKmi0l5OHqHUH7LyOSufDtttIDcVk3fhuJ1IVsj0NekP4ajlXrzVKbwoEztaiM+5Lo36Hj+p+ExJuAXGO4Fc1c+ECshw36V7zP4cwPmJ+tZl14OEgLKPyrpVVHPLDnin9hyWZBCscd62tMhaYBJEBGO9d1ceGHhVgU3e+Kwr/QbmEloVIrVVTmlQsZ13pJgh4QBTyCK5m8geNywBBFdatve7NroQPU1GumSXJKGLcT61cZoylSb2Oe065DjaW2N7GtP7Jb3EeN4L96fdeCrpVZ1BX6VTh0m6sjkhmHetPaGLptDpLFolA6rSxaTBOcEbWPetONWkRQEx65FQ3MbRE8Glz3IdO5my6KIXyrBh9aqXWmGcER/K/Y1bLuXIKtV6zthvBbIz3qkyeQ5hWudNbDqWPvVwTJfQAlQp+ldTPp0U0fzKGB71l/2alq7BQNrU7i5WY6xwjIcYqrPEiOWjwa15rDzCcLiqj2BjPIOKpSDlKRiFwuNuG7VGqNbEhh9K0Ht/LXcnOOuO1RLIsxKSdexpuQmiCO4MfzIBnvkVbttXaUFD8r9sU0WQQ5ByhqR9LVY/Mi5brgUWFYiuJ5OpJz65qax1aOJgJhn3qu7A8Oc1Vntw44P40ho7Wyura42+W/Xsa0JLMSR5ChgfSvOrVriB1COcg10em+KZ7NgkyZGetQzWKNJGexuBtUqM10kF2l3FiRB06isZtRt9SiDLjf6VFDdmFtrEqPakjRGhcsIHyh4qxZaxMjDDZHcGqgeK6jPzc1i3k09lJlDlfaho0TsehieLVLU7uHA6Vnw30mlSlWYhO1YGl+IAEBB+oNaf8Aasd6oVwDWTRupI2o9SiuvvEAnuKV0kjAkhOQOwrGiX7KdwBaM+nOK2LG9jlAQnAPQmoaNE0aml6ylwhiYgt0IqG7LW83mR5Vgc8VRutMe3nW4g4PU471q5F1ErfxY5FZtGykc/5sLOCQSc1sW17FGgJG0D1qrb21m5XJywq82mQTpgjj1zSZkivda/FECAfpWTc6sLrhWxmtX+wYc/KwA9DUMuhRK+/qB2FCHYzYrTzRlRk+tVZrRg7fIfwreWWG0GAvbHSozMsp4jxmqbLUbmZbboEA2nP0q2LmJhh/l/CtK1tzKMECrD+GxOuUX5qzvYtQKFtaxy4ZQDWpDpUM0Z3Jz2xTLbwldAZjl2t/dzVqDTdTtJBvQuorJyNOQE0dol+Un2oW1mQ9DW7YSuWUSQnH0ro7fT4LtQSmD9KzlI1jA5C2R2UCReKvQ2yuOP1rpJNCjUfKMCqq6Xsc4GKz9obqmYk+kRzjkc1WTSLqyffC2VHaush0vcc9DU62e04Zcio9oaKmYVpqfASUBW9TV8r56ZGOe9XpdEhuBkLz61UfSZrUnYxx6UnO5XsxiWbtwBirUdiygZXils3kjO1hn61tW7LIgBHNQ5lqDRlLpiSfw4NSDTWQ9MrWzHAuelTGJSMCjnG4I5a78Mw3akhQr1VtYJtKby3BaPpzXXmHa1NmtI7hCHUE1SqaB7NGRFZx3Sb4uvpUiWzRNgrxU6W7ae+VGVq9FcJcDBADVm5lezMuXTVmGQozVWXR2HIWumjtgRnH5U424x0FJVB+yOQ/s51PK019PPXFdVLbA9qqvaj0rT2geyOVl0zzMjiqU+mSRZCjiuvksx1AqI2QfgimqhLpHn93aOGwycVTl0lLkY2bT9K9BudEWQHjmqI0Uq+NvFWqrOeVK5wR0HYCNgOPaqNxpkUZJEe1vpXqP9iAjOOaq3XhtJM/LWqrX3Od0Ox5TLa3CHKjK+9SxadJdJho8j6V6CfDwjf7uVqeLR4oTkLzVqqYSwx5/FoaH92sYB9CKgvfCIALNGAfTIrvL7TQzblG0joRWbdWkzrg5at1VRk8Oecz6LBExTYA1Vzo+OeCK7O70NtxYqcHvWVd6ZJDkr92r9oYSoMx/sKpHkckdqzruyLZYLXQpbyEZ2nH0o/sqS6OFyp+laxlcwdI4q7cwjPl4b2rPlkMy4xXoz+EDKuWxu+lI3gFSuVI6ZqlIXsmeamOSLJVOD1HrVSaNd24pg12+oaQLJzGVLY9qyn0+ORiChFVz2M5UznI3I4AJHpVqORgvyrya0pdEKnKjC1IuksoGOT7VpzKxHszmJoXEhOO9Ri2kHUYFdRcaKzMp24zSTaXIi5ZdyEdRS5g9mc1tKMCBzVrCTp83DdqtS2ghlA2nbnnNT3dgsUKunIPORRcfK0VrRXhbIzj1FXpbjcnqar2uoJBG0bMBn1HIqaOaGQZDAmlcfKVY9Re3kBycZrVjuUv0AJ5NYuqQnYWQflVCzuLiMggnaDRcLWOgmt2tZMgce1a1lEk8Aw+GqjYXP2mMCTmrgiMYBj+ValmiTLlvdS225JTlfX1q2JgVDRnms5o2lj5+YYqa1mZF8t14HQ1LNEdNpGtlV8q4G5fWtUorHzIDnuK5qFQ8Xy8NinWmqy6eWDZK5rNm62EeRNh2cH3rPbVry0k+ViVPTvW5PbxhtzLkeoqS2gs5jhsfjWZrysybXxBcyEBuc+lblndecPnbr2NK2j2h5UgH2pDpCIAVZj7g1I1AtNaxPg8HPSrtvZocAKorLW12FdzMce9aULMANucUnI3jGxpW+hCVgUfFa1to0sPOd2Kx7W5ZMbXYGtGK/uUwVcn2rJstRNBbaRHG5cAd6txNyOBVeDUZJo8MmTU0ccj4wMVytnSoGlb2scoycVehgSL7tZCW9wvRjirEUdwpBLGs3I3jTNfqMECmNbhu2Koh7hRnJqRbuZMZBNZNnSoFgRmNvUVMI1kHTmqjaiuPmGD9KfFch2BHSsrlchcih2n2qdoFYcgUlud2M1cEPGRVXFy2M7+zUds4wasJYbRgVZCYNSg4HSlc0SRSFu8Z65FWIo93ankjPNOR9po5gcbiNbj0qGS3HargYNSECpcgUDOMO7hjkVBLZKOV4NaLoKiZKjmNlBDLKVxhX59zV114yKqouDVlM8UuZicSMpnrTWiB7VZKg0wpjpT5hcqKxtwR0qBrT5uBWgq57U7yfajmE4oz/su4YxUcllgdK1fLI7Ux4s9qamzPkMoQ7e1RSw7s8VqND7VC0ODVqZPszHkss54qlPaMD0rpfIBHSmSWqlelUpkumjmBbK4wwwagl09eq4zW5dWWM4FZ7RsjYIyK09ozF00Y9zZrsI2DNUv7DjlQ5UZPaula23rnFMFmVBJFUqtiXSTOdPhMSRgqgUYrLn0K4sZOEDJnrXZM0seQp49Kryu0nysK3jWOaWHRzMCk8Mn44p5t13YVwPatr7MgJLKce1VZLC3uJMjKn261sqt+pk6NjA1HQBMjN5YlB9uRXG6p4ceFy8an6Yr1VbGWEqFJdKZcaUk2WOM+hqlVvsc8qNzyexsmQYliOM+lasWiW9wAUG1/pXXS6Ipc4XAph0YwLuT5iO1bxq33MnQuYdvoUDoVuFXAHUdaxtX0mO3BWFg8Wa6i9t3fAPy1kXenyMSFBaq5yFQsc5Fo9reDYVGfWoNR8MSWsZZV3xgdK110uVLgHBTBq5f2txc2+FkD4GCO9OMxOkee3miw3a/LGUbuCKqx+F5EGUf866uXTJ4M7lNUpHkhcBkOPpVcxl7OximwltlxMhK+tUpLEqWKLlT6V10kJvYAF5rKbTri2lyEO3NUpXFyEOk2yiNmYHcO1bVtFFcqQv4g1UFvJGN0Y5PUClh8yPO1cP3qrhYvwRxW0hDnj0q6y21xgxYQ96p29kLtCzOcjqtWLayjHAb5h+tS2UokqoY+CPl7NRPaCZflJ5rSs2jQbJx5kRHTuKSaCDDGBjjsGqGzVIuCAXER2rmkj0wA8jFasFg0bjDFR6YrRMQOMqD71zc1jtULmLBpMPUsc/WrI05EX/WED3rTSwR+QOalXR1cck/nWfOaqFjKXSFlAw+6r1tpPlAfLkVoW2lmE8AmtS3s2KDK5qXM1UCla6ZFIB8oBq3/YmOVwatRwFGGBitCI7VAPWsXM2jAx47OWBuUyoq3BMqnBFaQ+bg9KhktFfnFYOVzojAmt5EkXgVY2AjIFVYINmMVcTpUXN1Gw3YPSnBFxyKcRmjbUts1SI5LWOT+HmliswpGFqVFOfarMajj1rK42hqAx44qZLzacGgpmoZrZsEii5Fi75wYZzQJe1Z0RkVgG6VdQErkU7lKJJnNOXFQhiDzTlODUNlcpP0FNJzSA5pai5XKgwSaCmaUECnL1oCw0JzUgTFKDinBhSuIAuaClSKQaCcdKLisRqmKnVRgVGOTUgNK4WHbAajaPmpAaGNCZDRXMVRtBk9KtYFG3NVcRVMPFRmPsRV5o81E0R9KaYmihNahxwM1nz6buPSt0x+1RvEKrmIcTnvsjR9uKPI9RmtmSEHtULQgdqfMRYxpbQE8CqktqPSt54R6VTmgxmq5gtcxJIGxgCqjWpBJxit0w57VFJbj0q1JkuCZkxyNGOajeQMTjitJ7YHtVSW0weBWynYxdIpFTnJpAoLdOKs/Zzn1p622OcVoqpm6ZQmsY5+oH1rPutOEXKc1uPEQOKqyxEmtVVE6RjrbK6neg/Kqkmnr8xRcfhW4VA7VG0QfIrRVDJ0zlbqAP8AKyiq0mlLNEQUBx7V0s2njOSuagZBCTgcVftTJ0zjZ7GSxO5Isr7CrEUKX9uwIA4710r7H+RlGDUcekR78ovXtVKqZeyOEmtZbSbIXctTGEYD7cE+1dreaENhLKCPbtWS2mLG2M7k9xWyqXIdGxhW+EkBxgdxVpII2lyvDGtN9IV1yoqo+nTwMHA4HajmJdMhubSR8mPhh+tV4bhlfbJ8jdDxwa3Ip45o+mJAOlULi2WUk7eQaXMCgzt0jHUA04uUH3CR9Kis5pIyN4z+FbEM0UoG5RzXNI71EzYL6MnbtKmtK2ljcjnmpX0+2n+6AGpF0Qqdyt+Vc7ZskX4THtHINXoGjKj5gDWSunyKOCfzoNvOhzk8VLNkjb8lX5BBpRDWRDezQHDAmtCLUhIACME1FjZRRPtwakQZFNUiQZFPAIqeWxqkOAp6jFIg5qZVFQzQZmlBpWX0pApzUNlEsYzVhFqCKrSYFZibFxTwOOaMiguKkREyA9qcvHtQXGaARU3ZYpH40mKM4pC4AplDwSKdvqqZfek800rDLW+no3vVQS4p6zgUh2LmcikquJwe9O873pMksIxFShwRVVZBUysCKETckBpwOahLU5TnvSYrk27FLkEUwnimluOtCC5LkU5etQCQU4Sgd6dxMsDGKaRmoxMPWnhwaZAxlqJxVhiMVCx60CIHFQsuasNiopCKCSBkGKpzRbjV1yPWoXAp3CxS8rFRSRZq3Jj1qFuapMCk8RHaoWi56VfYVDIBVpiaKLR47U3YKtMoxUZUGquS0VHjzUL2/tV5lFMZeK0TJsZclt14qFoSD0rTkUVXkGM1akLluZdxEWGORVKS2OPX61sSx7qrvAcVXNclxMdoSvUZ96QOY6vyW+7NV3tDk1opGbiQSXLSAKSQR3FVni3cnkVbNrg01oyOMVSmQ4FJ1K9OlPjUSLhh19amaPHUUw8Hir5zNwIDYRK2VGDTX00Ft4qdmJ570qkkU+a5HIdd9iRm+6KU6cM5AxT47gADd1q3DKr9xWbkdSiUBayI3FWopWiIBBI96vrEHFKLdfSk2iuUiW7XjIqeNllHA4pptkPUCrEUIReKybNYoiNqjHkU1rRF6CrWMUDk4pXNUMt49uMGrSpmmIADUu4DpUtlibcGpF4poOTTx0rJsodgGjYKTNBbFTcCRQFp4kx3qAtUbSY71DYFvzMd6QyZqr5vvTfPx1NFgLe6nF8Cqn2kY60xrnHelYdy20xFMM2TVJ7sDvUTXfPWnYq5fMtNM4z1rOa996iN2CetUkHMjVM47GmNPjvWWbv3qKS+Kg80OI+c1je44zSreknrXPm/BPJqeC8yevFLkZPMdDFfdM1aS8BHWueLlhlWyasQTHAycGjkZDkjd+0U5bg1lpdAdTT/ALaq96nkYXRqC5J70GY+tUY7lWGc0jXQHeqUBcyLj3GO9Rfbcd6z7m7whwazkvGZzzQ6YudHRLeE96mS9x3rIgdmXJpWmKmp5WHMja+15HWo2ufestLn3pxnzSsxXTNAT5PJpGfPQ1nic+tPF1gdaFERO7Hmq8rHtTWuwe9RmcE1aiApDE0w7hUnm7ulIQWFOwEDyHBqu8nNW2hz1qGS34qkhFVpPeonuAKleIg1VkizJTsIUz56VG1zjg1IIwKhniBBqUwsMMwNRs+TUYibdxTipxVAmNJFNYZ7U4qacozVoGVJE9qhZM1fdKhZBTM7FEx1DKnNaDoMdKgeMGmmJoznjqFwR2q/ImDxVeRQc1oQ0VOM04YxSulMIwauLJsdi9nuHynFNis5omyCSKvxIRirCHA5qXI35RsDNtGRU4bioy6j2o3+lZORaRKKkDACqx3HoaTD+tTcpItFs0L1qspYd6nVuKLlkoODTleod3vSFs0mMtK2af5mKprLinGWs2guWvMBpDJVLzcc5oNyD1NKwFppsd6habJ61Xa4BHWq73IB61aiTcv+dx1qOScDvVH7VnjNRyTMOTVcpPMW2usHg003Oe/NZslzt5JAqAXoLfeoULkyqWNJ5jnrUMlztHLVnz34AOGrOuNRIB+aqVJvYxddGxJfAfxVGt8C2N2a5m41FyTg0+3v0hUvI+MVqqMjN4hI6cXYJ60x5d3Fck/imJHOORVWXx0sRO1Sfeq9lK+xP1qKOruN4yRmsubVZrVjknArn5/H4cEdKxNQ8Y7g3zA5reFFvcwnjEtmejaX4qDyhGbitmy11Li4CbupxXgh8YSQy5Xj6Vat/G9xayrMCcg5ro+rq2py/XD6Glu0VmG8ZFQG6M7AIwP414S3xVmaZixIJPc1oWnxUC4PVvY1P1VXG8ae9WhfYAwNWkVJDjcM+leMWnxauBHwxHtTm+K1wsyuxEYP8bdDXV9UgkYvHO56zqCFRhefpTtM07dhn7+teYn4n+ZD5xYy5zgDpT9P+KsqoDIvlr2FYyw8eg1jX1PYJIlt4+3Ssu5nGTXnU/xZL53FSO1VH+J0ZUkmud4XsbRxq6npUN0FcbulaKXFsygZwa8ii+JcUoPPIq1ZfEi3lfa7Drio+qs2WLi+p6bLIgPB4qvLMAODXJR+OrV1GCDTX8Vo8gIXKn0NQ8NI3WJidR52TTxLiuV/4SyJGA9smiLxpBKSDjisZUJI1jXi+p18c/vUhvFHeuSj8VW8rYVqlOrxueHrNU31LVVM6lbtT3pWYMOtc7b6khYDeK047sFchs1fs7D57lmSPNV2g5zTXvdvXpSDUEPU1nJFRYMmM1XlGKnNyjd6idkbvWVjS5HAAXwakubcKuRTY9quDVm7dBCMVqiGzO8sYphwtK7jtUDOaLE3FlkAFR5yKYwLt7VIBhcCgpEb9Krt1qy44qBjzTQMhdc1WkWrbc1BIK1Rkyoy9aidRVhxioHNUiTvgKeFzTcipF7Vg2dVg2Zp2zingcUhNZ3HYZjB9qRjSO2KjaSgpDgeaeHAqoZcGjzsd6pFFppeKaJaqtPnvTDPjvTsS2XvNHrSNOAOtZrXeO9QSX+O9JoVzSkugO9V3u8d6y5dQHrVWTUx60Ri2RKaRqveE96j+2A9WrDn1eNASWArIuvEaIxVTk11RpnNKskdl9vVDncKbNqaEEbhXCv4gfr2+tZ9x4ilJYKa1jRuc0sQkdlfawqA/NnHpWNL4lER4H61yc+rTybhnGe9UpbiZjkn6VtGjZ6nBPEvodddeKSwO1sVmy+JGORuzXOyS+UhLNis+4vNnO7NdkIJdDklXkdPJ4gYnl+ap3mtkoeSfxrnG1BEXe5qB9YiOSzAJXRyK2xzyrN9TZTWsn5s0p1eIg5IrkL7XIwpEbc9qyn1lgc7uKapLcy9s1odxcalbvkBsGsPUb9AThzXPya/HGCeprFvvEQkkBHbtVxglsZTqN7nXpfIilncY96jl1xGThgQK4K71aeYHaSF9qpfbZu7HH1rT2dzB1Wd/wD2isrdR9at2moRQOC7A15u2qleA5z9agfVJuvmGn7ISq2PZf7ch2ErMFwOAKpf2+Lg+WZNwB6k15THqk5x+8JrRtNTYtjJ96bg0NVE2eyaVrNrHEVJ46cnipvEPiSK3tlMKrtA7GvL11d4YQ2S3tVK+1eS4OQ2B6VHsyva6Hc/8JFvUuj4z2zUsGqS3MZO4mvPLa5bP3sE+9b+m3g2kFiD9abgkNTbO50q/hXmVyPUVrRwwP8AvYpOvPWvMZZ5onUo2Tnhh6V0Gl64XiEMmVcd6hxLjUaO6s9SjRwjNgj3rqNMaO7TCSgkdia8iub/AA25JPmrY0rxI0Kld21yMA1k4O2h0Rq9z1CK082Yx55YVn3Wnvb3J25IPpXN6V4tnt3AeTcc9TXWad4ggupAJCpY1zTUkdEKifUakEsceckU9BdbuGbFXry8hkfy0wDjIpkE7KVBrC2mqOqE7dShcXN/afMpNTWHjS8tnCyA4961N6SDa2DT1020nUhlAPriocV1OpVG9madn4rjvUAchTVv7bA6Fg4/OuVvPD2xd8De+BWDcte2rFcsK55077HXGo1uehrqCg8PQ2pYP3q8wbW7q2bJJxTv+EvcDBz+dYum0be0PT4tXBYZarsl+JFA3V5nY+IlmYEtg1u2+rh8fNWbi0UpXOtDhu9O2AisCPVhwN1XItSBA5qTQ0AmDmn1WS7Ujk0/7Qrd6QxZMYNVH6mp3kB71XkPNWkJjTUbdKcxqJ2qyGRTECqj8mrEnJqBx1pok70E5qWM1EMU9WArJo6yYvgVC8tDPkVBI3NTYBzS5qJnqN5OtQSSkUrFkryYPWmGXnrVZ5sd6ryXQGapIlsuPPVeS4PrxVVroY5NU5r9VJ54quV3MXOxelugo61nz3qjJLYrNvNbijzlxXO6l4lU5VTmto0mzGVRI3rzW0iyN1YN94iY5CmsKa/e4YnJwajI3Lkmu6nRXU86pVLU+qzTk/McVXSdw+WbNQOQOlQvcBW5NdcaSPPnVbNCfUD0zxVMagA5B5rPu9TRTgHJqm12C2QeTV8iRg6hp3WrGMEjk+1Vm1rYoLHnr1rLu75ACv6msW7vizEKapRRzyqM2L3XGlY5bAqCLUBMnJ4FYyK82SelWIlKpwMCtOUwc9RNT1Fui9BWHdXs0vAYir+oMFySaw5JmLnFbIzchjXUivyxJFMlu3kQ4JBpzQgct1NNZQBxVEXKEsrsOc5pIYvMPzVcMiYwyjPrULcHK9KpENjiixKeazJ5RuIBxUs0jyEgVALYyvjvVoxbIlUP160pQZxnJq0LAheOtTW+kMxDkGrSI5irFB8o4xWtZwJGdxXdUkOmKx+YnjtUmBC+F5HSk7spSJJXVl2jgCq8lizkeWeMVPIF2ArU1tIBGexArOzNE0Unga2TIPPvRa3bxvu3dOtOmcyOQelMii3sQB1qX5lKVjrPDutaXIj/AGwESAfKO1btnoketRtNp06mXG5o84rio9BUxKzcEjOVNXdFstRs5TcWu7Yp/vY4qLX1RqpX3R1U/hu9tcC4jKNjIqCO0lhuVDAuD0IrUXxq9w9vBcwK8i4XfXfeG/Ddtr0flvCUZvmD1XL3FzpO0Tz9dOkjmzHIW4ztPUVaF48DK4bbIOCM16RqHwyudMJmX5x0A7muP1nwtIsL3e0h0O0rWUkr2N4vqhNP16R5YzIST611dpqiybfm5rz+w2s2GBV1NbFqZoEM/OxW+b2HrXLOKOuEj0G2IuUyOtTKZIHHXFcxpOvC3ZVc5yetdVa3cd+mAPmrjmrbHdBmha3akYbrTp7CK8GdoNVfJKfNjirVpcAEAnFY3udibMy88JR3AJ2YrlNX8IGBmKg49hXrdlLG6gNgilu9MguR0FXtuPmZ4G9tJaSgDINadreSRbd2RXoeteC47lS8eNw9q4q90uWwlKkEY9RUOFzWMyW31PLAb61ob84BzXJy27ht6Dj2qSDU/IIV2I9jWTo31RuqjR2sV+SBzViO+I71y1pqyOR8wrVgukkxhqwdNmync3Y7zd1NSG4B71ifadpxmpVuCe9CVi7o0jcAd6ie4HrVMy8ZzUbycdaZLLL3A9arvcj1qpLcYJ5qu9z71olczueqb6QyYqItims+K52ddyYycVE8oqJ5MCq0s+M81I0TySiq0kwqtLc4zzVSa7255ppDbLU03BxWdcXO0nmq93qiRoSzYrl9X8TJGrBHya6IU2zlqVbGvf6/HbKQW5rmL/xRv3BDya566vJryUnJwaSO3JxmuyNK2551SsWJb2a5bJY4NNRMnJ5p2wItRGbH0rpUUjidVljgdKrzXHljJbioZbsKDzWPfahuJAOcVolYxnO5oXmprCh55rKOqec2N3JrMuLpmzvNV4ZQHLdT2raJySlqaZfbuZjliaXzBjOapZeQgnvVxIGkQcVroYNmddlpHODxVdbdnIwD9a249Kklb7vWtux8ObYgzrgZyeKaSM73ObsbNiPmGFFOmQJkba6eXTcAhRgVjX0PlFuMgcZpiZyWpxtOxAyBWelusRJbtWve3AMpXtWZL87lQKpGTKMrCWTAPFRTKydOa1ItOO7cRgVO9qhQgLzVozbZhpbGXBxk1o2uh+fAWkbb6DHWr1hppLjoMmumsbW2tVPnneT1AHAqkZSZw0nh8quRzTbXR1EmWGD6V1GovGZm8hSE7A1nBT54H8q1sYNlG4sUiHHSm26KDitK/tysAbsaysFCOwppEtmzZ2EUgOcbiKjk0gFydvHrVC1vWt3yxLc8CtaDVRKpGMGr3EmVH0wE7QKkTQ5AhdUJHetOzAuXABFdZYWkIsnjH3mGCTSNFJnmV3pEjMCo+pqex0K5llRAhO4YyBXVnT0SRg4wM8V6T8MdPsp7hHuURo145HNYtIuMrnlV1o91Y2sSujIAPTmjRtUksZyCoZBwQ44NfWV74T0fWIDcG0QbBjG2vEvGfg23ivJfsMGDnoO9Zq2xsr25kce6RPN5wgSL+4Ac817b8Nb+1jsV83a84A2mvK7HwfM1o8l1G8ZxhFxjBrqvBumXOnXMajJHXmq6Cvqe82942oxossC/JyyleopupfC+38S2rm2zFI+WCn1rf8FWMVzEsj8y7Acdq9T8JaDbSkyOVS4ZhhDxxWfKmzRSaPjfVfhnJo15OlzEYsdGI71z1/AkMrQbtrkYIHRq+2Pih8N4tUXzYcAgdPWvnDxV8MbjzmlWAh0JBIFc01Z2PQpe8rnkQgEYUc7gea2tOvZIYUdXO4HkCrt14VnBD7CpHBBFZ0WkXFnctuOENc0o3O2F7nVWmvrJEAy8jgirDXaHBXg1y9sGN6UjJyR0IrSgdlmEchxk8GuSUXFno09TorK5k3DB4rctrojAdhXGpdvBJgN0rSivPOAYMAw6g1nc6+RNHYeZEV5IIrL1TQbbVI2Ixux+NQ2upKVCuRn1q5G4k5VsGqTMnA4LUPD0mnu3dPese70RbwExnDV6jd232qMq4DH1rmb3RDaOZI849K0uidTgBpU0DFckEVIk9zZuN6nHrXUzRRynnCuKsQ2dtdQNDMqnPQ0nZlKTMO31JLlB82TVuK58s/eyKqax4PksGNxZOzL1K1mxagxIRxtYcGo5UbqZ0f2tT/FTWuO2axjOQM5oF6QOazaK5i/NJ1qrJL15qM3O8daiZ81cUJs9jLVFJIBSNLgVVml4PNeadg6SbAPNU5puvNQ3F1tzzWbPqIGeaEr7DbsWrm4CAnPNYOpawsCsS4FU9X1xYY2O6vO9Z8RPdOyKT+FdtOlfc5KlXsbOs+IjOzKjlvpWXawyXb7nzg+tVtMtGnIdue/Nb0MJReBgV1r3Tz5zchkVnt7VKYdg5pzTiNeTVG61EYIzWibZyvzJJnXpmsu7uVjBwabPej1rOmkEuTnitYxOWc7Ed1f5BGaypZnkJAbAq7JAG59afHp25frW6SRzuTZjLbPKSWfIBq5BZ5bqK1INIYjAGa1rPRdoGVp81tiVG5mWektPg9vStmHSSiDK4AFbWmaSWI+XAraj0InDN0HYUcwrMxtM01flYrnNbZsC8WAOParMNiwPyrgCtCG3kj2qqksaOcnksc+3h95BnbxXJeJNKe1VgFPNe3Q6YsdsGdcMRnFcX4t0wXJOF+UenY1ojOb6Hz7qUTxzMMc5p1pYs+G2555rrNU8PtJd8JjJ4re8PeGo7dSbhMgjg4rV6mCOBkj+cIBjNS/2XLtyF4PSu1v/AAtG0u9RheuRVmy0kXLrCoyAMZxTRLOM0bSru7ukhht2nfP3VGTXeN4Euo1QSWM/zg5RkORWj4UgHg/xNDftEk0atkh/6V9QfD39rbwvp89paa34Ytb6KNyDKUBYqex4rRPsYyWp8Xa34PbTVWSXKbuiY6fWsGfSBABngHnJ719zfHH4t+A/iLpHk6N4MttPkDHE5wu73r5Q8V6DOx8xYfKi/hHtW25zM891ZY/sYG7a47Vzzxl3AUjFdBq+mkOd5wPesO8MMBA3/NjimkQ2VJ0eFOB8w5JNWdNga5UsSQR6Vm3N6VYq/IPfPWp9L1RbaYB2/dd8CrsQmdRpsM8b5CnAHWu38PWUt5gHPrWVpusaZLBFFDGzOByW5zXp3wy0yO/uNrJgsflFQ97F2OR1Tw7NI4KJgE4rufBXhZ4lVXV1XAPyDkmt3V9JXUdRSytYR5qNk4HSvpb4QfCawuNCTUL8MjoQoU9C3rWUl0Kjfc8R1zVzoWlx2S20yySDJYr2rz/WLO6e4juIUIfrtNfa/iT4a6TLazXsyKxVSqHrtI7V8y67HPPrbR20K+XkrkjAAHesbWZ1wd0eaalqN5NLF9oQBU6gd63fD1yk0qkFVfIwPatDUdIi5LkM2ewqbTPDb3U8It1254ZvaqtYp2Z654ASJVEUcnmOpHI7+ten2Nr5N6LxSflGABXBeBdETTVQqp39WPrXruhWMdwq5PyntXJLc66aW7HwbtSibeD071xur6EWuZQIt2eTgfga9LubWOwhIT06isBLsw36uBuQEgkj1rH4TuT5tjxvxL8Nv7Ttna3Xy2HOQK8u8S+CrrRmDyR+YijJ4/OvsSaO0lt5NqqhbnArgPFmjWlzOYpFG11IGe9ZttPU6IWZ8i3duqSF40KknA9qqXqvsXIKyr39a9d1z4eiFHIAYclStefarpcttvV1yV6Eis5NWO2DsznHuJUwXPNXbPUTt68+hqGS0eVN3oOaznYwvwcYrncOqO6EjpVvdxBztNalnesMfNXIwX3Ayc1ft78KRzWVmbcqZ2KX5GMnNWPtCTIQcVzEGoAjk1cjvARkNVJmMoEesaOJEMkIw3qK52K6ktpSr5BBrrVvm8o55Fc9qNqJ3ZhgGtbmXKbGm6kk0YVsHPrWZ4g8OpOpmhQK3Xis2KVrZsZIxXR6dq8c8HlyYzUthZnAM0lsxSQHA9aaXB5HT0rq9d02KUFkAz7Vyk0XkuQe1QzaLuhhl2n0pwn96rO3NNDUIpo9meXHeqVxcYzzVe4vgmRmse91TGea4ErnW3Yl1HUFjBya5TVNcxkKaNUvWlLYJrmb1mJOetdFOkck6jIdX1B7nKhiapWOkmeQMwJq3bWvnyjIzXRWtqkCDC13pKKOGTuQ2WniFQMcVLKBGMDrUsku0elUri5Ayc1L1MWVLpjk5rGu35NXLu9GWxyaz23S5J4FbQRzTZnzTEMeaqSTuDxV64hGSQKigs2uH2gfjXStDjabK0Jklk5yfaun0nTmlALj6CnaToGGDMPlrstL0xBt+XpTbKjC25RsNGDn7uBW1a6NGSOO+K2LO2jVcKmatW2lSE78EDNc7ka2HabpCIuFQGtWXR1iti7DBxSW37jPGDjirUqXF3H1IUDoKfMSo3Zy5jkWbZGpK9d1dNptoFjDsvz4qtYWTRudy8Z6Gt2BVRcBenelF3Y3TsV5IjIpydoArh9ZJ2zs5PyngV6G8AmB525Fch4nsAsMqIM92b1reLucdSCWrPIL/V3W8IKAjPpWhDrZe12MAtUtXgWKUkqM+tZcbhvlzXUm7HKdpYyRzRLuOVxUrXlpp4ZolIk9cVzml3RQhMk1fvSsqhVPbmhMko+IfFTywYRQCOhxiuD/AOEp1AXXyybVB4wK3dUQZdDWF9kRpwvAz3rrpq5y1HY9E8D+KGa4ibUszR5GAxwK2fEt7Nc2986jEBYmP6V5xPdNp1vCVGV9R2rqU8SQSaKqM2/jJJPtXRaxx33OUu72OWzdJ8buQM1514gtHt3EivuXsoroPEGpJLKfLIABPQ1yF9PLM5JYkZ6Gi2onJtEUchncB+T6VraZZQXEskch2/LlfrWdaBRyRyatx3IgkJAqrEbnYeE7TN2FjbkcAV7L4Z8THwxqMJkQlQAa+fND8SPpN/HOMjac/WvS7L4qQave2326JBCGAbCDOPrWUkbxZ7/4W8TafqXiSWVs2xJyXIzwfavsf4YSweLtCitNPkINuo3Njgn3r4Kt9b0ea3lk06VN8yjDZ6V9MfslfFJNJ1cWV06iCVdrE9c+tYysxps9g8eQnTDLp092kY2DcyHJOe31r5z8V6ULeSZ4JMDeenXFfSfiq/8ADlxealPADeXs8hzM7ZWMdPlFeKeKrS3uUeCMYkc5z36Vjojpi72R5QtpHPMC5yo5x611Phy12zq4XCntWf8A2WLK52t8wNbVlIIGjA4PpUuWhskep+DokmlCso+XFeoadp0cYDIu01538PbNpFR26vyK9r0rSSbdQcEDnNcUnudUWkc3qKsY2FYZthbqwcZV+/pXd6ppgDYCjBGM4rnLqw+9GRkjpXO5WPQpSTVjhtTuZI0YISCOKxrxG1BIGkJJXjNdZqWlFZSHHBrB1Wye2QlD8vWsnVvoejTgnqczrOjoR+7bccfdNcT4g8JrNbM0ce4nrnqK7yaznub2N+QOKlvbQICSBg9ahS7mjWp88SaA9hNIsqYRicZrn9Y0JXjaSIfUV7j4m0eGeNgRx1+leeXemtBJJC4xu5U9jSnorxOiDvueTuslsxDcU+K8KsOa2tb0iRZHG0j0xXMTQSQScg1MWpbHZFnRQagJUwcZqzFcOp4bIrlIrsow5wa0YdRGB83NW4lNI6qC7Yx4qGR2IJOPwrJg1XYOtWY78P3qb2MGrFPUBsyVYj6VWtL5o5B81Xr2ITodh5rnbnfbyZ54NPcnc7WCQXcHXJrD1ewYMWUUzSdX24BOK3yVu4T0JNRbUnZnDupBIPWmdK0tTsjDK3FUhCWo6mp199ck55rIlLux7irU7liarmRVrkhEucijcQfKxNYF2m5zgV0V3KHUgVRS0BOSOa7oM4plbTrUrgkVqBRikijCAUsjcYFabnO2VrkgA4rGvJSFOBWxKpYHNZt1bkk4GRVxRjJmE4YsSRxTo4WlPoK0v7PdhwtWLfS2AyVNb3SRy8vMZLWPOMZq1Z2DRMPk61qpbqjcjmtexs0mdeBgUlK5soWE0+xLxIGGK6CysiuMCpLWwDKNo4rbsLQR43Cr5k0HKP0yz8sjcoOa21gVowMYzTLZIwcgdBUqyMz4xgCsGylTuOi05XkBA4FWzZhE+Uck81JaKxFWCkhIAHHepuVyJGc1lszgVF8ysc1stEWUtjAHWqLW5kk4FEQcbjYwQue5rF12DMbHGTjkV08Nk2MYrO1OzIypGc1vB6nHWijwjxTZMjMxXANcnCpSXJGRXq/jzTlRQAMA5zXm8kISbgYArujseVJWZasrUuV2cE+tbNtol15gZ1ync1kQTFRgNjHetyDxHJ9g+zZGMYJxzQtyWcbr8ZjuXdV+ViQp9q58xEzI3FdZ4jv1eL7o4HHy1xlzqQYcDDV0xlYwnC6NTVdTiisxF5ahu+a5OfWZtrJGNsY44qK+uprpzkk4qmiMwZc810qaaOKUGipcyu7kk8mqkqnq1aUsahgG4NZ92VViB0oUjOw1GAwakRQ5qosmWwDV61QNIu77vtTbCxPFEsw2YwatCwNvGM5I7kU61WNZB3Oa6uz0wakqwonz5Gc+lYSkWkXPAVwtj80pZwTgD0r2Twh4yOn30ciMYRnGVrzbwV4TN1rIsTKsUhOF3HGRXdN4ButPupImukCpz1rnctDqjG577pHxFeW12qeG9+tE3ihJb7zmfcdteLw6nJpKIvmb9o5wast4zQRbgp3+ua5ubU7o0rI7vVvERa7BA6tmtfw5NJqWooZPuDk15hpOujUrnMiE7fQ16x4Et1vGRo85JGdwxVCcWj6B8EKFjiOMDjFeoW+ovHbqqt1rgPCdky28YCnAA613SWmyNSB26Vxz0NYosS3LPsZjuGcGs6+VXbeOCDg1LLG28dqc1rmMlj3rjlI7YRtqc/rFl9pgLKPmHNctfWjTWL7hllr0QQIVIPT3rB1K2gUOgwM9q55HrUJdDz6xiLxNuH3TVXUotwIHU1vzW6WcrqOjdKzLpEjVieTjIzU81juUOZnF6lZlgwK8VxetaR5qEqOR0PpXpWoSI6nI61zl3aCVWAH41tGaZt7Ox5Jqenvht65HrXK6lp8chZNnPUGvYtU0gCNiRurgdf0lkDTRrwOpFWqabvEcdDyu7s3imYY6GqmWjfByK6PVY3iySmffFc1dSkMTjFb8r6mq1LccxGOaspcMvIPFYYu/fFWEu/lHNZOJEom5DqBPBOKhvCs4OetZZnPUGkNy3rmptYxsOUmFxg9K6HS9VK4BNcz52481ctpNrA05Ba51d3Et5GWAyTWO1t5THIrT0u6DAKeat3ViJkLKKwuLYpzRjmqNwpXIArRkGWNRSID1FZxCRlLESeRUvlccCrDJjoKFAroRzSIEgLHFS/Y8c4qeOMk5FWViJX0963WhzNGRJab3xipE0pduTV94QjZ70IWLfLT5iVTuVP7LCKDtqcWsYQggZq1h5DzUhttydOfWhu5tGlY5+4tVVyas6ehEgA6Vbmsc5GOaLK2aKUAg1SdtDo9lZHS6XHkDIxWzBabiPSsvS2AIzXQQEMFxTv0MPZk1va4Iq2tuobOOtPgQAVPEmTz0rNj5bDVXYBt61dgyVwRzSxW6sBnrVmKAL2p3M2hgtvMXHrSx6dz0q/DCMA1MVA6VSMpOxUhswnJFVdQs1ILACtUZIqCeEupBFaRujmnqeUeN9O8yFyF5Arx6+s2EjkDFfSGu6SJ45FK5yK8d8SaAbaWQqpA9K7IM8mpGzOKSNol9c0yYNFktwDViYnaVAwQar6jdM0aAoBgY+taPQhI5/WLjB28kGucutoY9jWrqj4bgYP0rBn3bjU89i+S4yYqIyRjNY81wYiWHJrSlXcMVVe2DDpk1caljOVJMzHnklG496rTnK8nJrWbT94PBBqnLpxU4FbqqjklQMreUar1lcEEHrUjaZlfu0+302RW4QketX7RMz9iy7YXRFwCU6Gu00yXUHuI54FKHAxgVjaF4amuWQkYB5xXoeiw/YHCOuABjFYyqJGkaJlXMN/DJDOJWWROQQcGrsXiPVzId91I5PXPetqeOG4OGAX0qktoFfhRnpXFOV2elTgktSa31a6kx5h4PrV6MyXQA6jPQUltpn2jaNuB6112gaKhkQFVwOw5NTGLZo2kM8M+Ebq9vkCI+D6E19P8Awp8EXNkwZlO3HRua534feFhK8bLFzgc4r6I8MaQLK3QFea2tZHK5XZs6DatbKoaukEo2cms6CMKoIFPZ2A5riqHTTQ+ebLdaBOW4zwap3DkjA6iq63DIDk81wSPUhFNFu8n2RnBwa5a7cyzF2PHcVuGTzlYOcGsm7gQZ5ArmkzvpRsZN9CJ42ZTyK5TWlmVTzjAxXbOieWQK5XxDFIIyduV9qzl5Ho0mr2Zw094VZlcn8aiW5R0Izk0atAxfgY96xJTNazjKttPQitKZ1SSSLs5DpJv49q5LU7AzB1VMg84ruNM01dRlQTSiMN1PWte98M2cbRxi4jAY4Lg8Zr0oJpaHI2mzwG+01Io33RZOfu4rzXX7B0mfKbRmvsHxR8ErqVVntwGjY7uB/D614B8Q9AGlalcWzLkocZrWN2rSQ6c4t+6zxOTfDNg9KlSU7h6Vr3+noXIGDmq66f5WOM0WOlq5EshIpck1OYgvTiomYBuKlowcROlWIJcEVVeYLU1tIrsBWTVzN6G5p9ztYcmuqsZxIgFchbw52kVvaczIQCawlEh6jwhJprwmrscYxSNEXPAqUTIoeRu7VJHpu4g1fisz1Ip7qY+grZWOdlZbRYhjFBTA6VYwWoMfrVXBRKUsW4YFNhh2t0q+sIJ6VMtsD2qWzWMUQRQA896nS3BGDThAV6Dipo42qEzZJFVrUNIOOlTLZLtBA59atRxjPIqxFCK1TNkrlaCHYRWtbykBahS39qmjjKEcVVxOmmbVrIrKOa04kXbkda5+B9uM8VpW94NyjPFZtmLpM1o+DVpWU49aoxt5hGDn6VJ8ysOeKuJhKma8WCmKmjTPWs+KYgD0q/bS78YrVHJOFkWktlIpJbcDtU0JwRU/lh+cVvFHmTdmc/eaeJlbivPPFvh4tFJtXJr2Frcc8Vi6rpKzq3y10xOKbPli/wBMkt7mRWTC+9Yd9Ei9TmvaPHPhgKrsiYPtXjWsW5gZlIIINavYyWpy2p2okkyBxWPc2JycCuknKFaozIMdK53ubIwP7NLDG3mopLExEAjH1roo0A5xVS9gLtwKVy7GYsCKp4BqtLZo/bk1rC1+XGKrzWrKMqOlTzE2M0wLCcFc1v6YlnJZEsAJF7Csn7LJKxLZ+laOnafITwMVXMyXFHXeH/JSEHABx3q1NIDcsy9Cay7G0dEGWx7VtW1gzICAT71LuykrCwr5vJGcd6u2lk0r8LnJq3ZafhRurXsRHAw3YHPSpL8i3pOjNIFCoCfTFek+DfC07XMZaMKP92oPBFssqq6KrsegxXuvg7TYneISRID1yBTjMzmjofBWhtaQR5UD8K9FsojtU1maZbxgAKoFb1sqoAMVbkZqJagjxSXCFQcCno2MelJLKp71yS1OuBmZZ5CDTnsiwzSvlZsg8VMZgMAg5rklE9CMrGNexvGpxwaxpVmkfDGugv5CzFQB0zmsK7byXJLZNc7iejTasM2iNSC3NZOruvkkdSadd6iiEhpo1b+6WGazp4Ly/X9xG0o9VBNRyNnRCSTuc/LYx3E2HwBXWaZoWi/2NJFcbPMdD80nQHtg1hatol1p9p59wDET/D3rDS/a5Uwxy5bGCp6/lXRSXIy6qVWNmzT0FZrC+lmitTPDC23zFHAq/rvi5Ly9tZJ7WAiLqVAUsffFYeieIbLQLlbXVA32cuWZDIVDH1rnviV8TY7izfT9IsLeG23YEkaYdsc5ya7U1ykwp2l3PRZv2hLPS9JuIjp4urkjYgLjA+tfMnxZ1lNZ14uI/LldA0gxgKT2HtWbe69OLhWIw4OcEZFS6i669bNeOYY5U4IQYJ/CtFUbVmbqjGnK8Ueez6UxuxwSM9asrY5OCua3njtkxulG70qeL7IybWdRWbZ0nIXNmNxG2sq604qSRkV3GoRWqIWRlJrn7spJkdKE0zGTOTmjYEg0WjlZBzWxNaRnOcZqjJbLG/yjNPQwZ0OlyK4ANbcUZXBFcxou8zAc4rrrddygVytmb3L1rbGQjitGOyVFyRUttbeWBxVgpuFZLQTVyi0QHAFRNbbuSK0vJGOlJ5GT0qnISiZX2fngVIllvPTitQWoPanpCF4xUcxqomZ9hwRxU6WntV5ojjOKYciq3QWsV/sgx0pRbAVNuNPVd1NWCzK4iUHkVPEqdqnW3VhzS/Z0Udaq5aHRxA4xzVhIB6Uy3VQeuatjGKGbpkfkDHSonjaM5WriFSMHrTzGCOmai5skmUrbUZIX5JFdDp+rwXGEkAB9axJbZGB4wfaqwR4GyOQO9aKViZUlI7pbJJgGiYH8akSGW3GAMe9ctZ61LbqME1r23imTgOAy+9aKSOOeHk9joLUsfvda0YxxWfp+p210o+YA1qRMkg+UjFdEJnh18PJPYQgMKrTICCDU0iPGdwqCSQHk11xkjyp0nc53XtHjvIXGMmvDvH/w/lZy8IOQM/KK+iJVEhPesrUdKjuFIZQcitua5hyuLPjK90a5tZTG8bBveqEtu3KkHI6ivp7xL8O4L1XdIwHxXkOveArzTpndUJz2FS0UmmefRwkjpila13jGK1/7KuUm2vHj8Kl+wMh5BrNpGiMM2IC5xUP2fJIK5rcmgKjkYFRRW/mN8q5xWdilsZUWm5fITNaFvYkOABVxH2HYE5rR063E4LFCpHfFPUT0K8GnlME1bh1NbVTHwxqYBwChTPYEUyy8L3N9dBhGxXPcU+VibRC8l/fyqLY7VJrs/DegXs6bLmPeSeGx0rf8M+EEg2GWIn2xXqOlaRarGv7sKfQChuyBO4vgbQV0+3VyvQV6Lper/Y7lFCYB7iubs72KFliWPgccCug0eEXlwrviNB0zXE5amypNnrHh2f7TGrEYyK6NImb7tcrol5bQQqqyAYHStkeJLaAbfOUE9s01MPYs0/O8sYbioXnjfkdayLvxHAiMzzoMDNc3J8QES4KKoKj+JjUymjpp0Jdjt2dEG5iAPQmo57uJoGbev515zrPxJjaFkiUlvUdK4m98e3zFlD7R2Armc0elDDSZ7ppxtJJ0a8uFSAHkZ5NUvGWpeGYPKeG7AQnbIFYdPavny68W3TAtJcOT6bq5jUtfluJC24n8an2itY61hHe9z2PUdA8M/bml0fWXlDsXAnGNvtmrafFjSvCNnJZS3RkdRjEI6n618/z6vKyYRiCe4NVfLSTLuxZzyc0/bpdCoYO3xNtHb+JPircapeF4w3kZ4Rj2rlpfEtzFeCe2kIJOcelZhhDNTmhCJkDmpVTsdnsY2szoNR8VR61bFb7G8dGx3rCtPEVosMtvfRibDFo5Mc9MD+lUnViD8vPvVGSxd2ziq9oaRpxWxTvbxJbtisQ8vPQelVrkxzZEMLRZ64PBrYW04HyjNPNgo5Ix9KFUG7HGXOmySNnBqEabKPWu2Gno/UVFJpqrnAodVsm6OMl06YDrmqsunyBTx+NdnJZgZytQNZKwwAKFUMmcJLpkhbOTToNHLMM5rsW0oE5xTk00KelX7TQycTHstNW2XIHNaluhGDVkWfHSpY7XA6VzyncSgb+0ClVcnihVJNWII8tSuTYRYQRyKBFz0q55YxQIs9KbY0iv5WKbs+bpVvyGNH2Vs1JpYhEQK9KhktSegrSityOoqXyhjpVpgkZEdkWIyKsx6fjGRWjFF7U50IFO5pYoNagDioZLY9M1ekyBiqzN1zVJhykSwlcY5NSfMMZpocA0faFHencLD1J3egqZZQB96qglyeM/jUmVx83JqR3sTebk4oYZHSodwB68Uya7KdBSNFOxL5XOQCKeFxiqa3+TjkVILweuaNUX7RGhDLJFyrEGtKx1y6tjgncKworgsOh/Kp42cnIzWilYzmoy3Owg8RNc7UPyn3qzJdhPmPINcWJXU5q/Z3z42scj3rZVGjzqmGjI6ODUIbhyoO0jjFSyInrWTFPEBuYAH1Wj+0Spxu3DtmtlWscE8HfYvy267TkEj6Vz+s6HHdRsyqCfQitVNUYcY/CmTakjnDJge1aqujleDkuh5dqGgRrM6taAH1ArDvPDETg5Taa9cuzbSAkd+2Ky30u3c7u/vVOtFk/VpHjr+EQ7ENGSn0p1j4UgtrjPlkgdiK9dbT4lH8OKjXT7TnKjd7Co9rEr6tNHkF54TX7f5+QgJztxWjaaEZGGV+T2FemvpFiSGePcfpVmG1tVACxqPqKftUJ4WTOU0jwnZEhnjLEdq67SNNsbR1H2ZfxFWoo4lIwgFOlYLghtuO1P2yEsHI6O1S1jAPkIAe+OlaB+wtjBCn0FcimogAKZePepBdr95ZAa5KlZM66eBa1Z1IlggOFjDVbg1yG04cIpHpXDvqjhjljis+7vHcZVzXC5Pc74YZI9LHitGf5ZCg+uKpXmvK8m5J2PsTXnMF7OWxzV5Zp5MAVn7RnUsLFanV3Pit9pQEn3zms8+IWyTk/jWG0dx1xUeyU/KwwaXMzojSijal1tpB2P4VmXd9I2SOfamC2fAGPxFSm0yvJqWzVQRmTGWfqCKga1P8RrX8tkOMZFRS2zSZ4wKk0SsZQtVBzin/ZxjgVYe0cHirEVsSo4zSdytDM8gK3NP8vIx2rSazBzxzTPsp6YxVJkOxmm2BphhG7FahtwMiq0lrsJIp8xmUnttoyBVeRC3atNIyeDQ1qF5xmqTJZlpERTZl4q/NHtHTFU5VLU7mbRTZA3BqBoQpzVxoDTHhNO4rFJl5pVjz2qV4iD0pY4zkUgGeT7U5bUmrccPPNWFiHSghsligHcVOiBDxTggApchRzVXCw4DNPQYPtUSNk1OvOKlspRJkAIHFTBAR0pkS8VYCZGKnmHykezApwjBHvUm3jFLgAUcwWsQEbaQZJqY4pAozWikUiCaMEdKpSR/MeK1THuFVp7frgVaYzNaGoTF89aBhb0qL7MxbpVNgVmUgfKKQK+c1fW0z2qRbYDjHNCZm0ZbQP1Gaia3dm+bIFbqwZwAuaYbUhsbetVcmxjLZsf4sj2o+yMDgNW6tmq9qjeBA2cUlIpqxmRrLER8uasfamXhlK+5qy0iKML1qhdEyZJbHtWuhDuXEuht+8PxqN9SWD736VlhkTJPzmop3eX7kRFK4tTcTWUZcB8U8aoCOCD71zDafOzZB2mr9lZyKuJTgetIDZGpN1BqJtUY5NVY2iQkbsmoJ7iORiFwCO3rUPQm1y0dUy3PT2pRqqO20Gs7zIkxu6ntUkUas4ITFFxKKNPzhJ0pqjc9RJbsRw2Kt29m7EfxUuYrluBGE5NUbi8aKTCc/SthrLKEPWZdWqRE45NO4WQ+PUTsBbg0x7t5HA5P0qNLMyqCVJHtWlYWCKBkdaTbsUo6jbeyMwBOc1aGlkDgkfjV6KxcLlOoq9ZWbIrrcAjIyKx1uaXRztxuiGzZu96sWulJIAxzk8kVdvbcKhfpz0NVYbmRenAFS5FqN3cvjTYWUfKFxVq1trS3yzHefSq8V+jptYDdQY/Mz6VCZtZlhxDMThdoNQvp6qCeoqJHMUuAMj0q6JmkHCnAq1qGxTECofT61FLgkgc+9WrhCy5xtNUxII2wcGpZa8hojYHkUNASDU3mhxwOKMnHFSMqC2LNjFWorBhg44p8bBDlqtC8QDGRRclldbAk5xUc1v5ecgVaN8oBAqlPO0mfSpuTqUZYzknFVX4zmrshzms+5bGaEBE8qqSc0z7Ru71UlZmY4qWJCBluBViaFuCXXiqhUr1qzPMAMKKhILj3pp3Mxijd1pGSnBCDzUhTirRm2VjDuzxTVgwelWAMU5QDTJGBQBQCc1LszSiGmZk2+o3fNLtJpRHntWd7HRYIDzVqMcioY029qtRrkdKlstFiIcVOoqCPg1YU8Vk2Fh2M0hSl3Y6mk30XDlGFeeKci0o5qZFHGapMq1hnSmNzxirLICKbsUVopCsV1gyelSLajqRUowD0qUDdVc9w5SAWwPanrZpkE1ZjiqUQcD1pqVgsU3t1XpRtVUII59attDjrVeZMA4quYSRSmAQHFZlzKegq5clsmoY7YynkUcxXKjNeUp7mmJaT3ROFwp71tHTFAJxk0iRNEMcirUiOUz4dGEXL4OKlFom4Aj5avqcjkZNNeIv0FVzC5SuUggGcCql1dI4IGFFS30DIvTmsS587dgDrT5g5B81xFHuVQCapojM+TwK0bPSHkG91OalksHQ4K4pNgoFGKLc/Iz71dRdmOeaVbR16DipEiYYG3Jpcw3TJ4gcAk8CrsVw6gbeBVJUdVzjFIJ3Unjik2Cp2Naa4jMILH5vSs66eLywQKjZpJR904pUspJlxilzFeyRo6bcwLEAwyelSvMm/aqY7giqcOnOoHUYq9BbEMN3NQ5vYahEu2t4wCgDJFOlvrmSYFzkD1pEQRjdjmnGcMORk1m5FciC4zcAZGBVY2+1SAKkNyc47U9ZVI561m3ctRsRQ2uGB71dVth6CogwxwadvAGTTRT1JAqlw2AakmvI4kwAFIrPkuCucGqkk+8nJouFl1LN1feYcButV0TfUYALVaVUReHG70pblXSEWMg8HmoppmjyM8+1MldlkzuIFQFvMblqQWuPe+wpyaqNfMz8E0s3lRthiKjaaHGExmmPlL1q8knJGanZmPGKoQysvTgVaW6UD5iM0zJpjnjJFU5IMkipptQXaQtUXuWZsDNOxOw77OkZzgUjxecenFSIjSYzVuOEIvSqVyJNGZJYhRnHNQbQrYIxWndMe1UJVzVWMrkD4BpjMCMUsnBqs78+lWkQxznnNPRsioC2akDcCq5RMmU5NWF6CoIhVgdKGjMkEftUgjFP2+1OC5rnZ1XGLED2qVQFFOC8Ubc1DKQqHFSqc1Hs4peRUFokLUZ5qItmlXOeKRVicGpUOcVCOlSIcYphYlJOKQAmjdUiUXAdHDnrU4UKKYrAUbqVxNE6Fe5qUSAdKpc5qQNgUXE0PnckcVUYO+as5zSFQOlNzDlKf2Tu3NSJEqDjrTpXIGKiBLGjmKsSjGaVoVYdKEjOOaeFIpqbQuUg8kKenFNfCdBirYjzUUkGTVe0YcpTe3FwCSKr/wBnRq+WUEVpbdgIxTCoI5q1MLFY7VwFFRmEFsnmrawhqeYgo4quYaRUNqP7tKtsmRxip2JphyfrUOdiuW4jWaNTP7NUc4BqUOV708TdaXtB8pH9mVExtFOgCxnpSM+6mM200udi5CwZFFM8wZ9Kg8zPFLtzzS5ilGxa84baYXB6VDjHekz6GncpIe5xzUXmkNSlsimEqOagZYSbipGlOKqLMuetElyM4FMViRmLGoXGDmlaX5ciovN3HA5NIB/Ug54ps0oTJzzQFdxwMU02zHg1dgVilLeMzHJJFQPcPnIzV2W0KjgCmpCuBkUWsVdFFQ91IVA5q7Bp3ljL8fWnuY4DlcZqvPcyynauSKYm+wtzceUpCc4qvEJbhgecVat7Bpcb+9bdrpSRIOnShRMnKxlQ2TcZGa0bbTVIBIGasuqxHGMigT4HFaWMG7kMsCxHpUUjDHFSTO0hqtKCAcU2ZkMoBzVOQVYYk1VlyCc00SytMvWqsgGanlfk1CxFaRepJGFqRV5poOTgVYjStCWx8YxipQaaBingYFYyY1qXh1qRVpo6U8GsWbDgOKAKUDNPA5qGUhFXmgqM04DBoxU7Foj2c0qpindDT+CMikWhoGKetJxS52ikMcG5p4bmoC3NPQnNK4FlTmng5qBDUyrkUmSSAZp2ABUY4pwaouURSyEZxxTVkY05lDNz0oCbenSnctDWJbg0+LCgcYNBx+NHb3ouPQuRbXqUxD0rPWYo1WEvckA9BTuFiw0YA6VDIMVL9rjIOagluAw+Vabt0CxC+AcmopHBHFIz7moEYakmNxEjansabt2Ck3ZouFhrHmmE0rtURyTkUORSQrNzTd3NGeeaTBzmlcdhcnFIXPelzmmMeapMmwZH41IG4qAnmnK2Kq47Eu4HigjFRh+c04nccigYhpjjIpzHFML0xEMgApilhUjIXapkt+OlCC5Ejlhgik4RuKtCLaKjdQOtVckWOVsVIZMiq/nKvekMwYgLTAWSYK3PSo5JV2/J1NPliLjnio47IF8k1QEKWzysCeR6VehtFQdOakjjC4AFT7CBSsS3cjRQhq5FMCAM1UY+1PRwKpGUtSe4+6TVEyEHrVln3qRmqjoQxrVGViaNw3WopxuzimcrzSiUYx3oIZVdvLyD0qlPINxxV25wSazpUyTTEQPgmm7c08xkU8JTRDI0iGamAAoFKoyabZmhwVjUqRk44qS3h3Y4q6kG3tXJOZ0RRGBilHWkJwKjDktVMotoeKkqFOgqTPFQNDs0pPFR5zT6TLQhFIDilJptTY0Q7Ge9IaQnAoBzQULUiEVETinRdahsCcHBqdX4qvjNOXIpbkk+/mjeKYATSleamwDmPemMxpW4HFMBxnNNFIQuc0b/AHpjkZzTRktTsaIl3+lI0m2jGByKayg1LLQnnHHWno5Peo/LPpUiDjFNMbAk59qcGoIxSAVRIu6mSA444p2aac1IEYXjk807bik6sKCSKkaEYc0nFISTTGO2kMkYYqNuaYZTSCQHrVphYcQKKaWHakLE1QrEmVHWgMv41CUYnJqaOPgZppksChb3p6wce9TIABSPKqVRI1YgvWnNKid6qTXeTgGq5DyHqcUrlWLUtwC3ymoyS4ogg9anKADAFMWxUMBY8VZgtAuD1pNvNWIpFVcHrVolsR1FRg+1PZs9DTVOGrSxLHKcEGntKSODSYDDIpu0g09xCck1KAAvvTdnNLt4oIYgOKeiBz0pgU04MUOe1WiGElufwqtIqrU8t3kYFU3YuCa0MiKUA5qpKlWHzg1EeaTROxWI5pccAVKY80nlE1NyWQ45q1bW/mY4p8NpnBIq/bwBO1ZOWhUYiQQeXjirJAApTxR1rlkzZIoMuRSRx/N0qcRg0oTFdVyRVWlxQBg0tZsY0LzmnUClI4pWLQzHGabtNSheKQJSsVcZjtQVxTyMGmnP4UmUhhGTT0O00lKBms2USh6cjc1CeBQjEGktBWLyEU4kVXR+KfuzTYIeelMK5pMkdacWytK5aIWWhBg04kUu0EZp3NEhznIpqpzQuc+tSqOMmluPYTy+KaFINTAimseaBEZOKjcEnjpT5OlULq9+zn1pjWpdj54qRlwKzbe8MhDdM1O17gY5NTcrlJSQG96OMc1VaYtzQJSw5pCtYtHaFqlNJhjUwVnHB4o+y7uTzQkC0Kfm00BmPANXxbqvanCNR0FOwNleK3YjJqZYlXrzQWI4FNJOaskVyB0pvPrTgM0oXNCAN5UVE6mSpQuTzUoQCrJZS+zgHJp+0AcVb8ot2pVtAe1KwuYqx5zUwBJqTyQhxinBMdqtCZCU9qjZDmrR4phXvVIRDtwKNvTNTeX3xTggK9Oa0RNxijApcEnNI2VpFkIoAfigA0BwSKU80EsUjjFQyk7SKkORTHXINMzZUYHFNzxUzIaiYEGtLmTImGaiK81MetN2bjTbIGom6rMNsOOM0Qw9OKvRQ8VzSZaiQrEFxxUgXFT+VgU0x4rFs1SI+9B4p+MUjdKyZdiEIacFqfy6NldhzkG3mkYVKU5o8vNSykRqtLjmpBHgdKQrSKuIAKNuKMYNOoKuRNTduam25pdlQ0UiuFx2p4FSGLPahYyO1SyiMrSBKm8v2pViOagdxiIRT8EVMIz6UvljFNsEV80GpTEM0NHx0qS0QUnzAVKIqUpjtQbEatUiscUBPalKGpAa0mKZ5u49aeYSaQQYPSqQgLFsCoLixE3OKtLGQalGMYouPYzBZeUvApht+c4rRdCT7U0xgikFykkPbtU6RADGKmWEdqf5XHFMLkAjx06Uuwipgh9Kdt4piKpU00irTIDUZjIpkkG0U5YwakERY9KmjgqhEAh9qXyTVwQ+1L5WKaQrlHyeelOEfFWzDg01o8dqqwm7kUYx1p+fSjbR5eelFgsN2Z5pjjbUrcVGxzTCxHnd2oIJ4qRQDT9opiGKvGKUx7akXApHNUSyF0zTBD7VNilxVCIDFjpQqMD7VaSMYoKjBqiWysw4pmOMVO+BUTYoRD1IHGM1C4qwwJqMoScUXIaIFTdU8Vvk9KlhhGelW44wO1RKYJEUcAGOKsLHgVKkY9KcV4rmcrlWK7DFRsanfiqznFK5okITmmk8UjNTd3NSXYusOaYVqcrTQua6jlIhHmniKnquKlGAKQ0VzHxTGT2qyRzxTSKQ0VfLyaXy6sbATTtlIogWLNOMWOgqYLijAqSkVyh9KUL7VY2g0bB6VDY7kKx5o2YqYLg08KDU3KREopxUYqTy6CnFIq5AQKUpkVII+elLtx2pFIr7OelOEWam2inBarUq5XMQHam7MdqtGPNIY6QyuF9qCmelWAntS+UPSlcLlYIaXZ7VZ8rPamFMdqYXICntSeVntVoRcZpVQU7CuUxEc9Kf5RFWvL56Uuz2qrAVQlIyDNWDHQIqErCKwiyaUwgirJjA7VGR2pjIAmztT1PNPK0COmA4U4jNKiU/y6oloiIBphTNTMoFRM23OKpBYjZajVtpp5em4BPNDGNlwaiwPWpJBkVDhiaEA9V5p+MU1VK1IBkUxMQCkxntTxxxRimSMA9qXbkU5Rk04qBVpksaFKikbgU89KYyk0XIK8hqLkmrDLTBHk1DkBGEyOBThASelWIoT6VaSDjpWbkSVYoMdqnWLGKnWLFBHPSsW7lJEdITSucVEz1Ny7DZDxVWU81O7VXcZNNF2I8E0u3FSKtBFUMvuM00LU5T2pu0it7nK0M2U8R8U5RmpAvFBJCVphWrRTio2TFDKRCBRin7OacFzUNlWGBeKTb6VOE4oWMVDYEYXNPEdSCKn7MCpGiDy6QJz0qcLSiPNA0yMLijbUojxTtgoHcg2UeXmpxHTtlJDKwipfKwas7BS+XVDuVgmaDHVnZg9KNtSXcq7PalCVaEQPagRiiwrlcR5oaMY5FWhHTXTrVJCuVduOlMJGaldStQnmqKQpbinLhqYFzTwpWhDHFKTbShuxpQRTEN2E0wxH0qbcKCwxQxog8vJpRFT94FAJPNTcoQDaKXdg0mc0jVSdyWMkbrVdgT0qZ1zTDgDmqGiMJSlQOtLnNLjNVcLEJGPpTStTlM0gj9qSJZFjilUYqXYAOnNAUU2ybke3mgjmpdvHFJjnpSuK4irTttKBzTglDYiMj2prDjip9lIUNRzE2KjCiMAtU7Qk9qWO1IbOKhyKsPiUVYVQBRHBgVJgCpbFYjIphFTYFNYVFykrFaRagdcVbcVA4oKKrioylWGTmk2Y7VaHcgIxSNU7KMVDINoqgNhkIzUeMmrzRcdKYLcbulao52QLGT2p23FWfLwKYUzQIhprJmrHlj0o8v2oArCOn+VxUxSl28VJRW2kGnAYqQrTCDUgOFBpuT6cUu6kCFAApwPNR5p60h2DPNL1oxmnqvFOwIQCnjOKNtABFBQmOafnimjPenDrQh2FowKMil3ZFOwhMUBeaWgcGiwCkYFRualPIqNlNGwupXfk1E0Zz0qwU5pMUzRESpjrSNxmpT0qNxxTLsRmmnNOzz7UhOaW4kIAc04g4pVwBRuBoGJtx1oLYpWORUTZqChwkyaHbjiotvNPUU0Jigk1HIuamCcU10q7kkAFOC80EYNPUg1SKYmD6U5Upcc08CqM2RmPFMIwasbSaaYqRBGvSjbz0qTYR2pwjJqWwIgtSqlOCe1PVcCsmxDVjzSmH2qRRTx1qbgkRrB6ilEYBqWkNRctEbA4poGaexpuadx2GmmHpStnFN5xSAaelRutS0x6pAVyKa2BUrCon6VY0RSOFBrPubjGeasXLEA+tZlwDQaxSP/9k=";var xn=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.28+n3(p*4.3+3.)*.17;}
vec3 tone(vec3 c){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`,ch=`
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
`,fc=`uniform sampler2D uScan;vec3 scan(vec2 p,float l){if(p.y>.08)p.y=.08+.15*(1.-exp(-(p.y-.08)/.15));p*=mix(1.,.86,smoothstep(.9,1.4,abs(p.x)));return textureLod(uScan,vec2(.5)+p/3.01,l).rgb;}
uniform float uSide;float aq(float x){return pow(clamp(1.-pow(abs(x)/1.33,2.3),0.,1.),.8);}
float shade(vec3 w){vec2 p=w.xy-vec2(uSide>0.?5.365:0.,uSide>0.?-.08:0.);float q=aq(p.x);float u=.415*q-p.y,l=p.y+.52*q;return mix(.22,1.,smoothstep(-.08,.34,u))*mix(.62,1.,smoothstep(-.05,.14,l))*mix(.60,1.,smoothstep(1.34,.60,abs(p.x)));}
float fuera(vec3 w){vec2 p=w.xy-vec2(uSide>0.?5.365:0.,uSide>0.?-.08:0.);float q=aq(p.x);return max(p.y-.395*q,-.49*q-p.y);}`;function uh(i){let t=new Ni().load(lh);t.colorSpace=Tn,t.generateMipmaps=!0,t.minFilter=In,t.anisotropy=4;let e={uScan:{value:t},uT:{value:0},uPupil:{value:.16},uNear:{value:0},uFade:{value:1},uLight:{value:1},uL:{value:new H(-.6,.4,.7)},uSide:{value:0}},n={...e,uSide:{value:1},uPupil:{value:.16},uNear:{value:0}},s=new nr(1,i?96:64,i?64:40,0,Math.PI*2,Math.asin(.485),Math.PI*.5);s.rotateX(Math.PI/2);{let C=s.attributes.position,w=s.attributes.normal;for(let T=0;T<C.count;T++){let D=C.getX(T),I=C.getY(T),R=C.getZ(T),P=Math.abs(D),_=Math.min(1,Math.max(0,(P-.5)/.45)),y=_*_*(3-2*_),E=D*(1+.44*y);C.setX(T,E),C.setZ(T,R*(1-y)+(.86-.62*(Math.abs(E)-.5))*y);let B=w.getX(T)*(1-.45*y),et=w.getY(T),X=w.getZ(T)+.5*y,rt=Math.hypot(B,et,X);w.setXYZ(T,B/rt,et/rt,X/rt)}}let r=i?384:220,o=i?56:34,a=[],c=[];for(let C=0;C<=o;C++)for(let w=0;w<=r;w++)a.push(w/r*Math.PI*2,C/o,0);for(let C=0;C<o;C++)for(let w=0;w<r;w++){let T=C*(r+1)+w,D=T+r+1;c.push(T,D,T+1,D,D+1,T+1)}let l=new un;l.setAttribute("position",new we(a,3)),l.setIndex(c);let u=`uniform float uPupil;
 float fib(float a,float v){vec3 d=vec3(cos(a),sin(a),0.);
  float w=n3(vec3(d.xy*5.,v*2.5))*.20;float a2=a+w*.5;vec3 e=vec3(cos(a2),sin(a2),0.);
  float f=n3(vec3(e.xy*13.,v*1.8))*.34+n3(vec3(e.xy*41.,v*2.6+4.))*.36+n3(vec3(e.xy*97.,v*4.+8.))*.30;
  float cr=n3(vec3(d.xy*6.,v*4.+11.));f-=.13*smoothstep(.60,.80,cr)*smoothstep(.2,.4,v)*smoothstep(.95,.6,v);
  float zz=.27+.07*(n3(vec3(d.xy*9.,3.))-.5)*2.;f+=.34*exp(-pow((v-zz)/.055,2.));return f;}`,f=new nr(.65,64,32,0,Math.PI*2,0,Math.asin(.5/.65));f.rotateX(Math.PI/2),f.translate(0,0,.447);let h="varying vec3 vP,vW,vN;void main(){vP=position;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",p=C=>{let w=new Nn,T=(R,P,_={})=>new Ge({uniforms:C,vertexShader:R,fragmentShader:P,..._});w.add(new Fe(s,T(h,`varying vec3 vP,vW,vN;uniform float uLight;uniform vec3 uL;${xn}${fc}${ch}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float r=length(vP.xy);
  vec3 q=vP*4.2+1.3*(vec3(n3(vP*6.),n3(vP*6.+9.),n3(vP*6.+20.))-.5);float v=smoothstep(.93,1.,1.-abs(n3(q)*2.-1.))*smoothstep(.55,1.,r);
  vec3 o=mix(scan(vP.xy+vec2(0.,0.),1.2),scan(vP.xy,3.2),.45);o*=1.-v*vec3(.01,.035,.035);o*=.965+.07*fbm(vP*22.);o*=mix(.62,1.,smoothstep(.470,.60,r));gl_FragColor=vec4(o,1.);}`)));let D=new Fe(l,T(`varying float vA,vV;varying vec3 vW;${xn}${u}void main(){vA=position.x;vV=position.y;
  float r=mix(uPupil,.50,vV);float h=fib(vA,vV);float z=.795+.065*vV*vV+(h-.5)*.030*smoothstep(1.,.8,vV)-.03*smoothstep(.06,0.,vV);vec4 w=modelMatrix*vec4(cos(vA)*r,sin(vA)*r,z,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying float vA,vV;varying vec3 vW;uniform float uNear,uLight;uniform vec3 uL;${xn}${u}${fc}void main(){
  float e=.010,f=fib(vA,vV),fa=fib(vA+e,vV)-f,fv=fib(vA,vV+.02)-f;vec2 t=vec2(-sin(vA),cos(vA)),r=vec2(cos(vA),sin(vA)),L=normalize(vec2(-.5,.6));
  vec3 low=scan(r*mix(.17,.505,vV)-vec2(0.,.035),3.6);float lu=dot(low,vec3(.3,.59,.11));low*=mix(1.,.42/max(lu,.05),smoothstep(.30,.62,lu)*.85);low=max(low,vec3(.085,.066,.056));
  float sl=-(dot(t,L)*fa*3.+dot(r,L)*fv*1.1);float g=smoothstep(.16,.95,f);float det=mix(.16,1.,smoothstep(13.,4.2,length(cameraPosition-vW)));vec3 o=low*mix(.97,.50+.98*g+sl*1.15,det);o=mix(o,o*vec3(1.16,.98,.80),g*.6*det);
  o*=mix(.35,1.,smoothstep(0.,.14,vV))*mix(.55,1.,smoothstep(1.,.80,vV));o=max(o,0.)*uLight;
  o+=vec3(1.,.60,.28)*uNear*(.62*exp(-vV*5.)*(.35+f)+.10*smoothstep(.55,.9,f));gl_FragColor=vec4(min(o,1.),1.);}`,{side:mn}));D.frustumCulled=!1,w.add(D);let I=new Fe(f,T(h,`varying vec3 vP,vW,vN;uniform float uFade;${xn}${fc}${ch}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float fr=(.22+.7*pow(1.-max(dot(N,V),0.),4.))*.30;
  float o=env(reflect(-V,N))*fr*smoothstep(.06,-.10,fuera(vW))*uFade;gl_FragColor=vec4(vec3(1.,.95,.88)*o,1.);}`,{transparent:!0,blending:Fr,depthWrite:!1}));return I.renderOrder=1,w.add(I),w},x=p(e),S=p(n),m=new Fe(new _s(.5,24),new vs({color:0}));m.position.z=.72,S.add(m),S.position.set(5.365,-.08,0);let d=new Nn;return d.add(x,S),{root:d,a:x,b:S,U:e,U2:n}}function hh(i,t){let e={type:es,format:bn,minFilter:ln,magFilter:ln},n=new dn(4,4,{...e,count:2,samples:i?4:0,depthBuffer:!0});n.depthTexture=new xs(4,4,ri),n.depthTexture.minFilter=n.depthTexture.magFilter=Sn;let s=new dn(4,4,{depthBuffer:!1,minFilter:ln,magFilter:ln}),r=new dn(4,4,{...e,depthBuffer:!1,generateMipmaps:!0,minFilter:In}),o=new Ui,a=new mi,c=new Fe(new ii(2,2));c.frustumCulled=!1,a.add(c);let l={...t,tA:{value:n.textures[0]},tB:{value:n.textures[1]},tD:{value:n.depthTexture},tO:{value:s.texture},tC:{value:r.texture},uPI:{value:new Be},uPr:{value:new Be},uVw:{value:new Be},uL:{value:[]},uR:{value:new Ae},uT:{value:0},uMb:{value:0},uDim:{value:1},uAir:{value:1},uQ:{value:1},uZ:{value:new Pe},uF:{value:[0,1,2,3].map(()=>new Pe)},uFz:{value:new Pe},uEx:{value:1},uIn:{value:0}},u=0,f=0,h=new H,p=new H,x="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",S=`varying vec2 v;uniform sampler2D tA,tB,tO,tC;uniform highp sampler2D tD;uniform mat4 uPI,uPr,uVw;uniform vec4 uL[6];uniform vec4 uZ;uniform vec2 uR;uniform float uT,uMb,uDim,uAir,uSa,uQ;uniform vec3 TU,uAi,uSh,uHi;
  vec3 pos(vec2 u){vec4 p=uPI*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return p.xyz/p.w;}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`,m=(_,y=x)=>new Ge({uniforms:l,vertexShader:y,fragmentShader:S+_,depthTest:!1,depthWrite:!1}),d=i?16:8,C=i?18:8,w=m(`void main(){vec3 P=pos(v);if(P.z<-40.){gl_FragColor=vec4(1.);return;}vec2 e=1./uR;
  vec3 a=pos(v+vec2(e.x,0.))-P,b=P-pos(v-vec2(e.x,0.)),c=pos(v+vec2(0.,e.y))-P,d=P-pos(v-vec2(0.,e.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  float j=ign(gl_FragCoord.xy),o=0.,R=.42;vec2 k=vec2(uPr[0][0],uPr[1][1])*.5/-P.z;
  float n1=floor(${d}.*uQ),n2=floor(${C}.*uQ);for(int i=0;i<${d};i++){if(float(i)>=n1)break;float t=(float(i)+j)/n1,h=float(i)*2.39996+j*6.2832;vec2 u=v+vec2(cos(h),sin(h))*R*t*k;vec3 q=pos(u)-P;float l=dot(q,q);o+=max(0.,dot(q,N)-.012-.004*-P.z)/(l+.012)*smoothstep(R*R*1.6,0.,l);}
  o=pow(clamp(1.-o*R*2.1/n1,0.,1.),1.5);
  // sombra hacia el bombillo que mas alumbra este punto
  float best=0.;vec3 L=vec3(0.);for(int i=0;i<6;i++){vec3 q=(uVw*vec4(uL[i].xyz,1.)).xyz-P;float w=uL[i].w/(.3+dot(q,q))*step(0.,dot(q,N)+.05);if(w>best){best=w;L=q;}}
  if(uZ.w>.02){vec3 q=(uVw*vec4(uZ.xyz,1.)).xyz-P;float w=uZ.w*1.3/(.06+dot(q,q)*1.1)*step(0.,dot(q,N)+.05);if(w>best){best=w;L=q;}}
  float s=1.;if(best>0.){float D=length(L),m=min(D*.85,1.5);vec3 l=L/D;P+=N*(.010+.004*-P.z);float occ=0.;
   for(int i=0;i<${C};i++){if(float(i)>=n2)break;float t=(float(i)+.2+j)/n2;vec3 q=P+l*m*t*t;if(q.z>-.05)break;vec4 h=uPr*vec4(q,1.);vec2 u=h.xy/h.w*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float dz=pos(u).z-q.z;if(dz>.006+.03*t&&dz<.30){occ=max(occ,1.-t*t*.55);}}
   s=1.-occ;}
  if(!(o*o+s*s<9.)){o=1.;s=1.;}gl_FragColor=vec4(o,s,0.,1.);}`),T=m(`void main(){vec3 P=pos(v);float D=length(P),w=0.;vec2 e=1./(uR*.5),s=vec2(0.);
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 u=v+(vec2(x,y)-.5)*e;float z=pos(u).z,k=1./(.02+abs(z-P.z)*8./(1.+.4*-P.z));s+=texture2D(tO,u).rg*k;w+=k;}s/=w;
  vec3 c=texture2D(tA,v).rgb*mix(vec3(.10,.075,.06),vec3(1.),s.r)+texture2D(tB,v).rgb*mix(.05,1.,s.g)*mix(.55,1.,s.r);
  // aire: luz dispersa de cada bombillo a lo largo del rayo
  vec3 r=P/D,air=vec3(0.);float ex=exp(-D*.060);for(int i=0;i<6;i++){vec3 q=(uVw*vec4(uL[i].xyz,1.)).xyz;float b=dot(q,r),h=sqrt(max(dot(q,q)-b*b,.0016));air+=uAi*uL[i].w*(atan((D-b)/h)-atan(-b/h))/h*exp(-max(b,0.)*.10);}
  vec3 az=vec3(0.);if(uZ.w>.002){vec3 q=(uVw*vec4(uZ.xyz,1.)).xyz;float b=dot(q,r),h=sqrt(max(dot(q,q)-b*b,.0025));az=vec3(.70,.85,1.)*uZ.w*(atan((D-b)/h)-atan(-b/h))/h*.0065;}
  c=c*ex+az+air*.0066*uAir+vec3(.0042,.0036,.0032)*(1.-ex);float mk=1.-clamp(texture2D(tB,v).a,0.,1.);c=mix(min(c,vec3(40.)),texture2D(tA,v).rgb,mk);if(!(dot(c,c)<1e5))c=vec3(0.);if(!(mk>=0.))mk=0.;gl_FragColor=vec4(c,mk);}`),I=m(`varying vec4 vO;uniform vec4 uF[4];uniform float uEx,uIn;${xn}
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
   const int n=${i?10:5};float nn=max(3.,floor(float(n)*uQ));for(int i=0;i<n;i++){if(float(i)>=nn)break;float k=((float(i)+j)/nn-.5)*mb;vec2 u=v-d*k,ca=d*dot(d,d)*.0055;c+=vec3(textureLod(tC,u+ca,0.).r,textureLod(tC,u,0.).g,textureLod(tC,u-ca,0.).b);}c/=nn;
   vec3 b=bl(2.)*.30+bl(3.5)*.28+bl(5.)*.24+bl(6.5)*.18;c=mix(c,b,.11)+max(b-.5,0.)*.05;
   c+=flare(v*2.-1.)*(1.+2.8*uIn);c*=uEx;
  c*=1.-.62*smoothstep(.22,.95,length(d*vec2(1.,.92))*1.25);
   float lu=dot(c,vec3(.3,.6,.1));c=mix(vec3(lu),c,uSa)*mix(uSh,uHi,smoothstep(.0,.42,lu));c=tone(c*uDim*1.12)*smoothstep(0.,.25,uDim);
   float g=fract(sin(dot(gl_FragCoord.xy+fract(uT*7.7)*311.,vec2(12.9898,78.233)))*43758.5453)+fract(sin(dot(gl_FragCoord.xy+fract(uT*5.3)*173.,vec2(39.346,11.135)))*24634.63)-1.;
   vec4 lim=textureLod(tC,v,0.);c+=g*.020*(.35+sqrt(max(c.g,0.)));c=mix(c,pow(max(lim.rgb,0.),vec3(1./2.2)),clamp(lim.a,0.,1.));gl_FragColor=vec4(c,1.);}`,`varying vec2 v;varying vec4 vO;uniform highp sampler2D tD;uniform mat4 uPI;uniform vec4 uF[4],uFz;
  void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);for(int i=0;i<4;i++){float o=0.;vec2 c=uF[i].xy*.5+.5;if(uF[i].z>.001)for(int k=0;k<16;k++){float f=float(k),a=f*2.39996;vec2 u=c+vec2(cos(a),sin(a)*1.4)*.011*sqrt((f+.5)/16.);vec4 p=uPI*vec4(vec3(clamp(u,.001,.999),textureLod(tD,clamp(u,.001,.999),0.).r)*2.-1.,1.);o+=step(uFz[i]-.13,-p.z/p.w);}vO[i]=o/16.;}}`),R=0,P=0;return{U:l,nivel(_){n.samples&&(n.samples=0,n.dispose()),l.uQ.value=_>1?.5:1},size(_,y){R=Math.max(8,Math.round(_)),P=Math.max(8,Math.round(y)),n.setSize(R,P),s.setSize(R>>1,P>>1),r.setSize(R,P),l.uR.value.set(R,P)},mats:[w,T,I],render(_,y,E,B,et,X=9,rt=null){let J=l.uT.value,at=Math.min(.1,Math.max(0,J-f));f=J;let j=l.uZ.value,mt=et.filter($=>$.w>.01&&!$.day).map($=>{h.set($.x,$.y,$.z);let G=p.copy(h).applyMatrix4(E.matrixWorldInverse).z*-1;return[$,G,$.w/(1+G*G*.085)]}).filter($=>$[1]>.15).sort(($,G)=>G[2]-$[2]).slice(0,3),It=($,G,wt,$t,Bt)=>{h.set(G.x,G.y,G.z).project(E);let _e=Math.max(Math.abs(h.x),Math.abs(h.y)),ce=Math.min(1,Math.max(0,(1.06-_e)/.16));l.uF.value[$].set(h.x,h.y,$t*ce*Math.min(1,wt*1.6),Bt),l.uFz.value.setComponent($,wt)};for(let $=0;$<3;$++){let G=mt[$];G?It($,G[0],G[1],Math.min(G[2],1.1)*.6,0):l.uF.value[$].set(0,0,0,0)}{let $=p.set(j.x,j.y,j.z).applyMatrix4(E.matrixWorldInverse).z*-1;j.w>.01&&$>.15?It(3,j,$,j.w*1.05/(1+$*.16),1):l.uF.value[3].set(0,0,0,0)}let zt=Math.min(1,Math.max(0,(X+1.2)/1.8)),Zt=Math.min(1,Math.max(0,(X-.9)/6.5)),Xt=zt*zt*(3-2*zt)*(1-Zt*Zt*(3-2*Zt));l.uIn.value=Xt,u+=(j.w*.55-u)*(1-Math.exp(-at*(j.w*.55>u?14:2.6))),l.uEx.value=(1+.85*Xt)/(1+u),l.uL.value=et,l.uPr.value.copy(E.projectionMatrix),l.uPI.value.copy(E.projectionMatrixInverse),l.uVw.value.copy(E.matrixWorldInverse);let re=$=>{if($&&($.scissorTest=!!rt,rt)){let G=Math.floor(rt[0]*$.width),wt=Math.floor(rt[1]*$.height);$.scissor.set(G,wt,Math.max(1,Math.ceil(rt[2]*$.width)-G),Math.max(1,Math.ceil(rt[3]*$.height)-wt))}};rt&&B&&(B.scissorTest=!1,_.setRenderTarget(B),_.clear()),re(n),_.setRenderTarget(n),_.render(y,E);let Se=($,G)=>{c.material=$,re(G),_.setRenderTarget(G),_.render(a,o)};Se(w,s),Se(T,r),Se(I,B),B&&(B.scissorTest=!1)}}}var V0=[[0,0,1.1],[0,0,-1],[0,0,-4],[.7,-.3,-9],[2.8,-1.3,-15],[3.2,.5,-22],[1.2,1.5,-29],[0,.6,-36],[-.8,-.6,-43],[0,-.3,-50],[0,0,-56],[0,0,-62],[0,0,-68]].map(i=>new H(...i)),Wo=new ys(V0,!1,"centripetal");Wo.arcLengthDivisions=800;var gc=Wo.getLength(),ee=gc-4,ph=ee+2.6,Xr=36,Bi=700,qo=[],Yr=new Float32Array((Bi+1)*16);{let i=new H(0,1,0);for(let t=0;t<=Bi;t++){let e=t/Bi,n=Wo.getPointAt(e),s=Wo.getTangentAt(e),r=new H().crossVectors(s,i).normalize(),o=new H().crossVectors(r,s);qo.push([n,s,r,o]),qo[t].forEach((a,c)=>{let l=(c*(Bi+1)+t)*4;Yr[l]=a.x,Yr[l+1]=a.y,Yr[l+2]=a.z,Yr[l+3]=1})}}var pc=new gi(Yr,Bi+1,4,bn,Yn);pc.needsUpdate=!0;var sn=(i,t,e)=>i+(t-i)*e,wn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),H0=i=>i-Math.floor(i);function yi(i){let t=Math.min(Bi-1e-4,Math.max(0,i/gc*Bi)),e=Math.floor(t),n=t-e;return qo[e].map((s,r)=>s.clone().lerp(qo[e+1][r],n))}var Go=i=>wn(Xr-9,Xr-5,i)*(1-wn(Xr+5,Xr+9,i)),mh=i=>wn(ee-13,ee-7,i),_i=i=>sn(.5,1.5,wn(1,7,i))+.1*Math.sin(i*.31)*wn(6,10,i)+2.3*Go(i)+.55*mh(i),fh=i=>(i%2?1:-1)*(.55+.75*H0(Math.sin(i*12.9)*43.7)),Is=new Pe(0,.05,0,0),gh=i=>wn(1,6,i)*(1-wn(ee-15,ee-8,i)),G0=(i,t,e,n)=>{let s=i*.85-Is.x,r=Math.sin(s+.35*Math.sin(s)),o=e*e+n*n+1e-4,a=(e*e-n*n)/o,c=2*e*n/o;return 1+Is.y*gh(t)*(.25+.75*r)*(1+.45*(a*Math.cos(t*.5)+c*Math.sin(t*.5)))},dh=(i,t,e,n,s,r)=>{let o=e-s,a=wn(1.6,13,o)*(1-wn(ee-15,ee-8,e))*(.92+.08*Math.sin(r*.4+e*.2)),c=e/4.2,l=Math.floor(c),u=sn(fh(l),fh(l+1),wn(.3,.7,c-l)),f=a*(u+n)+Is.z*.045*Math.max(o,0)*gh(e),h=(1+.16*a*Math.sin(e*1.1+r*.3))*G0(o,e,i,t),p=Math.pow(Math.max(o-4,0),2)*.01*(1-wn(ee-30,ee-16,e)),x=Math.cos(f),S=Math.sin(f);return[(i*x-t*S)*h+p*Math.sin(s*.13+1),(i*S+t*x)*h+p*Math.cos(s*.17)]},dc=`uniform highp sampler2D uPath;uniform float uS,uT;uniform vec4 uBr;
 float sst(float a,float b,float x){return smoothstep(a,b,x);}
 float gk(float i){return (mod(i,2.)>.5?1.:-1.)*(.55+.75*fract(sin(i*12.9)*43.7));}
 vec4 pt(float s,int r){float f=clamp(s/${gc.toFixed(4)}*${Bi}.,0.,${Bi}.-.001);int i=int(f);return mix(texelFetch(uPath,ivec2(i,r),0),texelFetch(uPath,ivec2(i+1,r),0),f-float(i));}
 void bendIt(vec3 l,vec3 n,float ext,out vec3 W,out vec3 N){float s=l.z,d=s-uS,am=sst(1.6,13.,d)*(1.-sst(${(ee-15).toFixed(3)},${(ee-8).toFixed(3)},s))*(.92+.08*sin(uT*.4+s*.2));
  float q=s/4.2,i=floor(q),g=mix(gk(i),gk(i+1.),sst(.3,.7,q-i));float vv=sst(1.,6.,s)*(1.-sst(${(ee-15).toFixed(3)},${(ee-8).toFixed(3)},s)),h=d*.85-uBr.x,hh=h+.35*sin(h);vec2 lq=l.xy*l.xy;float lo=1.+.45*dot(vec2(lq.x-lq.y,2.*l.x*l.y)/(lq.x+lq.y+1e-4),vec2(cos(s*.5),sin(s*.5))),so=1.+uBr.y*vv*(.25+.75*sin(hh))*lo,ds=uBr.y*vv*.75*cos(hh)*(1.+.35*cos(h))*.85*lo;float a=am*(g+ext)+uBr.z*.045*max(d,0.)*vv,k=(1.+.16*am*sin(s*1.1+uT*.3))*so,b=pow(max(d-4.,0.),2.)*.010*(1.-sst(${(ee-30).toFixed(3)},${(ee-16).toFixed(3)},s));
  mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));vec2 p=m*l.xy*k+b*vec2(sin(uS*.13+1.),cos(uS*.17));vec2 e=m*n.xy;
  vec3 R=pt(s,2).xyz,U=pt(s,3).xyz,Z=pt(s,1).xyz;W=pt(s,0).xyz+R*p.x+U*p.y;N=normalize(R*e.x+U*e.y+Z*(n.z-ds*dot(l.xy,n.xy)));}`,mc=11,ue=()=>(mc=mc*16807%2147483647)/2147483647,zn=(i,t,e)=>new H(i,t,e),Rs=(...i)=>new H(...i),Mi={TU:{value:Rs()},uEm:{value:Rs()},uAi:{value:Rs()},uFi:{value:Rs()},uHl:{value:Rs()},uSa:{value:1},uSh:{value:Rs()},uHi:{value:Rs()}},vh=[[[1,.6,.29],[1,.5,.17],[1,.58,.27],[.03,.034,.04],[1,.93,.84],.94,[1,1,1],[1,1,1]],[[1,.69,.42],[1,.56,.23],[.6,.66,.66],[.034,.066,.092],[.7,.88,1],.8,[.66,.95,1.2],[1,.99,.95]],[[.64,.84,1],[.74,.9,1],[.36,.58,.8],[.026,.048,.076],[.68,.86,1],.5,[.68,.93,1.22],[.92,1,1.06]],[[.92,1,.76],[.92,1,.76],[.5,.62,.46],[.03,.046,.038],[.86,1,.88],.5,[.76,1.06,.86],[.97,1.02,.9]],[[.86,.8,.74],[.96,.8,.62],[.46,.62,.74],[.03,.057,.084],[.69,.87,1],.66,[.67,.94,1.21],[.97,.995,1]]];function vc(i){let t=vh[i];["TU","uEm","uAi","uFi","uHl","uSa","uSh","uHi"].forEach((n,s)=>{n==="uSa"?Mi[n].value=t[s]:Mi[n].value.set(...t[s])})}vc(1);var Ho=[[.66,.95,.86],[.8,1,.93],[.2,.4,.39],[.016,.026,.03],[.78,.92,1],.96,[.72,.95,1.05],[1.02,1,.95]];function xh(i){let t=vh[1];["TU","uEm","uAi","uFi","uHl","uSa","uSh","uHi"].forEach((n,s)=>{n==="uSa"?Mi[n].value=sn(t[s],Ho[s],i):Mi[n].value.set(sn(t[s][0],Ho[s][0],i),sn(t[s][1],Ho[s][1],i),sn(t[s][2],Ho[s][2],i))})}function _h(i){mc=11;let t=[[0,0]],e=Array.from({length:6},()=>new Pe),n=[],s=zn(0,0,-99),r={...Mi,uZ:{value:new Pe},uZp:{value:s},uZd:{value:zn()},uZv:{value:new Pe(9,0,0,0)},uBr:{value:Is},uT:{value:0},uS:{value:0},uPath:{value:pc},uL:{value:e},uDir:{value:zn(0,0,-1)},uHead:{value:1},uDim:{value:1}},o=new Nn,a={p:[],n:[],t:[],i:[],u:[]},c=0,l=zn(),u=zn(),f=zn(),h=zn(),p=zn(),x=zn();function S(K,v,g,U,k,tt,V=0){let ot=zn(.31,.95,.1),St=k===3?1.6:k===4?1.25:k===1?.8:.42;K(.5,p);let Ct=typeof U=="function"?U(.5,p.z):U,_t=Math.max(1,Math.round(6.2832*Ct/St)),Et=Math.max(6.2832*Ct/_t,St*.6),ie=tt*7.31%1,Ot=0,At=zn();for(let Kt=0;Kt<=v;Kt++){let F=Kt/v;K(F,p),Kt&&(Ot+=At.distanceTo(p)),At.copy(p),K(Math.min(1,F+.002),x),F+.002>1&&(K(1-.002,l),x.copy(p).add(p).sub(l)),l.subVectors(x,p).normalize(),u.copy(ot).addScaledVector(l,-ot.dot(l)).normalize(),ot.copy(u),f.crossVectors(l,u);let gt=typeof U=="function"?U(F,p.z):U;for(let dt=0;dt<=g;dt++){let vt=dt/g*Math.PI*2;h.copy(u).multiplyScalar(Math.cos(vt)).addScaledVector(f,Math.sin(vt)),a.p.push(p.x+h.x*gt,p.y+h.y*gt,p.z+h.z*gt),a.n.push(h.x,h.y,h.z),a.t.push(k,p.z+(Math.abs(l.z)<.5?F*2:0),tt,V),a.u.push(dt/g*_t+ie,Ot/Et+ie*3)}}for(let Kt=0;Kt<v;Kt++)for(let F=0;F<g;F++){let gt=c+Kt*(g+1)+F,dt=gt+g+1;a.i.push(gt,gt+1,dt,dt,gt+1,dt+1)}c+=(v+1)*(g+1)}let m=(K,v,g,U,k,tt,V,pt=0,ot=i?36:24)=>S((St,Ct)=>Ct.set(K+Math.cos(St*6.2832)*U,v+Math.sin(St*6.2832)*U,g),ot,i?8:6,k,tt,V,pt),d=(K,v,g,U)=>S((k,tt)=>tt.set(K.x,K.y,K.z+(k-.5)*2*v),8,10,k=>v*Math.sqrt(Math.max(4e-4,1-(2*k-1)**2)),g,U),C=()=>0,w=K=>{let v={tw:(ue()-.5)*.1,f:.18+ue()*.28,p:ue()*6.28,f2:.5+ue()*.8,phi:(K.th||0)+(ue()-.5)*1.1,sd:ue(),...K};return v.ch=C(v.th),v.at=(g,U)=>{let k=wn(3,9,g),tt=v.th+v.tw*(g-4)*k*.5+v.w*Math.sin(g*v.f+v.p)*k+v.w*.5*Math.sin(g*v.f2+v.p*2)*k,V=_i(g)+v.off*sn(.4,1,k)+v.w*.5*Math.sin(g*v.f2*.9+v.p)*k-v.off*0,pt=Math.cos(tt)*V,ot=Math.sin(tt)*V,St=wn(ee-13,ee-3.3,g);if(St>0){let Ct=t[v.ch],_t=1.16+v.r*1.1;pt=sn(pt,Ct[0]+Math.cos(v.phi)*_t,St),ot=sn(ot,Ct[1]+Math.sin(v.phi)*_t,St)}return U.set(pt,ot,g)},v},T=i?300:190,D=.9,I=ee-2.1,R=(K,v,g)=>S((U,k)=>K.at(sn(D,I,U),k),T,g,(U,k)=>K.r*sn(.28,1,wn(1,6,k))*(v===4?1+.035*Math.sin(k*2.3+K.sd*40)+.022*Math.sin(k*6.1+K.sd*90)-.07*Math.pow(Math.max(0,Math.sin(k*.83+K.sd*70)),24):1+.05*Math.sin(k*3.1+K.sd*50)+.04*Math.sin(k*9.7+K.sd*20)),v,K.sd);for(let K=0;K<9;K++){let v=w({th:(K+ue()*.5)/9*6.283+.3,off:-.05,r:.14+ue()*.1,w:.012});v.tw=0,R(v,4,i?28:18);for(let g=5+ue()*5;g<ee-4;g+=4+ue()*6){v.at(g,p);let U=p.x,k=p.y;m(U,k,g,v.r+.012,.034,4,v.sd,0,i?22:16),m(U,k,g+.085,v.r+.012,.034,4,v.sd,0,i?22:16)}}for(let K=0;K<7;K++)R(w({th:ue()*6.283,off:-.2-ue()*.1,r:.07+ue()*.07,w:.05}),1,i?30:18);let P=i?40:25;for(let K=0;K<P;K++){let v=ue()<.55,g=v?-1.57+(ue()-.5)*2.1:ue()*6.283;R(w({th:g,off:-.14-ue()*(v?.46:.28),r:.022+ue()*ue()*.06,w:v?.15:.09}),0,i?12:7)}let _=i?30:18;for(let K=0;K<_;K++){let v=6+K/_*(ee-24)+ue()*1.2,g=ue()<.72?.25+ue()*2.64:ue()*6.283,U=.026+ue()*.04,k=1.6+ue()*2.2,tt=.45+ue()*.5,V=(ue()-.5)*.7,pt=_i(v)-.08,ot=.55+ue()*.25,St=(Et,ie)=>{let Ot=v+k*(1-Math.pow(Et,1.6)*.25)*Et,At=_i(Ot)-.08,Kt=Et*Et,F=Math.cos(g+V*Et*.3)*sn(pt,At,Et),gt=Math.sin(g+V*Et*.3)*sn(pt,At,Et);F=sn(F,F*.72+V*.3,Kt),gt=gt-tt*Kt*(gt>0?1:-.5);let dt=Math.hypot(F,gt);return dt<ot&&(F*=ot/dt,gt*=ot/dt),ie.set(F,gt,Ot)};S(St,i?34:22,i?14:8,U,0,ue()),St(1,p),St(.97,x);let Ct=p.clone(),_t=p.clone().sub(x).normalize();n.push({p:Ct,d:_t});for(let Et=0;Et<(i?9:5);Et++){let ie=zn(ue()-.5,ue()-.5,ue()-.5).multiplyScalar(1.5),Ot=.1+ue()*.16;S((At,Kt)=>Kt.copy(Ct).addScaledVector(_t,Ot*At-.01).addScaledVector(ie,Ot*At*At*.9),5,4,At=>.0055*(1-At*.4),2,ue())}}for(let K=0;K<(i?22:12);K++){let v=7+ue()*(ee-26),g=1+ue()*2,U=.9+ue()*1.3,k=.9+ue()*1.3;S((tt,V)=>{let pt=v+g*tt,ot=_i(pt)-.12,St=sn(U,k,tt),Ct=Math.sin(St)*ot-Math.sin(Math.PI*tt)*(.25+g*.1);return V.set(Math.cos(St)*ot,Math.max(Ct,.56),pt)},24,i?7:5,.014+ue()*.026,0,ue())}S((K,v)=>v.set(0,0,sn(1,ee-2.15,K)),i?240:170,36,(K,v)=>sn(_i(v)+.22+.25*mh(v),1.08,wn(ee-3.3,ee-2.2,v)),3,0);for(let K=7;K<ee-13;K+=2.6+ue()*1.8)m(0,0,K,_i(K)+.17,.05,4,ue());let y=i?17:12;for(let K=0;K<y;K++){let v=Xr-7+K*14/(y-1),g=1.35+.95*Math.sin(Math.PI*K/(y-1)),U=(K%2?1:-1)*(.8+K*.19),k=[[-g,-g,g,-g],[g,-g,g,g],[g,g,-g,g],[-g,g,-g,-g]];for(let tt of[1,1.42])for(let V of k)S((pt,ot)=>ot.set(sn(V[0],V[2],pt)*tt*1.06,sn(V[1],V[3],pt)*tt,v),2,i?10:7,tt>1?.035:.062,4,ue(),U*(tt>1?-1:1));for(let tt of[[-1,-1],[1,-1],[1,1],[-1,1]])S((V,pt)=>pt.set(tt[0]*g*1.06*sn(1,1.9,V),tt[1]*g*sn(1,1.9,V),v),2,6,.028,4,ue(),U)}let E=[],B=(K,v,g,U=0,k=1)=>{let tt=zn(K,v,g);E.push({x:K,y:v,s:g,ext:U,pw:k,fl:ue()<.22,ph:ue()*9});let V=Math.hypot(K,v)||1,pt=K/V,ot=v/V;d(tt,.052,5,E.length-1),S((St,Ct)=>Ct.set(K+pt*sn(.05,.2,St),v+ot*sn(.05,.2,St),g),2,9,.035,4,ue(),U);for(let St of[-.05,0,.05])m(K,v,g+St,Math.sqrt(.085*.085-St*St),.005,4,0,U,14);S((St,Ct)=>Ct.set(K+Math.cos(St*6.283)*.085*pt,v+Math.cos(St*6.283)*.085*ot,g+Math.sin(St*6.283)*.085),14,4,.005,4,0)};{let K=0;for(let v=5.2;v<ee-14;v+=4.6+ue()*1.4,K++){let g=K%2?.75+ue()*.4:2+ue()*.5,U=Go(v)>.3?1.5:_i(v)-.36;B(Math.cos(g)*U,Math.sin(g)*U,v,0,Go(v)>.3?2.2:K?1:.4)}}E.push({x:0,y:0,s:ee+1.2,ext:0,pw:1.1,fl:!1,ph:0,day:1},{x:0,y:.2,s:ee-2.9,ext:0,pw:.26,fl:!1,ph:0,day:1});for(let K of t){m(K[0],K[1],ee-2.3,1.1,.13,4,ue(),0,56),m(K[0],K[1],ee-2.5,1,.045,4,ue(),0,48);for(let v=0;v<10;v++){let g=v/10*6.283;d(zn(K[0]+Math.cos(g)*1.12,K[1]+Math.sin(g)*.93,ee-2.44),.032,4,ue())}}let et=new un;et.setAttribute("position",new we(a.p,3)),et.setAttribute("normal",new we(a.n,3)),et.setAttribute("aT",new we(a.t,4)),et.setAttribute("aU",new we(a.u,2)),et.setIndex(a.i);let X=384,rt=1536,J=new Float32Array(X*rt);for(let K=0;K<a.p.length/3;K++){let v=a.t[K*4];if(v===3||v>4.5||v===2)continue;let g=a.p[K*3],U=a.p[K*3+1],k=a.p[K*3+2],tt=_i(k)+.22-Math.hypot(g,U);if(tt>.75||tt<-.2)continue;let V=Math.floor((Math.atan2(U,g)/6.28319+1)%1*X),pt=Math.floor(k/ee*rt);pt<0||pt>=rt||(J[pt*X+V]+=Math.exp(-Math.max(tt,0)*2.2))}let at=(K,v,g,U,k)=>{let tt=new Float32Array(K.length);for(let V=0;V<rt;V++)for(let pt=0;pt<X;pt++){let ot=0;for(let St=-k;St<=k;St++){let Ct=(pt+St*v+X)%X,_t=Math.min(rt-1,Math.max(0,V+St*g));ot+=K[_t*X+Ct]*(k+1-Math.abs(St))}tt[V*X+pt]=ot/((k+1)*(k+1))}return tt},j=at(at(J,1,0,0,4),0,1,0,7),mt=new Uint8Array(X*rt);for(let K=0;K<mt.length;K++)mt[K]=255*Math.exp(-j[K]*2.6);let It=new gi(mt,X,rt,zr,si);It.minFilter=It.magFilter=ln,It.wrapS=ms,It.needsUpdate=!0;let zt=(...K)=>{let v=new gi(new Uint8Array([...K,255]),1,1);return v.needsUpdate=!0,v},Zt={uMa:{value:zt(70,45,30)},uMn:{value:zt(128,128,170)},uCa:{value:zt(190,185,180)},uCn:{value:zt(128,128,140)},uOc:{value:It}},Xt=new Ni,re={n:0,t:[]};re.ok=Promise.all([["uMa","ma"],["uMn","mn"],["uCa","ca"],["uCn","cn"]].map(([K,v])=>new Promise(g=>Xt.load(v+".webp",U=>{U.wrapS=U.wrapT=ms,U.anisotropy=i?8:2,U.flipY=!1,U.colorSpace=Tn,U.needsUpdate=!0,Zt[K].value=U,re.t.push(U),re.n++,g()},void 0,()=>g())))),re.t.push(It,pc),Object.assign(Zt,r),Zt.uLp={value:zn()};let Se=i?6:4,$="uniform vec4 uL[6];uniform vec3 TU;",G=`layout(location=0) out highp vec4 gA;layout(location=1) out highp vec4 gB;
`,wt=new Ge({glslVersion:Zn,uniforms:Zt,side:mn,vertexShader:`attribute vec4 aT;attribute vec2 aU;varying vec3 vW,vN,vL;varying vec4 vT;varying vec2 vU;${dc}uniform vec3 uZp,uZd;uniform vec4 uZv;void main(){vec3 q=position;if(aT.x<.5||(aT.x>1.5&&aT.x<2.5))q+=(vec3(uZd.y,-uZd.x,0.)*.10+vec3(0.,.05,0.))*uZv.z*exp(-2.6*distance(q,uZp));bendIt(q,normal,aT.w,vW,vN);vL=position;vT=aT;vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:G+`varying vec3 vW,vN,vL;varying vec4 vT;varying vec2 vU;uniform float uT,uHead;uniform vec3 uEm,uFi,uHl;uniform vec4 uZ,uZv;uniform vec3 uZp;uniform vec3 uDir,uLp;uniform sampler2D uMa,uMn,uCa,uCn,uOc;${xn}${$}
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
  float aw=atan(vL.y,vL.x)/6.28319,oz=vL.z/${ee.toFixed(3)};bool sh=ty>2.5&&ty<3.5;if(sh)ao*=mix(.30,1.,texture2D(uOc,vec2(aw,oz)).r);
  vec3 amb=vec3(0.),dir=vec3(0.);float fr=f0+(1.-f0)*pow(1.-max(dot(N,V),0.),5.)*(1.-ro)*.8;
  for(int i=0;i<${Se};i++){vec3 l=uL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float p=uL[i].w/(.35+d2)*1.25;
   float so=1.;if(sh){vec3 ln=l-N0*dot(l,N0);float tz=dot(l,normalize(Bg+1e-6)),ta=dot(l,normalize(Tg+1e-6)),q=.16/max(dot(l,N0),.22);so=texture2D(uOc,vec2(aw+ta*q/(6.283*length(vL.xy)),oz+tz*q/${ee.toFixed(3)})).r;so=mix(.12,1.,so);}
   vec3 H=normalize(l+V);float F=f0+(1.-f0)*pow(1.-max(dot(V,H),0.),5.);
   dir+=TU*p*so*(al*max(dot(N,l),0.)*3.4+F*ggx(N,V,l,a)*6.*(f0>.3?al*1.8:vec3(1.)));amb+=TU*uL[i].w/(1.+d2*.42)*(al*.30*(.6+.4*dot(N,l)));
   vec3 rf=reflect(-V,N);float sp=smoothstep(.0,1.,dot(rf,l));amb+=TU*uL[i].w/(1.+d2*.30)*fr*(.10+.5*sp*sp)*(1.-ro*.7)*.55;}
  amb+=al*uFi*(.7+.3*N.y);
  // luz del corto: blanca, dura y de corto alcance; el cobre queda al rojo un momento
  if(uZ.w>.001){vec3 l=uZ.xyz-vW;float d2=dot(l,l);l/=sqrt(d2);float p=uZ.w/(.06+d2*1.1);dir+=vec3(.80,.90,1.)*p*(al*max(dot(N,l),0.)*3.4+(f0+.03)*ggx(N,V,l,max(a,.04))*6.);amb+=vec3(.80,.90,1.)*al*uZ.w*.16/(1.+d2);}
  if(ty>1.5&&ty<2.5)em+=vec3(1.,.28,.05)*uZv.w*7.*smoothstep(.34,.04,distance(vL,uZp));
  // linterna del visitante: suave y corrida del ojo, para que haga relieve
  vec3 hl=uLp-vW;float hd=length(hl);hl/=hd;float cone=smoothstep(.62,.99,dot(-hl,uDir));vec3 HL=uHl*cone/(.8+hd*hd*.30)*uHead;dir+=HL*(al*max(dot(N,hl),0.)*.95+fr*ggx(N,V,hl,max(a,.05))*2.2);
  vec3 qa=amb*ao,qb=dir*mix(ao,1.,.35);if(!(dot(qa,vec3(1.))<1e4))qa=vec3(0.);if(!(dot(qb,vec3(1.))<1e4))qb=vec3(0.);qb*=min(1.,5./max(max(qb.r,qb.g),max(qb.b,1e-3)));gA=vec4(min(qa,vec3(5.))+em,1.);gB=vec4(qb,1.);}`}),$t=new Fe(et,wt);$t.frustumCulled=!1,o.add($t);let Bt=new ts;Bt.setAttribute("position",new we([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),Bt.setIndex([0,1,2,0,2,3]);let _e=[],ce=[];E.forEach((K,v)=>{K.day||(_e.push(K.x,K.y,K.s),ce.push(.55*Math.sqrt(K.pw),0,v,K.ext))});let L=i?46:20;for(let K=0;K<L;K++){let v=8+K/L*(ee-13),g=_i(v)*(.45+ue()*.35),U=-1.57+(ue()-.5)*3.6;_e.push(Math.cos(U)*g,Math.sin(U)*g,v),ce.push(.7+ue()*.8+Go(v)*.8,1,ue()*20,0)}Bt.setAttribute("aP",new Di(new Float32Array(_e),3)),Bt.setAttribute("aQ",new Di(new Float32Array(ce),4)),Bt.instanceCount=_e.length/3;let ve=new Float32Array(32);r.uFl={value:ve};let Nt=new Fe(Bt,new Ge({glslVersion:Zn,uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,blending:Oi,blendSrc:ui,blendDst:ji,vertexShader:`attribute vec3 aP;attribute vec4 aQ;varying vec2 vU;varying vec4 vQ;varying vec3 vW;varying float vZ,vF;uniform float uFl[32];${dc}void main(){vec3 W,N;vec3 p=aP;float k=fract(uT*.045+aQ.z*.37);if(aQ.y>.5)p.y+=k*.9;bendIt(p,vec3(0,1,0),aQ.w,W,N);vW=W;
   vF=aQ.y>.5?sin(3.1416*k):uFl[int(mod(aQ.z,32.))];vec4 m=viewMatrix*vec4(W,1.);vZ=-m.z;m.xy+=position.xy*aQ.x*(aQ.y>.5?.7+k*.8:1.);if(aQ.y<.5)m.z+=.07;vU=position.xy;vQ=aQ;gl_Position=projectionMatrix*m;}`,fragmentShader:G+`varying vec2 vU;varying vec4 vQ;varying vec3 vW;varying float vZ,vF;uniform float uT,uDim;${xn}${$}void main(){if(uDim<.99)discard;float r=length(vU);if(r>1.)discard;
   if(vQ.y<.5){float g=pow(1.-r,3.4)*.42+pow(1.-r,14.)*.8;g*=vF*exp(-vZ*.05)*smoothstep(.3,1.4,vZ);gA=vec4(TU*g*.30,0.);gB=vec4(0.);return;}
   float n=fbm(vec3(vU*1.5+vQ.z,uT*.10+vQ.z));n=smoothstep(.34,.78,n)*smoothstep(1.,.25,r)*vF*smoothstep(.5,2.4,vZ)*exp(-vZ*.05);
   vec3 c=vec3(.012);for(int i=0;i<${Se};i++){float d=length(uL[i].xyz-vW);c+=TU*uL[i].w*.20/(1.+d*d*.9);}
   n*=smoothstep(.9,2.6,vZ);gA=vec4(c*.16*n,n*.20);gB=vec4(0.,0.,0.,n*.20);}`}));Nt.frustumCulled=!1,Nt.renderOrder=5,o.add(Nt);let Wt=yi(ee-2.4),Ht={uT:r.uT,uK:{value:0},TU:Mi.TU};{let K=new Dr(1.02,1.02,9,i?56:32,30,!0);K.rotateX(Math.PI/2),K.translate(0,0,-4.5);let v=new Fe(K,new Ge({glslVersion:Zn,side:Rn,uniforms:Ht,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:G+`varying vec3 vP;uniform float uT,uK;uniform vec3 TU;${xn}void main(){float d=-vP.z,a=atan(vP.y,vP.x);float g=fbm(vec3(cos(a)*3.,sin(a)*3.,d*1.4)),h=n3(vec3(cos(a)*16.,sin(a)*16.,d*6.)),m=smoothstep(.25,.85,g);vec3 al=mix(vec3(.034,.027,.022),vec3(.095,.050,.026),m)*(.75+.5*h);al*=.55+.45*smoothstep(0.,.10,abs(fract(d*.9)-.5)-.03);
   float l=.02+1.6*exp(-(9.-d)*.42)+3.*exp(-(9.-d)*1.3);float gl=pow(n3(vec3(a*9.,d*.6,2.)),3.)*exp(-(9.-d)*.5)*1.4;gA=vec4(TU*vec3(1.05,1.05,1.1)*(al*l*1.7+gl*.22),1.);gB=vec4(0.,0.,0.,1.);}`}));v.position.copy(Wt[0]),o.add(v);let g=new Fe(new _s(1.04,48),new Ge({glslVersion:Zn,uniforms:Ht,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:G+`varying vec2 v;uniform float uT;${xn}void main(){float h=-.18+.05*sin(v.x*3.);float n=fbm(vec3(v*vec2(1.8,2.6)-vec2(uT*.10,uT*.03),uT*.07));vec3 sky=mix(vec3(1.,.83,.58),vec3(.86,.76,.62),smoothstep(-.1,.9,v.y)),gr=mix(vec3(.50,.29,.13),vec3(.74,.50,.27),smoothstep(-1.,h,v.y));vec3 c=mix(gr,sky,smoothstep(-.02,.05,v.y-h));c=mix(c,vec3(1.,.85,.62),smoothstep(.30,.72,n)*smoothstep(.7,-.2,abs(v.y-h)));gA=vec4(vec3(.62,.95,.86)*1.7,1.);gB=vec4(0.,0.,0.,1.);}`}));g.position.copy(Wt[0]).addScaledVector(Wt[1],9),g.name="dk",v.name="me",o.add(g)}{let K=i?70:34,v=new ts;v.setAttribute("position",new we([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),v.setIndex([0,1,2,0,2,3]);let g=new Float32Array(K*4);for(let V=0;V<g.length;V++)g[V]=ue();v.setAttribute("aS",new Di(g,4)),v.instanceCount=K;let U={forceSinglePass:!0,glslVersion:Zn,uniforms:r,transparent:!0,depthWrite:!1,blending:Oi,blendSrc:ui,blendDst:ui,side:mn},k=new Fe(v,new Ge({...U,vertexShader:`attribute vec4 aS;varying vec3 vC;varying float vX;uniform vec3 uZp,uZd;uniform vec4 uZv;${dc}
   vec3 vuelo(float t,float piso){vec3 r=vec3(aS.x-.5,aS.y-.35,aS.z-.5)*2.;vec3 v=(uZd*.9+r*1.25)*(.5+1.9*aS.w*aS.w);float k=1.-exp(-1.6*t);vec3 p=uZp+v*k/1.6;float g=5.2,y=uZp.y+v.y*t*.8-.5*g*t*t;
    if(y<piso){float vy=v.y*.8,h=max(uZp.y-piso,.0),th=(vy+sqrt(vy*vy+2.*g*h))/g,b=(.25+.3*aS.x)*sqrt(vy*vy+2.*g*h),u=t-th;y=piso+max(0.,b*u-.5*g*u*u);}
    p.y=y;return p;}
   void main(){float t0=aS.x<.45?0.:aS.x<.75?.14:.30,t=uZv.x-t0-aS.y*.05,li=.35+.85*aS.z;if(t<0.||t>li){gl_Position=vec4(0.,0.,-9.,1.);vC=vec3(0.);vX=0.;return;}
    float piso=-uZv.y+.10*aS.w;vec3 a=vuelo(t,piso),b=vuelo(max(0.,t-.028),piso),A,B,N;bendIt(a,vec3(0,1,0),0.,A,N);bendIt(b,vec3(0,1,0),0.,B,N);
    vec4 p=projectionMatrix*viewMatrix*vec4(A,1.),q=projectionMatrix*viewMatrix*vec4(B,1.);if(p.w<.12||q.w<.12){gl_Position=vec4(0.,0.,-9.,1.);return;}
    float as=projectionMatrix[1][1]/projectionMatrix[0][0];vec2 e=(p.xy/p.w-q.xy/q.w)*vec2(as,1.);float L=length(e);e=L>1e-5?e/L:vec2(0.,1.);vec4 c=position.y>.5?p:q;float w=max(.0035*projectionMatrix[1][1]/c.w,.0016);
    c.xy+=(vec2(-e.y,e.x)*position.x*w+e*(position.y>.5?1.:-1.)*w)/vec2(as,1.)*c.w;gl_Position=c;vX=position.x;float f=1.-t/li;vC=mix(vec3(1.,.20,.03),vec3(1.,.78,.46),f*f)*f*(7.+16.*f)*(position.y>.5?1.:.35);}`,fragmentShader:G+"varying vec3 vC;varying float vX;void main(){gA=vec4(vC*(1.-vX*vX),0.);gB=vec4(0.);}"}));k.frustumCulled=!1,k.renderOrder=7;let tt=new Fe(new ii(2,2),new Ge({...U,vertexShader:"varying vec2 v;uniform vec4 uZ;void main(){v=position.xy;vec4 m=viewMatrix*vec4(uZ.xyz,1.);m.xy+=position.xy*.26;m.z+=.04;gl_Position=uZ.w>.001?projectionMatrix*m:vec4(0.,0.,-9.,1.);}",fragmentShader:G+`varying vec2 v;uniform vec4 uZ,uZv;${xn}void main(){float r=length(v);if(r>1.)discard;float k=floor(uZv.x*34.),e=0.;
    for(int i=0;i<3;i++){float f=float(i),an=h31(vec3(k,f,3.))*6.283,ln=.35+.5*h31(vec3(f,k,8.));vec2 d=vec2(cos(an),sin(an)),q=vec2(dot(v,d),dot(v,vec2(-d.y,d.x)));float x=q.x/ln,w=(n3(vec3(q.x*9.,k,f*7.))-.5)*.34+(n3(vec3(q.x*27.,k+3.,f))-.5)*.13;e+=smoothstep(.030,.0,abs(q.y-w*smoothstep(0.,.3,x)))*step(0.,x)*smoothstep(1.,.75,x);}
    gA=vec4(min(uZ.w,1.2)*(vec3(.62,.80,1.)*e*16.+vec3(.75,.88,1.)*(exp(-r*r*70.)*22.+exp(-r*r*9.)*.55*(1.-r))),0.);gB=vec4(0.);}`}));tt.frustumCulled=!1,tt.renderOrder=8,o.add(k,tt)}let le={t0:-9,nx:0,i:-1,p:[[0,.07,1]],on:null,f:null};function Gt(K,v,g){let U=v-le.t0;if(le.f!=null||!g&&v>le.nx&&U>1.2){let V=n.map((pt,ot)=>[pt.p.z-K,ot]).filter(([pt,ot])=>pt>1.7&&pt<7.5&&(le.f!=null||ot!==le.i));if(V.length){le.i=V[le.f!=null?0:Math.floor(Math.random()*Math.min(3,V.length))][1];let pt=n[le.i],ot=Math.random();s.copy(pt.p),r.uZd.value.copy(pt.d),r.uZv.value.y=_i(pt.p.z)-.12,le.p=le.f!=null||ot<.6?[[0,.07,1],[.14,.05,.6],[.3,.1,.85]]:[[0,.09,1],[.22,.06,.55]],le.f!=null?le.t0=v-le.f:(le.t0=v,le.on&&le.on(pt.p.z-K,le.p)),U=v-le.t0}else le.f!=null&&(U=9);le.nx=v+1.5+Math.random()*2.6}let k=0,tt=0;for(let[V,pt,ot]of le.p){let St=U-V;St>=0&&(k=Math.max(k,ot*(St<pt?1:Math.exp(-(St-pt)*38))),tt+=ot*Math.exp(-St*9)*Math.cos(St*38))}if(r.uZv.value.x=U,r.uZv.value.z=U<2?tt:0,r.uZv.value.w=U>=0&&U<2.5?Math.exp(-U*2.1):0,k>.004&&s.z-K>-1){let[V,pt]=dh(s.x,s.y,s.z,0,K,v),ot=yi(s.z);ot[0].addScaledVector(ot[2],V).addScaledVector(ot[3],pt),r.uZ.value.set(ot[0].x,ot[0].y,ot[0].z,k)}else r.uZ.value.w=0}let xe=E.map(()=>1);function We(K,v,g){r.uT.value=v,r.uS.value=K,Gt(K,v,g),E.forEach((k,tt)=>{let V=.94+.06*Math.sin(v*9+k.ph*7);if(k.fl){let pt=Math.sin(v*3.1+k.ph)+Math.sin(v*7.7+k.ph*3)+Math.sin(v*17.3);V*=pt>-1.1?1:.18}xe[tt]=V,ve[tt]=V*k.pw});let U=E.map((k,tt)=>[k,tt]).filter(([k])=>k.s>K-2.5).slice(0,Se);for(let k=0;k<6;k++){let tt=U[k];if(!tt){e[k].w=0;continue}let[V,pt]=tt;e[k].day=!!V.day;let[ot,St]=dh(V.x,V.y,V.s,V.ext,K,v),Ct=yi(V.s);Ct[0].addScaledVector(Ct[2],ot).addScaledVector(Ct[3],St),e[k].set(Ct[0].x,Ct[0].y,Ct[0].z,xe[pt]*V.pw*wn(-2.5,-1,V.s-K)*(V.day?V.s<ee?1-wn(ee-12,ee-6,K):1-wn(ee-7,ee-1.5,K):1)*(k===Se-1&&U.length>=Se?.6:1))}}return{group:o,dk:o.getObjectByName("dk"),me:o.getObjectByName("me"),TX:Zt,U:r,ev:le,update:We,L:e,lp:Zt.uLp.value,tx:re,tris:a.i.length/3}}var Je=-1.95,En=2,Zr=new H(0,-.04,-2.6),Qn=20,st=(i=0,t=0,e=0)=>new H(i,t,e),rn=(i,t,e)=>i+(t-i)*e;function yh(i,t){let e=77,n=()=>(e=e*16807%2147483647)/2147483647,s=b=>(n()-.5)*b,r={p:[],n:[],o:[],t:[],i:[],e:[]},o=null,a=0,c=0,l=st(),u=st(),f=new Ee,h=new Be,p=(b,z,W,Z,Q)=>{let ut=b.a,lt=b.f;Q[0]=ut*(Math.sin(W*5.1*lt+b.s)+.6*Math.sin(Z*7.3*lt+b.s*2.1+z*3)),Q[1]=ut*(Math.sin(z*4.3*lt+b.s*1.7)+.7*Math.sin(Z*6.1*lt+b.s*.6)),Q[2]=ut*.7*(Math.sin(z*6.7*lt+b.s*3)+Math.sin(W*5.9*lt+b.s*.9));for(let ht of b.d){let Ut=z-ht[0],Pt=W-ht[1],ft=Z-ht[2],Lt=ht[6]*Math.exp(-(Ut*Ut+Pt*Pt+ft*ft)/(ht[7]*ht[7]));Q[0]+=ht[3]*Lt,Q[1]+=ht[4]*Lt,Q[2]+=ht[5]*Lt}return Q},x=[0,0,0],S=[0,0,0],m=.008,d=(b,z,W,Z,Q,ut,lt,ht,Ut,Pt,ft,Lt)=>{if(o){let Yt=o;p(Yt,z,W,Z,x);let fe=[0,0,0];for(let Jt=0;Jt<3;Jt++)p(Yt,z+(Jt===0?m:0),W+(Jt===1?m:0),Z+(Jt===2?m:0),S),fe[Jt]=((S[0]-x[0])*Q+(S[1]-x[1])*ut+(S[2]-x[2])*lt*1)/m;z+=x[0],W+=x[1],Z+=x[2],Q-=fe[0],ut-=fe[1],lt-=fe[2]}r.e.push(a),l.set(z,W,Z).applyMatrix4(b),u.set(Q,ut,lt).transformDirection(b),r.p.push(l.x,l.y,l.z),r.n.push(u.x,u.y,u.z),r.o.push(ht,Ut,Pt),r.t.push(ft,Lt)},C=(b,z,W)=>{let Z=W?z:z-1;for(let Q=0;Q<b-1;Q++)for(let ut=0;ut<Z;ut++){let lt=c+Q*z+ut,ht=c+Q*z+(ut+1)%z,Ut=lt+z,Pt=ht+z;r.i.push(lt,ht,Ut,Ut,ht,Pt)}c+=b*z},w=i?5:3,T=(b,z,W)=>{let Z=[];for(let[lt,ht,Ut]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let Pt=0;Pt<=w;Pt++){let ft=(Ut+Pt/w)*Math.PI/2,Lt=Math.cos(ft),Yt=Math.sin(ft);Z.push([lt*(b-W)+Lt*W,ht*(z-W)+Yt*W,Lt,Yt,1])}let Q=[],ut=w+1;for(let lt=0;lt<4;lt++){for(let ft=0;ft<ut;ft++)Q.push(Z[lt*ut+ft]);let ht=Z[lt*ut+w],Ut=Z[(lt+1)%4*ut],Pt=D;for(let ft=1;ft<Pt;ft++){let Lt=ft/Pt;Q.push([rn(ht[0],Ut[0],Lt),rn(ht[1],Ut[1],Lt),ht[2],ht[3],Math.pow(Math.abs(2*Lt-1),5)])}}return Q},D=1;function I(b,z,W,Z,Q){D=o?5:1;let ut=[z[0]];for(let lt=1;lt<z.length;lt++){let ht=z[lt-1],Ut=z[lt],Pt=o&&Math.abs(Ut[0]-ht[0])>.1?4:1;for(let ft=1;ft<=Pt;ft++)ut.push(ft===Pt?Ut:Ut.map((Lt,Yt)=>rn(ht[Yt]||0,Lt||0,ft/Pt)))}for(let lt=0;lt<ut.length-1;lt++){let[ht,Ut,Pt,ft,Lt=0,Yt=0]=ut[lt],[fe,Jt,ae,pe,tn=0,Ke=0]=ut[lt+1],qe=T(Ut,Pt,ft),M=T(Jt,ae,pe),N=fe-ht;for(let[nt,it,q,bt]of[[qe,ht,Lt,Yt],[M,fe,tn,Ke]])nt.forEach((Dt,Vt)=>{let Rt=(Jt-Ut)*Math.abs(qe[Vt][2])+(ae-Pt)*Math.abs(qe[Vt][3]),qt=Math.hypot(N,Rt)||1;a=Math.max(qe[Vt][4]*.85,Math.abs(Rt)>1e-5&&Math.abs(Rt)<.06&&Math.abs(N)<.06?1:0);let se=qe[Vt][2]*N/qt,ne=qe[Vt][3]*N/qt,Te=Math.abs(N)<1e-6?1:-Rt/qt;d(b,Dt[0]+q,Dt[1]+bt,it,se,ne,Te,Dt[0]+q+Z*9,Dt[1]+bt+Z*5,it,W,Z)});C(2,qe.length,!0)}if(a=0,Q){let[lt,ht,Ut,Pt,ft=0,Lt=0]=ut[ut.length-1],Yt=T(ht,Ut,Pt);d(b,ft,Lt,lt,0,0,1,ft+Z*9,Lt+Z*5,lt,W,Z),Yt.forEach(fe=>d(b,fe[0]+ft,fe[1]+Lt,lt,0,0,1,fe[0]+ft+Z*9,fe[1]+Lt+Z*5,lt,W,Z));for(let fe=0;fe<Yt.length;fe++)r.i.push(c,c+1+fe,c+1+(fe+1)%Yt.length);c+=Yt.length+1}}let R=(b,z,W,Z,Q,ut,lt=.012)=>{let ht=Math.min(lt,z*.4,W*.4,Z*.4);I(b,[[-Z,0,0,0],[-Z,z-ht,W-ht,ht],[-Z+ht,z,W,ht],[Z-ht,z,W,ht],[Z,z-ht,W-ht,ht]],Q,ut,!0)},P=(b,z,W,Z=0,Q=0,ut=0)=>new Be().compose(st(b,z,W),new qn().setFromEuler(new Xn(Q,Z,ut,"YXZ")),st(1,1,1)),_=(b,z)=>b.clone().multiply(z);function y(b,z,W,Z,Q,ut){let lt=b.length>2?new ys(b,!1,"centripetal"):null,ht=st(),Ut=st(.2,.9,.3),Pt=st(),ft=st(),Lt=0,Yt=st(),fe=Math.max(1,Math.round(6.283*z/.42));for(let Jt=0;Jt<=Q;Jt++){let ae=Jt/Q;lt?(lt.getPoint(ae,ft),lt.getTangent(ae,ht)):(ft.lerpVectors(b[0],b[1],ae),ht.subVectors(b[1],b[0]).normalize()),Jt&&(Lt+=Yt.distanceTo(ft)),Yt.copy(ft),Ut.addScaledVector(ht,-Ut.dot(ht)).normalize(),Pt.crossVectors(ht,Ut);let pe=(Math.sin(Lt*5.3+Z*40)+.6*Math.sin(Lt*11.7+Z*70))*(W<2?Math.min(z*.35,.01):W===4?Math.min(z*.05,.004):0)*Math.min(1,Jt,Q-Jt),tn=z*(1+(W<2?.05*Math.sin(Lt*17+Z*30)+.05*Math.sin(Lt*3.1+Z*9):W===4?.018*Math.sin(Lt*4.7+Z*20)+.012*Math.sin(Lt*13+Z*5):0));ft.addScaledVector(Ut,pe).addScaledVector(Pt,pe*.7);for(let Ke=0;Ke<=ut;Ke++){let qe=Ke/ut*6.28319,M=Math.cos(qe),N=Math.sin(qe),nt=Ut.x*M+Pt.x*N,it=Ut.y*M+Pt.y*N,q=Ut.z*M+Pt.z*N;d(h,ft.x+nt*tn,ft.y+it*tn,ft.z+q*tn,nt,it,q,Ke/ut*fe*.42+Z*3,Lt,0,W,Z)}ft.copy(Yt)}C(Q+1,ut+1,!1)}let E=(b,z,W,Z,Q,ut=i?18:12)=>{let lt=Math.min(.006,W*.3);for(let[ht,Ut,Pt,ft]of[[0,z,W-lt,z],[W-lt,z,W,z-lt],[W,z-lt,W,0]]){let Lt=Pt-ht,Yt=ft-Ut,fe=Math.hypot(Lt,Yt);for(let[Jt,ae]of[[ht,Ut],[Pt,ft]])for(let pe=0;pe<=ut;pe++){let tn=pe/ut*6.28319,Ke=Math.cos(tn),qe=Math.sin(tn);d(b,Ke*ae,qe*ae,Jt,Ke*Lt/fe,qe*Lt/fe,-Yt/fe,Ke*ae+Q*4,qe*ae,Jt,Z,Q)}C(2,ut+1,!1)}},B=5.6,et=-8.6,X=(b,z,W,Z,Q,ut)=>{let lt=st().crossVectors(z,W).normalize();for(let ht=0;ht<=Q;ht++)for(let Ut=0;Ut<=Z;Ut++){let Pt=b.clone().addScaledVector(z,Ut/Z).addScaledVector(W,ht/Q);d(h,Pt.x,Pt.y,Pt.z,lt.x,lt.y,lt.z,Ut/Z*z.length(),ht/Q*W.length(),0,ut,ut*.07)}C(Q+1,Z+1,!1)};X(st(-B,Je,0),st(2*B,0,0),st(0,0,et),8,8,10),X(st(-B,En,et),st(2*B,0,0),st(0,0,-et),8,8,13),X(st(-B,Je,et),st(2*B,0,0),st(0,En-Je,0),8,4,3),X(st(-B,Je,0),st(0,0,et),st(0,En-Je,0),8,4,3),X(st(B,Je,et),st(0,0,-et),st(0,En-Je,0),8,4,3);for(let b=0;b<6;b++)for(let z of[-1,1])R(P(z*(B-.06),(Je+En)/2,-.5-b*1.6),.08,(En-Je)/2,.09,4,n());for(let b=0;b<5;b++)R(P(0,En-.07,-.8-b*1.8),B,.09,.06,4,n());let rt=(b,z,W,Z,Q=0,ut=0)=>{let lt=P(b,z,W,ut,Q);E(lt,Z*1.75,.022,4,n());for(let ht=0;ht<6;ht++)E(_(lt,P(Math.cos(ht*1.047)*Z*1.48,Math.sin(ht*1.047)*Z*1.48,.02)),.014,.016,4,n(),6)};for(let[b,z,W,Z,Q]of[[-4.35,1.62,.15,-7.7,1],[-3.95,1.72,.08,-8.2,0],[4.3,1.6,.17,-7.5,1],[3.85,1.74,.07,-8.1,0]]){let ut=Math.sign(b),lt=ut*(B-.2-(Q?0:.42)),ht=.3+W,Ut=n();y([st(b,z,0),st(b,z,Z+ht),st(b+ut*.02,z,Z+ht*.45),st(b+ut*ht*.4,z,Z+.03),st(rn(b,lt,.6),z,Z),st(lt-ut*.1,z-.02,Z),st(lt,z-.14,Z),st(lt,z-.6,Z),st(lt,Je,Z)],W,4,Ut,i?64:34,i?22:12),rt(b,z,-.005,W,0,Math.PI),rt(lt,Je+.005,Z,W,-Math.PI/2);for(let Pt=-1.1-n()*.5;Pt>Z+ht+.3;Pt-=1.5+n()*.5)y([st(b,z,Pt+.03),st(b,z,Pt-.03)],W+.012,4,n(),1,i?22:12),y([st(b,z+W,Pt),st(b,En,Pt)],.012,4,n(),1,6);for(let Pt of[-2.3-n(),-5.2-n()*.6])y([st(b,z,Pt),st(b,z,Pt-.05)],W*1.42,4,n(),1,i?22:12),y([st(b,z,Pt-.055),st(b,z,Pt-.105)],W*1.42,4,n(),1,i?22:12);if(Q){let ft=z-W-.2;y([st(b,z-W*.6,-3.9),st(b,ft,-3.9)],.028,4,n(),2,10);let Lt=[];for(let Yt=0;Yt<=20;Yt++)Lt.push(st(b+Math.cos(Yt*.31416)*.125,ft,-3.9+Math.sin(Yt*.31416)*.125));y(Lt,.014,8,.95,i?40:20,8);for(let Yt=0;Yt<4;Yt++)y([st(b,ft,-3.9),st(b+Math.cos(Yt*1.5708)*.12,ft,-3.9+Math.sin(Yt*1.5708)*.12)],.009,8,.95,1,6)}}let J=st(0,0,-2.1),at=5,j=[],mt={p:[],u:[],i:[],n:[],r:[]},It=0,zt=[{p:"cliff",u:0,y:-1,sw:1.2,A:1.85,st:0},{p:"pancho",u:-2.27,y:-1,sw:.83,A:1.778,st:1},{p:"delirio",u:2.27,y:-1,sw:.79,A:1.4556,st:2},{p:"medusa",u:-2.27,y:.26,sw:.8,A:1.778,st:3},{p:"outer",u:2.27,y:.36,sw:.84,A:2.382,st:4},{p:"bkw",u:-.665,y:.64,sw:.575,A:1.778,st:5},{p:"viaje",u:3.9,y:-.98,sw:.57,A:1.778},{p:"iniciados",u:.665,y:.64,sw:.555,A:2.389},{p:"nafnaf",u:-.86,y:-1.655,sw:.375,A:1.778},{p:"dux",u:.86,y:-1.655,sw:.375,A:1.778},{p:"virginia",u:0,y:-1.655,sw:.375,A:1.778},{p:"perfil",u:3.9,y:-.16,sw:.5,A:1.778},{p:"alicia",u:-3.9,y:-.1,sw:.5,A:1.778},{p:"perro",u:1.82,y:-1.655,sw:.36,A:1.778},{p:"sur",u:-2.72,y:-1.655,sw:.37,A:1.778},{p:"flow",u:-1.82,y:-1.655,sw:.36,A:1.778},{p:"club57",u:2.72,y:-1.655,sw:.37,A:1.778},{c:0,u:-3.9,y:-.98,sw:.54,A:1.778},{c:1,u:-3.9,y:.66,sw:.44,A:1.778},{c:2,u:3.9,y:.62,sw:.44,A:1.778}],Zt={p:[],u:[],i:[]};zt.forEach((b,z)=>{let W=n(),Z=b.st??-1,Q=Z>=0,ut=!0,lt=b.sw,ht=lt/b.A,Ut=Q?[.05,.085,.036,.05,.05,.036][Z]:.024,Pt=Q?[.17,.16,.125,.125,.125,.115][Z]:.082,ft=lt+Ut,Lt=(ht*2+Ut+Pt)/2,Yt=0,fe=(Pt-Ut)/2,Jt=!Q&&n()<.4?.008+n()*.015:0,ae=Z===0?.07:0,pe=-Lt+Pt*.5,tn=b.u/at+(Q?0:s(.006)),Ke=b.y+.028+Lt+Jt+ae,qe=Ke>.3?.07:Ke<-1?-.07:0,M=at+(Q?-.1:s(.08)),N=P(J.x+Math.sin(tn)*M,Ke,J.z-Math.cos(tn)*M,-tn+s(Q?.02:.06),qe,s(Q?.003:.01)),nt=Math.min(ft*1.1,.8);if(Jt)for(let Mt of[-.55,.5])R(_(N,P(Mt*ft,-Lt-Jt*.5,-.1-n()*.06,s(.5))),.055,Jt*.5+.002,.1,14,n(),.003);o={a:.0022*Math.min(ft,.8),f:1,s:n()*60,d:[]};for(let Mt=0;Mt<3;Mt++){let Ft=n()<.5?-1:1,be=n()<.65?1:-1;o.d.push([Ft*ft*(.85+n()*.15),be*Lt*(.9+n()*.1),-.12-n()*.25,-Ft*(.4+n()*.6),-be*(.4+n()*.6),-n()*.5,.006+n()*.014,.07+n()*.07])}let[it,q,bt,Dt]=Q?[[6,.88,.03,44],[17,.3,.13,34],[19,.2,.022,60],[12,.4,.016,60],[16,.5,.036,50],[19,.3,.018,60]][Z]:[6,W,.026,40],Vt=.016;I(N,[[-nt*1.05,0,0,0],[-nt*1.05,ft*.42,Lt*.46,.05],[-nt*.62,ft*(Q&&Z!==1?.92:.6),Lt*(Q&&Z!==1?.92:.64),.05],[-nt*.46,ft*.97,Lt*.97,Math.max(.03,bt)],[-.03,ft,Lt,bt],[0,ft-.016,Lt-.016,Math.max(.01,bt-.006)],[0,lt+.012,ht+.012,Vt,Yt,fe]],it,q),I(N,[[0,lt+.012,ht+.012,Vt,Yt,fe],[-.012,lt+.003,ht+.003,Vt-.004,Yt,fe],[-.03,lt,ht,Vt-.006,Yt,fe]],7,W),o=null;let Rt=(Mt,Ft,be,hn,Ze=8,Vn=n())=>{E(_(N,P(Mt,Ft,.002)),be,hn,Ze,Vn),E(_(N,P(Mt,Ft,.002+hn)),be*.35,.003,7,Vn)},qt=(Mt,Ft,be)=>R(_(N,P(Mt,Ft,.006)),.0065,.0065,.004,9,be,.002);if(Z===0){for(let Mt of[-1,1]){R(_(N,P(Mt*ft*.7,pe,.002)),ft*.255,Pt*.34,.006,15,.4,.004);for(let Ft=-5;Ft<=5;Ft++)R(_(N,P(Mt*ft*.7+Ft*ft*.046,pe,.009)),.0045,Pt*.34,.004,6,.86,.002)}Rt(ft*.36,pe,.044,.04,18,.3),Rt(ft*.36,pe,.024,.065,8,.1),Rt(ft*.265,pe,.02,.04,18,.6),R(_(N,P(0,pe+Pt*.43,.002)),ft*.95,.004,.005,18,.5,.002);for(let Mt of[-1,1])for(let Ft of[-.1,-nt*.8])y([st(Mt*(ft-.16),-Lt,Ft).applyMatrix4(N),st(Mt*(ft-.11),-Lt-ae,Ft+(Ft>-.2?.02:-.02)).applyMatrix4(N)],.022,6,.88,1,10)}else if(Z===1){let Mt=ft*.74;E(_(N,P(Mt,pe,.001)),.066,.012,18,.3,i?28:16),Rt(Mt,pe,.044,.026,7,.1),Rt(Mt,pe,.014,.042,18,.4);for(let Ft=0;Ft<12;Ft++){let be=Ft*.5236;R(_(N,P(Mt+Math.cos(be)*.055,pe+Math.sin(be)*.055,.0145,0,0,be)),.006,.002,.0015,14,.8,.001)}Rt(ft*.54,pe,.026,.038,17,.5),Rt(ft*.43,pe,.026,.038,17,.6);for(let Ft=0;Ft<4;Ft++)R(_(N,P(ft*.12,pe+.036-Ft*.024,.002)),ft*.17,.0055,.004,7,W,.002);R(_(N,P(0,fe-ht-.022,.003)),lt*.98,.0035,.005,18,.4,.002)}else if(Z===2){R(_(N,P(ft*.3,pe,.002)),ft*.62,Pt*.3,.005,12,.5,.003);for(let Mt=0;Mt<10;Mt++)R(_(N,P(ft*(-.1+Mt*.062),pe,.009)),.017,.014,.007,Mt===3?9:8,Mt===3?.2:.1,.002);Rt(ft*.66,pe,.022,.026,8,.1),Rt(ft*.78,pe,.022,.026,8,.1),qt(ft*.87,pe,.9)}else if(Z===3){for(let Mt of[-1,1]){R(_(N,P(Mt*(ft+.026),0,-.02)),.028,Lt*.97,.009,12,.45,.003);for(let Ft of[-.84,-.28,.28,.84])E(_(N,P(Mt*(ft+.03),Ft*Lt,-.011)),.01,.01,4,n(),6)}for(let Mt=0;Mt<10;Mt++)R(_(N,P(ft*(-.02+Mt*.062),pe,.006)),.018,.013,.008,Mt===2||Mt===6?9:8,Mt===2?.2:Mt===6?.6:.1,.002);for(let Mt=0;Mt<4;Mt++)Rt(ft*(.66+Mt*.085),pe,.017,.024,8,.1);R(_(N,P(0,Lt-Ut*.5,.004)),.06,.008,.007,9,.9,.002)}else if(Z===4){for(let Mt of[-1,1])for(let Ft of[-1,1])R(_(N,P(Mt*(ft-.028),Ft*(Lt-.028),-.055)),.04,.04,.07,4,n(),.008);R(_(N,P(0,Lt+.004,.04)),lt+.03,.006,.065,16,.5,.002),Rt(ft*.3,pe,.03,.035,8,.1),Rt(ft*.42,pe,.021,.032,8,.1),Rt(ft*.52,pe,.021,.032,8,.95);for(let Mt=0;Mt<4;Mt++){let Ft=ft*(.64+Mt*.058);E(_(N,P(Ft,pe,.002)),.009,.01,4,.2),y([st(Ft,pe,.012),st(Ft,pe+.013,.04)].map(be=>be.applyMatrix4(N)),.0042,4,.2,1,6)}qt(ft*.885,pe,.1)}else if(Z===5){for(let Mt of[fe-ht-.022,fe+ht+.02])R(_(N,P(0,Mt,.003)),lt+.012,.0045,.005,19,.9,.002);for(let Mt=0;Mt<12;Mt++)R(_(N,P(ft*(.1+Mt*.032),pe,.002)),.0042,Pt*.26,.004,7,.2,.001);Rt(ft*.62,pe,.024,.032,19,.9),Rt(ft*.76,pe,.024,.032,8,.1),qt(ft*.88,pe,.9)}else{for(let Mt=0;Mt<3;Mt++)Rt(ft*(.58+Mt*.12),pe,.015,.022,8,n());for(let Mt=0;Mt<4;Mt++)R(_(N,P(ft*(.22+Mt*.075),pe,.004)),.011,.009,.006,Mt===1?9:8,n(),.002);qt(ft*.93,pe,n())}if(Z<1||Z>1)for(let[Mt,Ft]of[[-1,1],[1,1],[-1,-1],[1,-1]])Z!==4&&n()<.85&&E(_(N,P(Mt*(ft-Ut*.45),Ft*(Lt-Ut*.45),-.002,0,0,n()*3)),Math.min(.009,Ut*.3),.006,4,n(),8);for(let Mt=0;Mt<9;Mt++)R(_(N,P(-ft*.5+Mt*ft*.125,Lt*.985,-.24)),ft*.018,.006,.11,7,W,.002);let se=i?18:10,ne=i?14:8,Te=.006,Re=st(0,0,1).transformDirection(N),Ve=st(1,0,0).transformDirection(N),ze=st(Yt,fe,0).applyMatrix4(N);for(let Mt=0;Mt<=ne;Mt++)for(let Ft=0;Ft<=se;Ft++){let be=Ft/se*2-1,hn=Mt/ne*2-1,Ze=-.026+Te*(1-.55*be*be-.45*hn*hn);l.set(Yt+be*lt,fe+hn*ht,Ze).applyMatrix4(N),mt.p.push(l.x,l.y,l.z),mt.u.push(be,hn,z,lt/ht),mt.r.push(Dt),u.set(be*.9*Te/lt,hn*.75*Te/ht,1).normalize().transformDirection(N),mt.n.push(u.x,u.y,u.z)}for(let Mt=0;Mt<ne;Mt++)for(let Ft=0;Ft<se;Ft++){let be=It+Mt*(se+1)+Ft;mt.i.push(be,be+1,be+se+1,be+se+1,be+1,be+se+2)}It+=(se+1)*(ne+1);let De=b.p?t.findIndex(Mt=>Mt.k===b.p):-1,he=b.p?{pr:De}:{cam:b.c};if(De>=0){let Mt=Math.min(Pt*.4,.052),Ft=Mt/.15*(Q?1:.94),be=-ft+Ut+Ft*(Z===0?1.62:1)+(Z===0?0:.01),hn=_(N,P(Z===0?-ft*.08:be,pe,.011,0,0,s(.022))),Ze=Zt.p.length/3;for(let[Vn,jt]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.set(Vn*Ft,jt*Mt,0).applyMatrix4(hn),Zt.p.push(l.x,l.y,l.z),Zt.u.push(Vn*.5+.5,(De+.5-jt*.5)/t.length);Zt.i.push(Ze,Ze+1,Ze+2,Ze,Ze+2,Ze+3)}b.k=Q?0:1,j.push({c:ze,n:Re,x:Ve,y:st().crossVectors(Re,Ve),hw:lt,hh:ht,id:he,a:tn,M:N,w:ft,h:Lt,d:nt,k:b.k,B:ut})});let Xt=(b,z,W)=>st(J.x+Math.sin(b)*z,W,J.z-Math.cos(b)*z),re=Math.PI/180,Se=(b,z,W)=>{let Z=Math.max(1,Math.round((z-b)/.5));for(let Q of[at-.02,at+.58])for(let ut=0;ut<Z;ut++){let lt=ht=>Xt(rn(b,z,ht/Z)/at,Q,W-.012*Math.sin(ht/Z*3.14)+0);y([lt(ut),lt(ut+1)],.026,4,.52+b*.01,2,i?10:6)}for(let Q=1;Q<Z*2;Q++){let ut=rn(b,z,Q/(Z*2))/at;y([Xt(ut,at-.02,W),Xt(ut,at+.58,W)],.012,4,n(),1,6)}},$=[-4.58,-3.25,-1.315,1.315,3.25,4.58];for(let b of $)for(let z of[at-.02,at+.6]){y([Xt(b/at,z,Je),Xt(b/at,z,z>at?En:1.5)],.03,4,n(),6,i?10:6);for(let W=Je+.25;W<1.45;W+=.22)E(P(Xt(b/at,z,0).x,W,Xt(b/at,z,0).z,-b/at),.009,.034,7,.2,6)}for(let b=0;b<$.length-1;b++){let z=[...new Set(zt.filter(W=>W.u>$[b]&&W.u<$[b+1]).map(W=>W.y))];for(let W of z)Se($[b],$[b+1],W);y([Xt($[b]/at,at+.6,Je+.3),Xt($[b+1]/at,at+.6,1.2)],.012,4,n(),3,6)}let G=1.64,wt=-.8,$t=at+.4,Bt=J.z-Math.sqrt($t*$t-wt*wt),_e=Math.asin(wt/$t);for(let b of[-.27,.27])R(P(wt+b,G+.035,(Bt-.35)/2,0,0,s(.02)),.01,.05,Math.abs(Bt+.35)/2,4,n(),.004);for(let b=-.45;b>Bt+.1;b-=.34)y([st(wt-.27,G+s(.004),b+s(.02)),st(wt+.27,G+s(.004),b+s(.02))],.011,4,n(),1,6);{let b=[[],[]];for(let z=-56;z<=56;z+=6)[-.22,.22].forEach((W,Z)=>b[Z].push(Xt(z*re,$t+W,G+.03)));for(let z of b)for(let W=0;W<z.length-1;W++)y([z[W],z[W+1]],.016,4,.37,1,6);for(let z=-60;z<=60;z+=3.6)y([Xt(z*re,$t-.22,G),Xt(z*re,$t+.22,G)],.01,4,n(),1,6)}for(let b=-1;b>Bt;b-=1.55)for(let z of[-.27,.27])y([st(wt+z,G+.05,b),st(wt+z+s(.02),En,b)],.008,4,n(),1,6);for(let b=-52;b<=52;b+=17.3)for(let z of[-.22,.22])y([Xt(b*re,$t+z,G),Xt(b*re,$t+z,En)],.008,4,n(),1,6);j.forEach((b,z)=>{let W=i?3:2;for(let Z=0;Z<W;Z++){let Q=Z===0?.03+n()*.026:.012+n()*n()*.02,ut=Z===0&&n()<.4?1:0,lt=s(.42),ht=Q+n()*.085,Ut=1.571+(n()-.3)*1.9,Pt=1.1+n()*.1,ft=st(Math.cos(Ut)*Pt,Math.sin(Ut)*Pt,-.02),Lt=st(s(.35)*b.w,(n()-.3)*.4*b.h,-b.d*1.03).applyMatrix4(b.M),Yt=n()<.16,fe=[st(ft.x*.92,ft.y*.92,.5),ft,st(rn(ft.x,wt+lt,.45),rn(ft.y,G,.6)+.1,-.22),st(wt+lt*.95,G+ht,-.62)];for(let M=-1.35;M>Bt+.9;M-=.8)fe.push(st(wt+lt+s(.05),G+ht+(Yt&&n()<.4?-.16-n()*.12:s(.012)),M));let Jt=b.a+s(.07),ae=Math.sign(Jt-_e)||1,pe=$t+lt*.8;fe.push(st(wt+lt*.7+ae*.04,G+ht,Bt+.42));let tn=.17;for(let M=_e+ae*.1;ae*(Jt-M)>.05;M+=ae*tn)fe.push(Xt(M,pe+s(.03),G+ht+s(.012)));let Ke=Xt(Jt,$t+.3,G+.05+ht*.5);fe.push(Ke,st(rn(Ke.x,Lt.x,.35)+s(.05),rn(G,Lt.y,.5),rn(Ke.z,Lt.z,.3)-.1),st(Lt.x,Lt.y-.02,Lt.z).addScaledVector(b.n,-.16),Lt.clone().addScaledVector(b.n,-.06)),y(fe,Q,ut,n(),i?Math.min(130,fe.length*9):fe.length*4,i?10:6);let qe=new Be().lookAt(st(),b.n,st(0,1,0)).setPosition(Lt.clone().addScaledVector(b.n,-.075));E(_(qe,P(0,0,-.085)),Q*1.45+.006,.085,8,.2,10)}});for(let b=-1;b>Bt+.4;b-=.95+n()*.4){let z=.2+n()*.05,W=wt+s(.08);y([st(W-z,G+.012,b),st(W-z*.9,G+.13,b+.01),st(W,G+.175,b),st(W+z*.9,G+.13,b-.01),st(W+z,G+.012,b),st(W,G-.012,b),st(W-z,G+.012,b)],.0065,8,n()<.3?.95:.2,24,5)}let ce=st(B-.1,.28,-3.3);{let b=P(ce.x,ce.y,ce.z,-Math.PI/2);o={a:.003,f:1.2,s:8,d:[[.25,.3,.06,-.5,-.5,-.6,.02,.1]]},R(b,.3,.44,.085,12,.31,.012),o=null,R(_(b,P(0,.02,.088)),.255,.375,.01,4,.52,.008),E(_(b,P(.2,-.05,.095)),.026,.035,8,.2);for(let z=0;z<4;z++)R(_(b,P(-.15+z*.06,.31,.099)),.012,.012,.006,9,[.2,.6,.6,.1][z],.003);for(let z of[-.28,.28])for(let W of[-.262,.262])E(_(b,P(W,z,.09)),.012,.022,4,n(),6)}let L=(b,z=.019)=>{let W=[];b.forEach((Q,ut)=>{if(ut===0||ut===b.length-1){W.push(Q);return}let lt=b[ut-1].clone().sub(Q).normalize(),ht=b[ut+1].clone().sub(Q).normalize();W.push(Q.clone().addScaledVector(lt,.09),Q.clone().addScaledVector(lt,.035).addScaledVector(ht,.035),Q.clone().addScaledVector(ht,.09))});let Z=W.length;for(let Q=0;Q<Z-1;Q++)if(W[Q].distanceTo(W[Q+1])>.14){y([W[Q],W[Q+1]],z,4,.61,Math.max(1,Math.round(W[Q].distanceTo(W[Q+1])*3)),i?10:6);let ut=Math.floor(W[Q].distanceTo(W[Q+1])/.9);for(let lt=1;lt<=ut;lt++){let ht=st().lerpVectors(W[Q],W[Q+1],lt/(ut+1)),Ut=st().subVectors(W[Q+1],W[Q]).normalize().multiplyScalar(.012);y([ht.clone().sub(Ut),ht.clone().add(Ut)],z+.007,4,n(),1,8)}}for(let Q=1;Q<b.length-1;Q++)y(W.slice(1+(Q-1)*3,4+(Q-1)*3),z+.004,4,.44,8,i?10:6)},ve=[[-1.95,-3.1,.07],[1.95,-3.5,-.06],[.62,-5.7,1.53]],Nt=En-.045;L([st(ce.x+.02,ce.y+.44,ce.z),st(ce.x+.02,Nt,ce.z),st(ve[1][0],Nt,ve[1][1]+.2),st(ve[1][0],En-.16,ve[1][1]+.2)]),L([st(ce.x+.02,ce.y+.44,ce.z-.07),st(ce.x+.02,Nt-.01,ce.z-.07),st(ve[0][0],Nt-.01,ce.z-.07),st(ve[0][0],En-.16,ce.z-.07)]),L([st(ce.x+.02,ce.y+.44,ce.z+.07),st(ce.x+.02,Nt-.02,ce.z+.07),st(3.1,Nt-.02,ce.z+.07),st(3.1,Nt-.02,ve[2][1]),st(ve[2][0]+.7,Nt-.02,ve[2][1]),st(ve[2][0]+.7,En-.16,ve[2][1])]),L([st(ve[0][0]-.2,En-.2,-3),st(ve[0][0]-.5,Nt,-3),st(-B+.06,Nt,-3),st(-B+.06,1.25,-3),st(-B+.06,1.25,-2.76)],.016);let Wt=[-.66,-.02,.62].map((b,z)=>{let W=Xt(b,at-.55,Je+.075),Z=P(W.x,W.y,W.z,-b+s(.5));o={a:.002,f:2,s:z*9,d:[]},R(Z,.21,.072,.1,z===1?6:12,[.2,.5,.9][z],.012),o=null;for(let Q=0;Q<5;Q++)E(_(Z,P(-.15+Q*.075,.004,.098)),.023,.012,7,.2,10);return R(_(Z,P(.16,.073,.05)),.018,.006,.012,9,.8,.003),{q:W,M:Z,a:b}}),Ht=(b,z,W,Z)=>{let Q=b.map((ut,lt)=>lt<1||lt>b.length-2?ut:st(ut.x,Je+z*.98,ut.z));y(Q,z,W,Z,i?Q.length*10:Q.length*5,i?10:6)};{let b=st(ce.x+.02,ce.y-.44,ce.z);L([b,st(ce.x+.02,Je+.14,ce.z),st(ce.x-.12,Je+.14,ce.z)],.026);let z=st(ce.x-.12,Je+.14,ce.z),W=Wt.slice().reverse(),Z=z;W.forEach((Q,ut)=>{let lt=st(.205,-.01,.02).applyMatrix4(Q.M),ht=st(.36,0,.05).applyMatrix4(Q.M);Ht([Z,st(rn(Z.x,ht.x,.12),0,rn(Z.z,ht.z,.1)+.12),st(rn(Z.x,ht.x,.45)+s(.2),0,rn(Z.z,ht.z,.5)+.28+s(.2)),ht,lt],.026,0,.08+ut*.01),Z=st(-.205,-.01,0).applyMatrix4(Q.M)})}for(let b=0;b<(i?11:7);b++){let z=Wt[b%3],W=-1.571+(b/(i?10:6)-.5)*1.9+s(.12),Z=st(Math.cos(W)*1.14,Math.sin(W)*1.14,-.02),Q=.017+n()*.02,ut=b%5,lt=st(-.15+ut*.075,.004,.11).applyMatrix4(z.M),ht=st(-.15+ut*.075+s(.04),0,.34+n()*.1).applyMatrix4(z.M),Ut=Z.x*1.35+s(.3),Pt=s(1.3);Ht([st(Z.x*.9,Z.y*.9,.5),Z,st(Z.x*1.12,0,-.42),st(Ut,0,-1),st(rn(Ut,ht.x,.3)+Pt*.6,0,rn(-1,ht.z,.33)),st(rn(Ut,ht.x,.62)+Pt,0,rn(-1,ht.z,.62)+s(.3)),st(rn(Ut,ht.x,.88)+Pt*.25,0,rn(-1,ht.z,.88)),ht,lt],Q,b%4===2?1:0,n())}Wt.forEach((b,z)=>{for(let W=0;W<(i?5:3);W++){let Z=b.a+(W-2)*.115+s(.04),Q=st(-.15+W*.075,.072,-.02).applyMatrix4(b.M),ut=Xt(Z,at+.3,Je+.02),lt=Xt(Z+s(.06),at+.7,Je+.45);y([Q,st(Q.x,Q.y+.07,Q.z),st(rn(Q.x,ut.x,.4),Je+.07,rn(Q.z,ut.z,.4)),st(ut.x,Je+.012,ut.z),lt,Xt(Z,at+.74,-.9)],.01,0,.3,i?34:18,6)}});{let b=Xt(.2,at-.66,Je),z=[];for(let Z=0;Z<=24;Z++)z.push(st(b.x+Math.cos(Z*.2618)*.052,b.y+.022,b.z+Math.sin(Z*.2618)*.052));for(let[Z,Q]of[[0,.018],[.014,.016],[-.008,.018]])y(z.map(ut=>st(ut.x,ut.y+Z,ut.z)),Q,14,.8,i?40:24,8);let W=st(b.x-.22,Je+.013,b.z+.06);y([W,st(W.x+.13,W.y,W.z+.05)],.012,8,.1,1,10),y([st(W.x+.13,W.y,W.z+.05),st(W.x+.17,W.y,W.z+.066)],.0135,8,.95,1,10);for(let Z=0;Z<(i?46:20);Z++){let Q=s(7),ut=-.8-n()*5.2,lt=Je;n()<.6?E(P(Q,lt,ut,n()*6,-Math.PI/2+s(.3)),.01+n()*.008,.01+n()*.02,4,n(),6):R(P(Q,lt+.003,ut,n()*6),.012+n()*.03,.0015,.008+n()*.02,14,n(),.001)}}for(let[b,z,W]of[[1.1,.1,-.04],[1.26,.035,-.02]]){let Z=[];for(let Q=0;Q<=48;Q++)Z.push(st(Math.cos(Q/48*6.28319)*b,Math.sin(Q/48*6.28319)*b,W));y(Z,z,4,n(),i?72:40,12)}{let b=P(-5.5,1.25,-2.6,Math.PI/2);E(b,.15,.07,4,.4),E(_(b,P(0,0,.07)),.085,.16,11,.9);for(let z=0;z<4;z++)y([st(.12*Math.cos(z*1.571),.12*Math.sin(z*1.571),.06).applyMatrix4(b),st(.11*Math.cos(z*1.571),.11*Math.sin(z*1.571),.22).applyMatrix4(b),st(0,0,.27).applyMatrix4(b)],.007,4,.3,8,6)}let le=[];ve.forEach(([b,z,W],Z)=>{let Q=P(b,En-.2,z,W,0,s(.03));o={a:.004,f:1.1,s:Z*7,d:[[.2,0,.6,-.4,.5,0,.025,.12]]},R(Q,.26,.05,.86,12,n()),o=null;for(let ut of[-.6,.6])for(let lt of[-.2,.2])y([st(lt,.04,ut).applyMatrix4(Q),st(lt,.205,ut).applyMatrix4(Q)],.007,4,.4,1,6);R(_(Q,P(0,-.045,0)),.22,.012,.8,7,n(),.004);for(let ut of[-.1,.1]){let lt=[st(ut,-.085,-.76).applyMatrix4(Q),st(ut,-.085,.76).applyMatrix4(Q)];y(lt,.03,11,Z*.1,2,10)}for(let ut=-6;ut<=6;ut++)y([st(-.24,-.145,ut*.125).applyMatrix4(Q),st(.24,-.145,ut*.125).applyMatrix4(Q)],.005,4,.3,1,5);for(let ut of[-.24,-.08,.08,.24])y([st(ut,-.145,-.8).applyMatrix4(Q),st(ut,-.145,.8).applyMatrix4(Q)],.005,4,.3,1,5);for(let ut of[-.45,.45])le.push({p:st(0,-.12,ut).applyMatrix4(Q),i:Z,w:Z===2?.42:.72})});let Gt=le.map(b=>{let z=new Pe(b.p.x,b.p.y,b.p.z,b.w);return z.day=!0,z}),xe=j.map(()=>st()),We=[1,1,1],K={uT:{value:0},uRL:{value:le.map(b=>new Pe(b.p.x,b.p.y,b.p.z,b.w))},uLz:{value:new H(1,1,1)},uSp:{value:j.map(b=>b.c)},uSn:{value:j.map(b=>b.n)},uSx:{value:j.map(b=>new Pe(b.x.x,b.x.y,b.x.z,b.hw))},uSh:{value:j.map(b=>b.hh)},uSc:{value:xe},uMa:{value:null},uMn:{value:null},uCa:{value:null},uCn:{value:null},uHl:Mi.uHl,uLp:{value:st()},uDir:{value:st(0,0,-1)},uOr:{value:st()},uAt:{value:null},uFe:{value:null},uTa:{value:null},uFoc:{value:-1},uHov:{value:-1},uFk:{value:0},uRj:{value:new Pe(-4.9,1.25,-2.6,2.6)},uCh:{value:j.map(()=>0)},uKi:{value:j.map(b=>b.id.cam!=null?-1-b.id.cam:Math.max(0,b.id.pr))},uVl:{value:j.map(b=>b.id.pr>=0?t[b.id.pr].v??-1:-1)},uVr:{value:[[0,0,2],[896,0,2],[1792,0,2],[0,504,2],[896,504,2],[1792,504,1],[2240,504,1],[1792,756,1],[2240,756,1],[0,1008,1],[448,1008,1],[896,1008,1],[1344,1008,1]].map(([b,z,W])=>new Pe(b/2688,z/1260,448*W/2688,252*W/1260))},uVp:{value:new Ae(1.5/2688,1.5/1260)},uVi:{value:null},uHd:{value:null},uHf:{value:0},uSel:{value:-1},uSk:{value:0}},v=`layout(location=0) out highp vec4 gA;layout(location=1) out highp vec4 gB;
`,g=Qn,U=`uniform vec4 uRL[6];uniform vec3 uLz;uniform vec3 uSp[${Qn}],uSn[${Qn}],uSc[${Qn}];uniform vec4 uSx[${Qn}];uniform float uSh[${Qn}];const vec3 FL=vec3(.66,1.,.90);
 float ggx(vec3 N,vec3 V,vec3 L,float a){vec3 H=normalize(L+V);float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.04),a2=a*a,d=nh*nh*(a2-1.)+1.,k=a*.5+.06;return a2/(3.1416*d*d)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
 // reflejo de las pantallas en una superficie: rayo contra cada rectangulo, borde mas blando mientras mas rugoso y lejos
 vec3 espejo(vec3 P,vec3 r,float ro){vec3 o=vec3(0.);for(int i=0;i<${Qn};i++){float dn=dot(r,uSn[i]);if(dn>-.02)continue;vec3 q=uSp[i]-P;float t=dot(q,uSn[i])/dn;if(t<.02)continue;vec3 h=r*t-q,sx=uSx[i].xyz,sy=cross(uSn[i],sx);float b=.02+ro*t*.75,hw=uSx[i].w,hh=uSh[i];
   float m=smoothstep(hw+b,hw-b,abs(dot(h,sx)))*smoothstep(hh+b,hh-b,abs(dot(h,sy)));o+=uSc[i]*m*min(1.,hw/(hw+b*.8));}return o;}
`,k=new Ge({glslVersion:Zn,uniforms:K,side:mn,vertexShader:"attribute vec3 aO;attribute vec2 aT;attribute float aE;varying float vE;varying vec3 vP,vN,vO,vW;varying vec2 vT;void main(){vE=aE;vP=position;vN=normal;vO=aO;vT=aT;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying float vE;varying vec3 vP,vN,vO,vW;varying vec2 vT;uniform float uT,uFk;uniform sampler2D uMa,uMn,uCa,uCn;uniform vec3 uHl,uLp,uDir,uOr;uniform vec4 uRj;${xn}${U}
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
  for(int i=0;i<${Qn};i++){vec3 q=uSp[i]-vP;float d2=dot(q,q);vec3 l=q/sqrt(d2);float c=max(-dot(l,uSn[i]),0.);if(c<=0.)continue;float ar=uSx[i].w*uSh[i]*4.;amb+=uSc[i]*al*max(dot(N,l)*.85+.15,0.)*c*ar/(.25+d2)*.75;}
  {vec3 l=uRj.xyz-vP;float d2=dot(l,l);l/=sqrt(d2);float p=uRj.w/(.25+d2*.8);dir+=vec3(1.,.10,.035)*p*(al*(max(dot(N,l),0.)*6.)+(f0+.03)*ggx(N,V,l,max(a,.04))*5.);amb+=vec3(1.,.10,.035)*al*uRj.w*.30/(1.+d2*.5);}
  if(ro<.5||ty>9.5&&ty<10.5){vec3 r=reflect(-V,N);amb+=espejo(vP+N*.01,r,ro)*(ty>9.5&&ty<10.5?fr*5.5+.05*(1.-ro):fr*1.5)*mix(1.,.25,ro);}
  vec3 hl=uLp-vW;float hd=length(hl);hl/=hd;dir+=uHl*smoothstep(.55,.99,dot(-hl,uDir))/(1.+hd*hd*.25)*al*max(dot(N,hl),0.)*.28;
  vec3 qa=amb*ao+em,qb=dir*mix(ao,1.,.35);if(!(dot(qa,vec3(1.))<1e4))qa=vec3(0.);if(!(dot(qb,vec3(1.))<1e4))qb=vec3(0.);qb*=min(1.,5./max(max(qb.r,qb.g),max(qb.b,1e-3)));gA=vec4(qa,1.);gB=vec4(qb,1.);}`}),tt=new un;tt.setAttribute("position",new we(r.p,3)),tt.setAttribute("normal",new we(r.n,3)),tt.setAttribute("aO",new we(r.o,3)),tt.setAttribute("aE",new we(r.e,1)),tt.setAttribute("aT",new we(r.t,2)),tt.setIndex(r.i);let V=new Nn,pt=new Fe(tt,k);pt.frustumCulled=!1,V.add(pt);let ot=new un;ot.setAttribute("position",new we(mt.p,3)),ot.setAttribute("normal",new we(mt.n,3)),ot.setAttribute("aU",new we(mt.u,4)),ot.setAttribute("aR",new we(mt.r,1)),ot.setIndex(mt.i);let St=new Ge({glslVersion:Zn,uniforms:K,vertexShader:"attribute vec4 aU;attribute float aR;varying float vR;varying vec4 vU;varying vec3 vP,vN,vW;void main(){vR=aR;vU=aU;vP=position;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying float vR;varying vec4 vU;varying vec3 vP,vN,vW;uniform sampler2D uAt,uFe,uVi,uHd;uniform float uHf,uVl[${Qn}];uniform float uT,uFoc,uHov;uniform float uCh[${Qn}],uKi[${Qn}];${xn}${U}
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
  c+=(sp*fr*3.2+vec3(.0016,.0022,.0025))*tv;gA=vec4(c,1.);gB=vec4(0.);}`}),Ct=new Fe(ot,St);Ct.frustumCulled=!1,V.add(Ct);let _t=new un;_t.setAttribute("position",new we(Zt.p,3)),_t.setAttribute("uv",new we(Zt.u,2)),_t.setIndex(Zt.i);let Et=new Ge({glslVersion:Zn,uniforms:K,side:mn,vertexShader:"varying vec2 vU;varying vec3 vP,vW;void main(){vU=uv;vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying vec2 vU;varying vec3 vP,vW;uniform sampler2D uTa,uCn;${xn}${U}void main(){vec4 t=texture2D(uTa,vU);if(t.a<.5)discard;vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),V=cameraPosition-vW;if(dot(N,V)<0.)N=-N;vec3 al=t.rgb*t.rgb*(.8+.3*texture2D(uCn,vU*vec2(3.,9.)).b),o=al*.06;
  for(int i=0;i<6;i++){vec3 l=uRL[i].xyz-vP;float d2=dot(l,l);o+=FL*uRL[i].w*uLz[i/2]*al*(max(dot(N,normalize(l)),0.)*2.2+.35)/(.5+d2);}for(int i=0;i<${Qn};i++){vec3 q=uSp[i]-vP;float d2=dot(q,q);o+=uSc[i]*al*.05/(.15+d2);}gA=vec4(o,1.);gB=vec4(0.,0.,0.,1.);}`}),ie=new Fe(_t,Et);ie.frustumCulled=!1,V.add(ie);{let b=[],z=[],W=[],Z=0;ve.forEach(([lt,ht,Ut],Pt)=>{let ft=P(lt,En-.34,ht,Ut),Lt=i?9:5;for(let Yt=0;Yt<Lt;Yt++){let fe=(Yt/(Lt-1)-.5)*2;for(let[Jt,ae]of[[-1,0],[1,0],[1,1],[-1,1]]){let pe=1+ae*.75;l.set(fe*.2*pe+fe*ae*.25,-ae*2.9,Jt*.8*pe).applyMatrix4(ft),b.push(l.x,l.y,l.z),z.push(Jt,ae,Pt,Yt*.37+Pt)}W.push(Z,Z+1,Z+2,Z,Z+2,Z+3),Z+=4}});let Q=new un;Q.setAttribute("position",new we(b,3)),Q.setAttribute("aU",new we(z,4)),Q.setIndex(W);let ut=new Fe(Q,new Ge({glslVersion:Zn,uniforms:K,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:mn,blending:Oi,blendSrc:ui,blendDst:ui,vertexShader:"attribute vec4 aU;varying vec4 vU;varying vec3 vP,vW;void main(){vU=aU;vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying vec4 vU;varying vec3 vP,vW;uniform float uT;uniform vec3 uLz;${xn}void main(){vec3 V=cameraPosition-vW;float D=length(V);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));float f=abs(dot(n,V/D));float e=smoothstep(1.,.55,abs(vU.x))*exp(-vU.y*3.6)*smoothstep(1.,.6,vU.y)*smoothstep(0.,.05,vU.y);float g=.45+.9*fbm(vec3(vP.x*1.3,vP.y*.9-uT*.04,vP.z*1.3+uT*.05)+vU.w);gA=vec4(0.);gB=vec4(vec3(.42,1.,.84)*e*g*smoothstep(.03,.55,f)*smoothstep(.3,1.6,D)*uLz[int(vU.z+.5)]*${i?".030":".050"},0.);}`}));ut.frustumCulled=!1,ut.renderOrder=6,V.add(ut)}let Ot=(b,z)=>{let W=document.createElement("canvas");return W.width=b,W.height=z,[W,W.getContext("2d")]},At=b=>{let z=new Lr(b);return z.colorSpace=Tn,z.generateMipmaps=!0,z.minFilter=In,z.anisotropy=i?8:2,z},Kt=i?640:320,F=Kt*.5625,[gt,dt]=Ot(Kt*5,F*4),[vt,yt]=Ot(1024,t.length*96);K.uAt.value=At(gt),K.uTa.value=At(vt),K.uTa.value.flipY=!1;function ct(b){let z=Kt/640;dt.fillStyle="#000",dt.fillRect(0,0,gt.width,gt.height),t.forEach((Q,ut)=>{if(Q.v!=null)return;let lt=ut%5*Kt,ht=Math.floor(ut/5)*F,Ut=Jt=>Array.isArray(Jt)?Jt[b?1:0]:Jt;dt.save(),dt.beginPath(),dt.rect(lt,ht,Kt,F),dt.clip(),dt.translate(lt,ht),dt.scale(z,z);let Pt=dt.createRadialGradient(320,170,20,320,180,420);Pt.addColorStop(0,"#101314"),Pt.addColorStop(1,"#040505"),dt.fillStyle=Pt,dt.fillRect(0,0,640,360),dt.textAlign="center",dt.textBaseline="alphabetic",dt.fillStyle="#ece7db";let ft=Q.t.split(" "),Lt=96,Yt;do{Lt-=4,dt.font=`${Lt}px Mano,"Segoe Print",cursive`,Yt=[""];for(let Jt of ft){let ae=(Yt[Yt.length-1]+" "+Jt).trim();dt.measureText(ae).width>540&&Yt[Yt.length-1]?Yt.push(Jt):Yt[Yt.length-1]=ae}}while(Yt.length>2&&Lt>40);let fe=178-(Yt.length-1)*Lt*.4;Yt.forEach((Jt,ae)=>dt.fillText(Jt,320,fe+ae*Lt*.8)),dt.fillStyle="#9fa6a5",dt.font="500 23px Archivo,Arial,sans-serif",dt.fillText(Ut(Q.r),320,262,580),dt.font="400 20px Archivo,Arial,sans-serif",dt.fillText(Ut(Q.s),320,292,580),dt.restore()}),K.uAt.value.needsUpdate=!0,yt.clearRect(0,0,1024,vt.height);let W=5,Z=()=>(W=W*16807%2147483647)/2147483647;t.forEach((Q,ut)=>{let lt=ut*96;yt.fillStyle=["#e8dfc6","#dfe0da","#e6d6a4"][ut%3],yt.beginPath(),yt.moveTo(8+Z()*8,lt+7);for(let Ut=0;Ut<=8;Ut++)yt.lineTo(1002+Z()*16,lt+7+Ut*10);yt.lineTo(1006,lt+89);for(let Ut=8;Ut>=0;Ut--)yt.lineTo(4+Z()*16,lt+7+Ut*10);yt.fill(),yt.fillStyle="#15161a",yt.textAlign="center",yt.textBaseline="middle";let ht=92;do yt.font=`${ht}px Mano,"Segoe Print",cursive`,ht-=3;while(yt.measureText(Q.t).width>940&&ht>30);yt.fillText(Q.t,512,lt+50)}),K.uTa.value.needsUpdate=!0}let Qt=Array.from({length:15},()=>[.25,.28,.3]);function ye(b,z,W,Z){K.uT.value=b,K.uFoc.value=W,K.uHov.value=Z;let Q=Math.sin(b*1.7)+Math.sin(b*2.9+1)+Math.sin(b*.83);We[0]=1,We[1]=Q>2.1?.35+.65*Math.abs(Math.sin(b*43)):1,We[2]=.95,K.uLz.value.set(...We),j.forEach((ut,lt)=>{let ht=lt*.618%1,Ut=K.uVl.value[lt],Pt=Ut>=0?Qt[Ut]:null;if(Pt){let Lt=(.94+.06*Math.sin(b*(3+ht*5)+ht*30))*(W>=0?W===lt?1.15:.45:1)*(Z===lt?1.3:1);xe[lt].set(Pt[0],Pt[1],Pt[2]).multiplyScalar(Lt);return}let ft=(ut.id.cam!=null?.42:.24)*(.93+.07*Math.sin(b*(3+ht*5)+ht*30))*(W>=0?W===lt?1:.45:1)*(Z===lt?1.3:1);xe[lt].set(.74,.93,1).multiplyScalar(ft)}),Gt.forEach((ut,lt)=>{ut.w=le[lt].w*We[le[lt].i]*z*.8})}return{group:V,U:K,L:Gt,mons:j,medida:Qt,update:ye,rotular:ct,tris:r.i.length/3,mats:[K.uAt,K.uTa]}}var Mh=`const S=1/1.34,EX=-3.494,EY=-28.437,EZ=-9.80;let P,n;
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
`;async function Xo(i,t,e){let n=await fetch(i);if(!n.ok)throw Error(i+" "+n.status);let s=n.body.getReader(),r=[],o=0;for(;;){let{done:J,value:at}=await s.read();if(J)break;r.push(at),o+=at.length,t&&t(o)}let a=await new Blob(r).arrayBuffer(),c=new Worker(URL.createObjectURL(new Blob([Mh],{type:"text/javascript"}))),l=await new Promise((J,at)=>{c.onmessage=j=>j.data.err?at(Error(j.data.err)):J(j.data),c.onerror=at,c.postMessage({b:a},[a])}),{A:u,B:f,W:h,H:p,n:x,z:S}=l,m=new gi(u,h,p,bn,Yn),d=new gi(f,h,p,lr,ri);d.internalFormat="RGBA32UI";for(let J of[m,d])J.minFilter=J.magFilter=Sn,J.needsUpdate=!0;if(e){let J=e.getContext(),at=40;for(let[j,mt,It,zt]of[[m,u,J.RGBA,J.FLOAT],[d,f,J.RGBA_INTEGER,J.UNSIGNED_INT]]){j.source.dataReady=!1,e.initTexture(j);let Zt=e.properties.get(j).__webglTexture;for(let Xt=0;Xt<p;Xt+=at){let re=Math.min(at,p-Xt);e.state.activeTexture(J.TEXTURE0),e.state.bindTexture(J.TEXTURE_2D,Zt),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.texSubImage2D(J.TEXTURE_2D,0,0,Xt,h,re,It,zt,mt,Xt*h*4),e.state.unbindTexture(),await new Promise(Se=>requestAnimationFrame(Se))}}}let C=new ts;C.setAttribute("position",new we([-2,-2,0,2,-2,0,2,2,0,-2,2,0],3)),C.setIndex([0,1,2,0,2,3]);let w=new Di(new Uint32Array(x),1);w.gpuType=rr,w.setUsage(Wl),C.setAttribute("aI",w),C.instanceCount=0;let T={tA:{value:m},tB:{value:d},uView:{value:new Ae},uF:{value:1},uIn:{value:0},uG:{value:null},uD:{value:null}},D=new Ge({uniforms:T,transparent:!0,depthWrite:!1,blending:Oi,blendSrc:ui,blendDst:ji,vertexShader:`precision highp usampler2D;uniform sampler2D tA;uniform usampler2D tB;uniform vec2 uView;uniform float uF,uIn;uniform vec4 uG[3];uniform vec3 uD[3];attribute uint aI;varying vec2 vP;varying vec4 vC;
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
   vC=vec4(k.rgb*mix(.0,1.,smoothstep(-21.,-13.,a.y)),k.a*al*smoothstep(.12,.5,d));}`,fragmentShader:"varying vec2 vP;varying vec4 vC;void main(){float r=dot(vP,vP);if(r>4.)discard;float a=vC.a*exp(-r);if(a<.002)discard;gl_FragColor=vec4(vC.rgb*a,a);}"}),I=new Fe(C,D);I.frustumCulled=!1,I.renderOrder=3;let R=!1,P=new H,_=new H,y,E=new Promise(J=>y=J);c.onmessage=J=>{J.data.o&&(w.array.set(J.data.o),w.needsUpdate=!0,C.instanceCount=x,R=!1,y())};let B=new Be;function et(J){B.copy(J.matrixWorldInverse).multiply(I.matrixWorld);let at=B.elements;_.set(-at[2],-at[6],-at[10]).normalize(),!(R||_.dot(P)>.99992)&&(P.copy(_),R=!0,c.postMessage({f:[_.x,_.y,_.z]}))}let X=(J,at)=>{let j=Math.round((J-S.x0)/S.G),mt=Math.round((at-S.y0)/S.G);return j<0||mt<0||j>=S.gx||mt>=S.gy?-99:S.d[mt*S.gx+j]};function rt(J,at){let j=(2.5-J.z)/at.z;for(let mt=0;mt<200;mt++,j+=.09/-at.z){let It=J.x+at.x*j,zt=J.y+at.y*j,Zt=J.z+at.z*j;if(Zt<-13)return null;let Xt=X(It,zt);if(Xt>-50&&Zt<=Xt+.05)return new H(It,zt,Xt)}return null}return{mesh:I,U:T,sort:et,busy:()=>R,first:E,pick:rt,n:x,dispose(){c.terminate(),C.dispose(),D.dispose(),m.dispose(),d.dispose()}}}var Sh="kJCQhoiJk5OTioyJMygfMCITLDM5u2FVFxUoSkpKjY+fXk1JsaqjkZGRhoiJoqGilJaTNCkgLyEUMTg+vGJWFxUoSkpKjo+gXk1Jr6ihk5OThYeHqqqqkJOTNSogLB8SNz1DvGJWGBUpSkpKj5CgXkxJrqeglJSUgoOCzs7Ol5mYPDEnKx8TPEJJu2FZGRYpSkpKkJChXkxIraaelJSUf4B93NzcfIGAQzgvKh4TQkhOw4FJGRYpSkpJkpGiXkxIrKSdlJSUfX163dzdgISCQjguLB8TR01Uxl9LGRYpSkxHk5KiXUtHqqKbk5OTfX163d3dgISCQDcuLSAUTVJYt2VMGRYpREc+k5KjXUtGqaGak5OTfHx53d3dgISCQDcvLiAUUVZduGxMGRYpREY1lJOkXUtGqKCYkpKSe3t44ODggISCOC8nNSUVVVpht29LGhcqRUc0lZSlXkpGp56XkJCQe3t4x8bHgISCLSQcNSYVV1xit3BJGhcqRUczlpSkXkpGpZ2Vj4+Pe3t3xMPEgYWDJRsUNiYVWV5kt3BIGhcqREYzl5WlXkpGpZyVcXZ4e3t3wcDBiIqHZltGNiYWMDg9t3FHGhcrQkQwmJWmXkpGpJuUWF9ie3t4wL/AiIqHZltGNiYWMDk9tXBFGhYqRUcyl5alXkpFo5qSRE5Re3t3wcDAi4yIZlxHNicWMDg9tW9GGhYrRkgzmJamXkpGopqSPUdLe3t4wsHCkZKOZ1xHNiYWMDg9t2lJGhcrRkgzmJamXkpGoZmRPEZLfHx5wcDBmJiVZ1xHNiYVLzg9qlRJGhcrRkkzmJamX0pGoZiQPUdMfX16wL+/oaKhZ1xHNiYVLzg9qllKND5eRkgzmJamX0pGoJiQPUdLfX16vr6+oaKhZ1xHNiYVJzA1sl9KND5dSkw2mJamXkpGoJiQPkdMf398v76/l5mYMygfNiYVW2ZstGJNND1cTE83mJamXkpGoJiQPkhMgYF/vr29jJCPNCkfNiYVW2dttWVPMzxcTU82mZamX0tGoJiQPkdMhISDvLu7jo+LNCkgNiYVXWhvtmZPMzxbTU40mZamX0tGoZiRPUdLhoeHu7u7i46NOC0kNycWWmdwtlVGMztbTU4zmZamX0pGoZmRPUdLhoiJu7q6k5WUQjcuNicWVmRtslRDMztaTU4zmJamX0pGopmSPUdLhoiJurq6m5yaQjguNSYWUmFqrldHMjtaTU0zmJalXkpGopqS0s3DFR0cuLe4m52cQDYtNScWTl1nrldIMjtaTU0zl5alXkpGo5uTzsm/FR0cubi5mp2dQTcvNicWUF9srldJMjtaTE0yl5WlXkpGpJyUzsm/FR0cubi5lpmZOzEpNicWTFxprldJMjtaTE0ylpWlXkpGpZ2Vzsm/FR8dhYSDkJOTLycfJg8KZHF8rldJMjpZTE0ylpSkXUpGpp6Wzsm/FSUfhoWEio2NJh0WJg8KYnB6rVdIMTpZTE0ylZSkXUtGp5+Xzsm/FicghoWEhIiIZVpGJg8KVWNtr1NDMTpZTE0ylJOjXUtGqKCZ0MvBFy4jhoWEi4yJZltHRCsdTl1mr1NDMTpZTE4zk5KjXUtHqqKb0MzCFjMliIeGlJaTZ1xHRCsdOD9Gr1NDMTlYTU4zkpGiXktHq6Oc0MzCFjUliIiHkJOTZlxHSjAjOUBHrlNDMTlXTE4ykJGhXkxIrKWd0MzCFjUli4qKl5mYZ1xHSjAjPENKr1NDMTlXS0wykJChXkxJrqaf0MzCFjUljI2NfIGAZ1xHalZDPURLr1NDMDlXTE0yj5ChXkxJr6ih0c3CFzQlpqmrgISCaFxHalZDP0ZOsFRDMDlXTE0yjo+gX01Jsami0c3CGDAklJaYgISCZ1xHa1ZDPURMr1RDMDhWSUUtjY6gX05Ksquk0c3CFyghjI+SgISCMykfVEc5PkRMrlRDMDhWRkAtjY6fX05Ls6ym0c3CFyQfjI6QgISCNCkgVEc5P0ZNrlRCKjJMRD4rjI2fX09MtK6n0c3CFyIejI6QgISCNysiW0Y1RUxUrlRCKjJMQz0rioyfXk5Mta+p0c3CFh8djI+RgYWDQDUsXEc2QEdPrlRBKjJMQz0qioyeXk5Mt7Cq0c3CFh4cjI+RiIqHQzkvXUc2QEdPsFhGKjJMRzYoiIueXk5Mt7Ks0c3CFh4cjI6QiIqHQDYuXkg3XmNosFhGKjJMRzYoh4qdXU9MuLKt0c3ChoiJi42Pi4yIQTcvX0g3XGFlr1lGKjJMRzYphomdXE9NurOu0c3ChoiIlpeYkZKOPTMrYEk3Wl9jr1lHKjJMSDcqhYmdW09NurSu0c3ChYaGiIiImJmVMikiYUo4WV5ir1lHKjJMSTkshYidWk5Mu7Sv0c3CgoKAhoaFoaKhKB8YYko4Wl9kr1lHJSo/SjothIidWU1Mu7Sv2NTMf398hoWEoaKhIxkSY0s5XWJmr1lHJCk+TDsvhIieWE1MvLWwT0tGfX16hYSCl5mYZltHZEs5KzQ5slRDJCg+Tj0xg4idV01Lu7SvMyskfX16hYSDjJCPZltHZUs5KzQ5uIhyJCk+Tz4zg4edV01Lu7SwMysje3t4hoSDjo+LZ1xHZUw6LDQ5uYlzJCk+UEA1g4edVkxLvLWwMyoke3t4sbW3i46NZ1xHZkw6LDQ5uIpxJCg+UkE2g4edVkxLvLWwMyoke3t3sre4k5WUZ1xHZkw6LDU6uIpxJCg+UkE2goecVUxLvLWwMyoke3t3sre4m5ybaFxHZ006LDQ6uItxJCg+UkI3goacVUxLvLWwMyoje3t3sLW2m52caF1HFxENLDU6uItwJCg+UkI3goacVUxLvLWwMikke3t4sLW2mp2dMykfFxENLDU6uItwJCg+U0I3goedVUxLvLWwMCgje3t4sre4lpmZNCkgFxENUkpPt4aBJCg+U0I3g4edVkxLvLWwLScie3t4sba3kJOTNSohFxENT0pQt4Z9JCg+U0I3g4edVkxLvLWwLCcifX16sra4io2NPzMqFxENU09Uuop9JCg9U0I3g4edV01MvLWwLSkkfX16tLi6hIiIRDkvHhcRU01Suot7JCg+UkI2hIedV01MvLWwLi4pfX16tbm7ioyJQTctKSAXUkxRvI58LT9PUlE3g4idV01Lu7SvLjItf399jpGnlJaTQTcvNCwfUkxRvFdQLT9QUlE3g4idWE1Lu7SvOD44goKAjpGnkJOTPzUtGxURcm52vllRLUBQUlE3hIidWU5Mu7SvRU1GhIWFjpGnl5mYNSwkGBIObGpzvlpRLUBQUlE3hYmdWk5MurSuVFxUhoeIjpGnfIGAKiEaHRURYmh0vVtQLkBQUVA2hYmdW09NurOuYmlihoiJjpGngISCIxoTHRURYml1vFpPLkBQUlA3hoqdXE9MubOtcHhvhoiJjpGngISCZltGHRURWWJvvVtQLUBQU1I3iIqdXU9MuLKsfIV7FR0cub6+gISCZltHLyUbVmBtvVxQLT9PR0AsiIueXk5Mt7Grho+GFR0cub6+gISCZ1xHLyUbY2x4vV1SLT9PQz4rioyeXk5MtrCqj5iPFR4duL6+gISCZ1xHLyUbdXyHs3FbLT9PQz0qi42fXk5Lta+okpuRFSEeuL6+gYWDZ1xHLyUbgYaQtnJcLkBQQjwqjI6fX05LtK2mlJyTFSYguL6+iIqHZ1xHIRgSiY2WtW9bLT9PQjwpjY6fX05Ksqyl";var An=i=>document.getElementById(i),pr=document.documentElement,kn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ge=(i,t,e)=>(e=kn((e-i)/(t-i)),e*e*(3-2*e)),ns=(i,t,e)=>i+(t-i)*e,zi=matchMedia("(prefers-reduced-motion:reduce)").matches,Si=window.__TEST,is=ee+6.6,xc=1.46,bh=[2.66,-1.9],Jr=.185,jr=.235,X0=.965,_c=1.7;function Y0(i,t){let e=Math.log(t/_c),n=1.3;if(i<=Jr)return .26-t*Math.exp(-e*Math.pow(Math.max(i,0)/Jr,n));let s=_c*e*n/Jr,r=.26-_c,o=jr-Jr,a=(ph-r-s*o/2)/(o/2+X0-jr),c=Math.min(1,(i-Jr)/o),l=r+s*o*c+(a-s)*o*(c*c*c-c*c*c*c/2);if(i<=1)return i<jr?l:l+a*(i-jr);let u=l+a*(1-jr),f=is-Zr.z-u,h=.24,p=a*h/f;return u+f*(1-Math.pow(1-Math.min(1,(i-1)/h),p))}async function Z0(){let i=An("lienzo"),t=matchMedia("(pointer:coarse)").matches||Math.min(screen.width,screen.height)<700,e=!t,n=new ko({canvas:i,antialias:e&&(devicePixelRatio||1)<1.4,powerPreference:"high-performance",preserveDrawingBuffer:!!Si}),s="";try{let A=n.getContext(),O=A.getExtension("WEBGL_debug_renderer_info");s=String(A.getParameter(O?O.UNMASKED_RENDERER_WEBGL:A.RENDERER))}catch{}if(/swiftshader|llvmpipe|software|basic render/i.test(s)&&!Si&&location.hash!=="#des")throw n.dispose(),Error("sin aceleracion: "+s);let r=/intel|iris|uhd graphics|radeon\(tm\) graphics|vega \d|mali|powervr/i.test(s)&&!/arc/i.test(s);n.setClearColor(328707,1),n.outputColorSpace=Pi,n.toneMapping=hi;let o=new mi,a=new Mn(26,1,.02,160),c=new Nn;o.add(c);let l=uh(e);l.root.remove(l.b),c.add(l.root),l.U.uL.value.set(-.3,.3,.9).normalize();let u=null,f=0,h=_h(e),p=new mi,x=hh(e,Mi);p.add(h.group);let S=globalThis.PROY||[],m=yh(e,S);{for(let O of["uMa","uMn","uCa","uCn","uLp"])m.U[O]=h.TX[O];m.U.uDir=h.U.uDir,m.group.traverse(O=>{if(O.material)for(let Y of["uMa","uMn","uCa","uCn","uLp","uDir"])O.material.uniforms[Y]=m.U[Y]});let A=yi(ee);m.group.position.copy(A[0]),m.group.position.z-=is-ee,m.group.updateMatrixWorld(!0);for(let O of m.L)O.x+=m.group.position.x,O.y+=m.group.position.y,O.z+=m.group.position.z;p.add(m.group),h.dk.visible=!1}let d=An("viaje"),C=An("marco"),w=[...An("pie").children],T=An("ficha"),D=An("hueco"),I=An("hoja"),R=An("barra"),P=An("notas"),_=An("saltar"),y=An("carga"),E=1,B=1,et=Math.min(devicePixelRatio||1,e?2:1.75),X=et,rt=0,J=Si?1e9:e?r?1e6:33e5:r?7e5:125e4,at=()=>Math.min(et,Math.sqrt(J/Math.max(1,E*B))),j={depthBuffer:!0,generateMipmaps:!0,minFilter:In},mt=new dn(4,4,{...j,samples:e?4:0}),It=new dn(4,4,j),zt=new dn(4,4,j),Zt=new mi,Xt=new Ui,re={tE:{value:mt.texture},tS:{value:It.texture},uM:{value:new Be},uK:{value:0},uAll:{value:0},uPx:{value:1},uAsp:{value:1},uZ:{value:0},uB:{value:0},uPu:{value:.165},uW:{value:0},uWp:{value:0},uC:{value:new Ae},uH:{value:1},uLs:{value:0},uT:{value:0},uQ:{value:1}};{let A=new Fe(new ii(2,2),new Ge({uniforms:re,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tE,tS;uniform mat4 uM;uniform float uK,uAll,uPx,uAsp,uZ,uT,uB,uPu,uH,uW,uWp,uLs,uQ;uniform vec2 uC;float L=0.;${xn}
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
  float N=floor(18.*uQ+.5);for(int i=0;i<18;i++){if(float(i)>=N)break;float fi=float(i)+.5,a=fi*2.39996+j*6.283,q=sqrt(fi/N);vec2 o=vec2(cos(a),sin(a))*q*R*px+v*((fi+j-.5)/N-.5)*uZ*.16;float u=(fi+j-.5)/N;o-=w0*(u-.12)*lar;vec2 n=clamp(q0+o,-.999,.999);float ca=min(1.,W*1.3)*(u-.5);vec3 kk=vec3(1.-ca*.9,1.,1.+ca*.9);c+=comp(n,p+(n-q0)/px)*kk;}c*=1.+W*luz*.34;
  c/=N;float g=h2(gl_FragCoord.xy*.83+fract(uT*7.3)*113.)+h2(gl_FragCoord.xy*1.31+fract(uT*5.1)*71.)-1.;c+=g*.030*k*(.35+c.g)*(1.-smoothstep(.6,1.,uAll)*(1.-uZ));gl_FragColor=vec4(c,1.);}`}));A.frustumCulled=!1,Zt.add(A)}let Se=A=>{A<=rt||(rt=A,mt.samples&&(mt.samples=0,mt.dispose()),x.nivel(A),re.uQ.value=A>1?.5:1)},$=()=>{E=C.clientWidth,B=C.clientHeight,X=Math.min(X,at()),n.setPixelRatio(X),n.setSize(E,B,!1);for(let A of[mt,It])A.setSize(Math.max(4,Math.round(E*X)),Math.max(4,Math.round(B*X)));zt.setSize(Math.max(4,Math.round(E*X/2)),Math.max(4,Math.round(B*X/2))),x.size(E*X,B*X)},G={x:0,y:0,gx:0,gy:0,fx:0,fy:0,seen:!1};addEventListener("pointermove",A=>{G.x=A.clientX/innerWidth*2-1,G.y=1-A.clientY/innerHeight*2,G.seen=!0},{passive:!0});let wt=[0,1,2].map(()=>({g:new Pe(0,0,0,2.4),d:new H,v:new H,to:new H,on:!1})),$t={value:wt.map(A=>A.g)},Bt={value:wt.map(A=>A.d)},_e=new Qs,ce=new Be,L=new ei,ve=new H,Nt=new H,Wt=null,Ht=null,le=0,Gt=0,xe=0,We=0,K=0,v=0,g=A=>{let O=i.getBoundingClientRect();return Nt.set((A.clientX-O.left)/O.width*2-1,1-(A.clientY-O.top)/O.height*2,.5).unproject(a),_e.origin.copy(a.position),_e.direction.copy(Nt).sub(a.position).normalize(),ce.copy(c.matrixWorld).invert(),_e.applyMatrix4(ce),_e},U=A=>{if(!u||v>.03)return null;let O=g(A);return u.pick(O.origin,O.direction)};i.addEventListener("pointerdown",A=>{if(v>.03||!u||A.button>0)return;let O=U(A);if(O){let Y=wt[K++%3];Y.g.set(O.x,O.y,O.z,2.3),Y.d.set(0,0,0),Y.v.set(0,0,0),Y.to.set(0,0,0),Y.on=!0,Wt=Y,L.setFromNormalAndCoplanarPoint(new H(0,0,1),O);try{navigator.vibrate&&navigator.vibrate(8)}catch{}}else if(A.pointerType==="mouse")Ht=[A.clientX,A.clientY];else return;k=O&&Math.abs(O.y)<1.3&&(Math.abs(O.x)<1.9||Math.abs(O.x-5.365)<1.9)?[A.clientX,A.clientY]:null,i.setPointerCapture(A.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",A=>{if(Wt){if(g(A).intersectPlane(L,ve)){Wt.to.set(ve.x-Wt.g.x,ve.y-Wt.g.y,0);let Y=Wt.to.length();Wt.to.multiplyScalar(11*Math.tanh(Y/11)/(Y||1)),Wt.to.z=.3*Wt.to.length()}}else if(Ht)We+=(A.clientX-Ht[0])*.012,xe+=(A.clientY-Ht[1])*.008,Ht=[A.clientX,A.clientY];else if(A.pointerType==="mouse"){let O=U(A);i.style.cursor=O?Math.abs(O.y)<1.1&&(Math.abs(O.x)<1.7||Math.abs(O.x-5.365)<1.7)?"pointer":"grab":"default"}});let k=null,tt=A=>{k&&A&&A.type==="pointerup"&&Math.hypot(A.clientX-k[0],A.clientY-k[1])<6&&An("entrar").click(),k=null,Wt&&(Wt.on=!1,wh(Wt.d.length())),Wt=null,Ht=null,i.style.cursor=""};i.addEventListener("pointerup",tt),i.addEventListener("pointercancel",tt),i.addEventListener("touchstart",A=>{U(A.touches[0])&&A.preventDefault()},{passive:!1}),i.addEventListener("touchmove",A=>{Wt&&A.preventDefault()},{passive:!1});function V(A){let O=Math.max(1,Math.ceil(A/.006)),Y=A/O;for(let xt=0;xt<O;xt++){for(let Tt of wt)Tt.on?(Nt.copy(Tt.to).sub(Tt.d),Tt.v.addScaledVector(Nt,900*Y).multiplyScalar(Math.exp(-42*Y))):Tt.v.addScaledVector(Tt.d,-310*Y).multiplyScalar(Math.exp(-6.2*Y)),Tt.d.addScaledVector(Tt.v,Y),!Tt.on&&Tt.d.lengthSq()<1e-5&&Tt.v.lengthSq()<.001&&(Tt.d.set(0,0,0),Tt.v.set(0,0,0));xe*=Math.exp(-5*Y),We*=Math.exp(-5*Y),le+=xe*Y*6,Gt+=We*Y*6,Ht||(le*=Math.exp(-1.6*Y),Gt*=Math.exp(-1.6*Y)),le=kn(le,-.22,.22),Gt=kn(Gt,-.5,.5)}}let pt=An("trazos"),ot=pt.getContext("2d"),St=An("entrar"),Ct=An("jala"),_t=Array.from({length:9001},(A,O)=>{let Y=Math.sin(O*127.1+3.7)*43758.5453;return Y-Math.floor(Y)}),Et=new H,ie=new H;function Ot(A,O,Y){Et.set(A,O,Y),ie.set(0,0,0);for(let xt of wt){if(xt.d.lengthSq()<1e-7)continue;let te=A-xt.g.x,oe=O-xt.g.y,me=(Y-xt.g.z)*.55;ie.addScaledVector(xt.d,Math.exp(-(te*te+oe*oe+me*me)/(2*xt.g.w*xt.g.w)))}return Et.add(ie).applyMatrix4(c.matrixWorld).project(a),[(Et.x*.5+.5)*E,(.5-Et.y*.5)*B]}let At=Array.from({length:90},(A,O)=>{let Y=O/89,xt=-2.5-Y*11.2,Tt=1+.06*Math.sin(Y*9)-.05*Y;return[.12+1.95*Tt*Math.cos(xt)+.16*Math.sin(Y*5),-.02-1.42*Tt*Math.sin(xt)*-1+.12*Math.cos(Y*7),1.35]});function Kt(A,O,Y,xt,Tt){O=Math.ceil(O*2.4);for(let te=0;te<O;te++){let oe=te/(O-1),[me,Ie]=A(oe),Ne=_t[(te*3+Tt)%9001],Le=_t[(te*7+Tt+9)%9001],de=_t[(te+Tt*5)%9001];ot.globalAlpha=xt*(.4+.45*Ne),ot.beginPath(),ot.arc(me+(Le-.5)*Y*.34,Ie+(de-.5)*Y*.34,Y*(.34+.2*Ne),0,6.3),ot.fill()}}let F=(A,O,Y)=>xt=>{let Tt=1-xt;return[Tt*Tt*A[0]+2*Tt*xt*O[0]+xt*xt*Y[0],Tt*Tt*A[1]+2*Tt*xt*O[1]+xt*xt*Y[1]]};function gt(A,O,Y,xt,Tt,te,oe){let me=O[0]-A[0],Ie=O[1]-A[1],Ne=Math.hypot(me,Ie)||1,Le=[(A[0]+O[0])/2-Ie*Y,(A[1]+O[1])/2+me*Y],de=F(A,Le,O);if(Kt(je=>de(je*Math.min(1,xt/.75)),Math.ceil(Ne*.75*Math.min(1,xt/.75)),Tt,te,oe),xt>.75){let je=Math.atan2(O[1]-Le[1],O[0]-Le[0]),an=Math.max(16,Tt*7),Bn=(xt-.75)/.25;for(let Hn of[.62,-.55]){let Pn=O[0]-Math.cos(je+Hn)*an*Bn,Ye=O[1]-Math.sin(je+Hn)*an*Bn*1.05;Kt(F(O,[(O[0]+Pn)/2+Hn*3,(O[1]+Ye)/2],[Pn,Ye]),Math.ceil(an),Tt,te,oe+50)}}}function dt(A,O){let Y=Math.min(devicePixelRatio||1,2);if((pt.width!==Math.round(E*Y)||pt.height!==Math.round(B*Y))&&(pt.width=Math.round(E*Y),pt.height=Math.round(B*Y)),ot.setTransform(Y,0,0,Y,0,0),ot.clearRect(0,0,E,B),A<.01||!u)return;let xt=E/B<1.06,Tt=Ot(0,0,1.2),te=Ot(5.365,0,1.2),oe=Math.hypot(te[0]-Tt[0],te[1]-Tt[1])/5.365,me=B/27.4,Ie=xt?kn(Math.min(E*.125,B*.075),38,84):kn(Math.min(B*.098,E*.068),34,104);P.style.setProperty("--f",Ie+"px");let Ne=zi||Si?9:O-f,Le=kn((Ne-.9)/.9),de=kn((Ne-1.7)/.5),je=kn((Ne-2.5)/.5),an=Math.max(2.6,Ie*.052);ot.fillStyle="#f3efe6";let Bn=Ot(2.7,8.4,-6),Hn=Ot(9.35,-4.75,-5.2),Pn=[St.offsetWidth,St.offsetHeight],Ye=[Ct.offsetWidth,Ct.offsetHeight],Qe=Math.max(E*.04,18),Me,on,bi,Oe;if(xt)Me=[Qe,Math.max(56,Bn[1]-Pn[1]*.55)],bi=[Me[0]+Pn[0]*.75,Me[1]+Pn[1]+Ie*.06],on=[E-Ye[0]-Qe,Ot(9,-10.2,-6)[1]],Oe=[on[0]+Ye[0]*.62,on[1]-Ie*.12];else{let rs=E/2;Me=[Math.max(Qe,rs-14.6*me-Pn[0]*.35),B*.265],bi=[Me[0]+Pn[0]+Ie*.34,Me[1]+Ie*.44],on=[Math.min(E-Ye[0]-Qe,rs+12.2*me),B*.585],Oe=[on[0]-Ie*.16,on[1]+Ie*.42]}if(St.style.transform=`translate(${Me[0]}px,${Me[1]}px)`,Ct.style.transform=`translate(${on[0]}px,${on[1]}px)`,St.style.opacity=kn((Ne-.5)/.35),Ct.style.opacity=kn((Ne-2.2)/.35),Le>0){let rs=At.length-1;Kt(na=>{let as=na*Le*rs,os=Math.min(rs-1,Math.floor(as)),gr=as-os,nn=Ot(...At[os]),pi=Ot(...At[os+1]);return[nn[0]+(pi[0]-nn[0])*gr,nn[1]+(pi[1]-nn[1])*gr]},Math.ceil(17*oe*Le*1.5),an,A,11)}let ea=Ot(xt?-.9:-2.35,xt?1.75:.75,1.2);de>0&&gt(bi,ea,xt?-.16:-.13,de,an,A,300),je>0&&gt(Oe,Hn,xt?.2:.16,je,an,A,700),ot.globalAlpha=1}let vt={s:null,e:0,v:0,en:0,ph:0,b:0,o:null};function yt(A,O){vt.s===null&&(vt.s=A);let Y=A-vt.s;if(vt.s=A,zi){Is.set(vt.ph+=O*.5,.02,0,0);return}if(vt.o!=null)vt.ph=vt.o[0],vt.e=vt.o[1],vt.en=Math.abs(vt.e);else{let xt=Math.max(-45,Math.min(45,Y/Math.max(O,.004))),Tt=A>0?xt/(Math.abs(xt)+6):0;for(let oe=0,me=O/4;oe<4;oe++)vt.v+=((Tt-vt.e)*30-vt.v*4.2)*me,vt.e+=vt.v*me;let te=Math.abs(Tt);vt.en+=(te-vt.en)*(1-Math.exp(-O*(te>vt.en?7:1.1))),vt.ph=(vt.ph+O*(.85+.9*vt.en)+Math.max(-1.5,Math.min(1.5,Y))*.3)%6.28318}vt.b=Math.sin(vt.ph),Is.set(vt.ph,.0255+.108*vt.en,vt.e,vt.en)}let ct={d:null,v:0,p:0,o:null,w:0};function Qt(A,O){ct.d===null&&(ct.d=A);let Y=Math.log(Math.max(ct.d,.3)/Math.max(A,.3))/Math.max(O,.004);ct.d=A;let xt=(1-ge(13,29,A))*ge(1.2,3.6,A);if(ct.o!=null)ct.v=ct.o[0],ct.p=ct.o[1];else{let Tt=Math.max(-1.6,Math.min(1.6,Y));ct.v+=(Tt-ct.v)*(1-Math.exp(-O*(Math.abs(Tt)>Math.abs(ct.v)?6:2.2))),ct.p=(ct.p+O*(.35+2.3*ct.v))%400}ct.w=zi?0:xt*(.14+.86*Math.min(1,Math.abs(ct.v)/1.05)),re.uW.value=ct.w,re.uWp.value=ct.p}let ye=yi(ee),b={f:-1,u:0,k:0,h:-1,yaw:0,pit:0,n:0},z=new qn,W=new qn,Z=new Be,Q=new H,ut=new Xn(0,0,0,"YXZ"),lt=!1;function ht(A,O,Y,xt){let Tt=E/B,te=m.group.position,oe=ge(is-1.2,is-Zr.z,A),me=Si?1:1-Math.exp(-xt*3.2),Ie=(.4*ge(1.17,1.27,O)-.8*ge(1.27,1.41,O))*(Tt<1?1.5:1);b.yaw+=((-G.fx*(Tt<1?.95:.72)+Ie)*oe-b.yaw)*me,b.pit+=((G.fy*.34+.02)*oe-b.pit)*me,a.position.y+=Zr.y*oe+.012*Math.sin(Y*.9)*oe,a.position.x+=G.fx*.22*oe+.01*Math.sin(Y*.6)*oe,ut.set(b.pit,b.yaw,vt.e*.01),z.setFromEuler(ut),a.quaternion.slerp(z,oe),b.f>=0&&(b.u=b.f);let Ne=b.f>=0?1:0;if(b.k+=(Ne-b.k)*(Si?1:1-Math.exp(-xt*3.4)),Math.abs(Ne-b.k)<.001&&(b.k=Ne),b.k>0){let Le=m.mons[b.u],de=Math.tan(a.fov*Math.PI/360),je=1-D.offsetHeight/B,an=Math.max(Le.h/((1-je)*.965*de),Le.w/.975/(de*Tt)),Bn=an*de*je+(Le.h*2-Le.hh*2-(Le.w-Le.hw)*2)*.5,Hn=ge(0,1,b.k);Q.copy(Le.c).add(te).addScaledVector(Le.n,an),Q.addScaledVector(Le.y,-Bn),Z.lookAt(Q,Nt.copy(Le.c).add(te).addScaledVector(Le.y,-Bn),Le.y),W.setFromRotationMatrix(Z),a.position.lerp(Q,Hn),a.quaternion.slerp(W,Hn);let Pn=T.scrollTop;Pn>0&&b.k>.5&&a.setViewOffset(E,B,0,Pn*Hn,E,B)}}let Ut=(A,O)=>{if(v<1.08)return-1;let Y=C.getBoundingClientRect(),xt=a.position,Tt=new H((A-Y.left)/E*2-1,1-(O-Y.top)/B*2,.5).unproject(a).sub(xt).normalize(),te=-1,oe=1e9;return m.mons.forEach((me,Ie)=>{let Ne=Nt.copy(me.c).add(m.group.position).sub(xt),Le=Tt.dot(me.n);if(Le>-.05)return;let de=Ne.dot(me.n)/Le;if(de<0||de>oe)return;let je=Tt.clone().multiplyScalar(de).sub(Ne);Math.abs(je.dot(me.x))<me.hw*1.06&&Math.abs(je.dot(me.y))<me.hh*1.06&&(te=Ie,oe=de)}),te},Pt=()=>pr.lang==="es",ft=()=>{let A=m.mons[b.f];if(!A)return;let O=Pt()?1:0,Y=Ye=>Array.isArray(Ye)?Ye[O]:Ye,xt=(Ye,Qe,Me)=>{let on=document.createElement(Ye);return Qe&&(on.className=Qe),Me!=null&&(on.textContent=Me),on};I.textContent="";let Tt=(Ye,Qe,Me)=>{let on=xt("button",Qe,Ye);return on.type="button",on.onclick=Me,on},te=()=>Tt(O?"volver al cuarto":"back to the room","vol",()=>Yt(-1)),oe=xt("div","tira");if(I.append(oe),A.id.cam!=null){oe.append(xt("span","",O?"En vivo, la c\xE1mara que te vio entrar":"Live, the camera that watched you come in"),te()),I.classList.add("corta");return}I.classList.remove("corta");let me=S[A.id.pr],Ie=(globalThis.FICHAS||{})[me.k]||{},Ne=xt("div","cuerpo");oe.append(xt("span","",Y(me.r)),Tt(O?"ver el proyecto":"see the project","baja",()=>T.scrollTo({top:D.offsetHeight,behavior:zi?"auto":"smooth"})),te()),I.append(Ne),Ne.append(xt("h2","",me.t));let Le=xt("dl"),de=(Ye,Qe)=>{Qe&&Le.append(xt("dt","",Ye),xt("dd","",Qe))};de(O?"Rol":"Role",Y(me.r)),de(O?"Producci\xF3n":"Production",Y(me.s)),de(O?"Direcci\xF3n":"Directed by",me.d),de(O?"Herramientas":"Tools",Ie.h),de(O?"Premios":"Awards",Ie.a&&Y(Ie.a));let je=xt("div","texto");for(let Ye of Ie[O?"es":"en"]||[O?"Todav\xEDa no hay planos para mostrar.":"No shots to show yet."])je.append(xt("p","",Ye));let an=xt("div","dos");an.append(je,Le),Ne.append(an);for(let[Ye,Qe,Me,on]of Ie.tomas||[]){let bi=xt("figure"),Oe=document.createElement("video");Object.assign(Oe,{muted:!0,playsInline:!0,preload:"none"}),Oe.setAttribute("muted",""),Oe.setAttribute("playsinline",""),Oe._t=[Ye,Ye+Qe],Oe.dataset.src="clips/"+me.k+".mp4",Oe.style.aspectRatio=String(A.hw/A.hh),Oe.style.opacity=0,Oe.onseeked=()=>{Math.abs(Oe.currentTime-Oe._t[0])<1&&(Oe.style.opacity=1)},Oe.ontimeupdate=()=>{(Oe.currentTime>=Oe._t[1]-.06||Oe.currentTime<Oe._t[0]-.3)&&(Oe.currentTime=Oe._t[0]+.02)},Oe.onended=()=>{Oe.currentTime=Oe._t[0]+.02,Oe.play().catch(()=>{})},Oe.onclick=()=>Oe.paused?Oe.play().catch(()=>{}):Oe.pause(),bi.append(Oe,xt("figcaption","",O?on:Me)),Ne.append(bi),Lt.observe(Oe)}for(let Ye of Ie.fotos||[]){let Qe=xt("figure"),Me=new Image;Me.loading="lazy",Me.alt="",Me.src="img/"+Ye+".jpg",Qe.append(Me,xt("figcaption","",O?"Detr\xE1s de c\xE1maras":"Behind the scenes")),Ne.append(Qe)}let Bn=m.mons.findIndex((Ye,Qe)=>Qe>b.f&&Ye.id.pr>=0),Hn=Bn<0?0:Bn,Pn=xt("div","sigue");Pn.append(Tt((O?"sigue: ":"next: ")+S[m.mons[Hn].id.pr].t,"sig",()=>Yt(Hn)),te()),Ne.append(Pn)},Lt=new IntersectionObserver(A=>{for(let O of A){let Y=O.target;O.isIntersecting?(Y.src||(Y.src=Y.dataset.src+"#t="+Y._t[0],Y.onloadedmetadata=()=>{Y.currentTime=Y._t[0]+.02}),Y.play().catch(()=>{})):Y.pause()}},{root:T,rootMargin:"120px 0px",threshold:.15});function Yt(A){if(A!==b.f){if(b.f=A,Te(A),A>=0){for(let O of I.querySelectorAll("video"))Lt.unobserve(O),O.pause();ft(),T.scrollTop=0,di=null,T.focus({preventScroll:!0})}else{for(let O of I.querySelectorAll("video"))O.pause();T.scrollTo({top:0,behavior:zi?"auto":"smooth"})}b.h=-1,i.style.cursor=""}}let fe=null;i.addEventListener("pointerdown",A=>{fe=v>1.05&&A.button<1?[A.clientX,A.clientY]:null}),i.addEventListener("pointerup",A=>{if(!(!fe||Math.hypot(A.clientX-fe[0],A.clientY-fe[1])>8)){if(fe=null,b.f>=0){Yt(-1);return}Yt(Ut(A.clientX,A.clientY))}}),i.addEventListener("pointermove",A=>{v<1.05||A.pointerType!=="mouse"||b.f>=0||(b.h=Ut(A.clientX,A.clientY),i.style.cursor=b.h>=0?"pointer":"")}),T.addEventListener("scroll",()=>I.classList.toggle("abajo",T.scrollTop>D.offsetHeight*.6),{passive:!0}),D.onclick=A=>{Ut(A.clientX,A.clientY)!==b.f&&Yt(-1)},addEventListener("keydown",A=>{if(!(v<1.08||A.target.matches("input"))){if(A.key==="Escape")Yt(-1);else if(A.key==="ArrowRight"||A.key==="ArrowLeft"){let O=m.mons.map((xt,Tt)=>Tt),Y=O.indexOf(b.f);Yt(O[(Y+(A.key==="ArrowRight"?1:-1)+O.length+(Y<0&&A.key==="ArrowLeft"?1:0))%O.length]),A.preventDefault()}}}),addEventListener("idioma",()=>{m.rotular(Pt()),b.f>=0&&ft()});let Jt=document.createElement("video"),ae=document.createElement("video");for(let A of[Jt,ae])A.muted=A.loop=A.playsInline=!0,A.setAttribute("muted",""),A.setAttribute("playsinline",""),A.preload="auto";let pe=A=>{let O=new Pr(A);return O.colorSpace=Tn,O.minFilter=O.magFilter=ln,O.generateMipmaps=!1,O},tn=null,Ke=null,qe=0,M=0,N=Uint8Array.from(atob(Sh.trim()),A=>A.charCodeAt(0)),nt=N.length/39,it=N.length?Array.from({length:256},(A,O)=>(O/255)**2.2*1.5+.02):0,q=A=>{let O=A*6%nt,Y=Math.floor(O),xt=O-Y,Tt=(Y+1)%nt;for(let te=0;te<13;te++)for(let oe=0;oe<3;oe++)m.medida[te][oe]=ns(it[N[Y*39+te*3+oe]],it[N[Tt*39+te*3+oe]],xt)};q(0);let bt=new Promise(A=>new Ni().load("clips/pared.jpg",O=>{O.colorSpace=Tn,O.generateMipmaps=!0,O.minFilter=In,tn||(m.U.uVi.value=O),A()},void 0,A));Jt.addEventListener("playing",()=>{tn||(tn=pe(Jt),m.U.uVi.value=tn)});function Dt(A,O,Y){A>ee-24&&v<xc-.01&&!Si?(Jt.src||(Jt.src=e&&!r&&rt<2?"clips/pared.mp4":"clips/pared-m.mp4"),ne(),Jt.paused&&!Jt._p&&!qt&&(Jt._p=1,Jt.play().catch(()=>{}).finally(()=>setTimeout(()=>Jt._p=0,1500))),tn&&q(Jt.currentTime)):Jt.paused||Jt.pause(),(M&&ae._ok&&(qe>.01||ae.readyState>1)?1:0)?(ae._t||(ae._t=performance.now()),qe=Math.max(qe,ge(0,.45,(performance.now()-ae._t)/1e3))):(ae._t=0,qe*=Math.exp(-Y*5)),!M&&qe<.01&&!ae.paused&&(qe=0,ae.pause()),m.U.uHf.value=qe,m.U.uSel.value=b.u,m.U.uSk.value=ge(.22,.96,b.k)}let Vt={medusa:[[0,3.5],[4,12.12],[8,20.12]],outer:[[0,0],[4,4],[7.1,-.02],[11.1,3.98]],pancho:[[0,.88],[4.5,13],[8.5,18.54]],bkw:[[0,0],[5,0],[10,0]],delirio:[[0,0],[1.8,1.79],[3,-.04],[4.8,1.75],[6,-.08],[7.8,1.71],[9,-.12],[10.8,1.66]],viaje:[[0,0],[4.5,7.84],[9,12.84]],nafnaf:[[0,1],[3,15.5],[8,5]],dux:[[0,1]],iniciados:[[0,4]],virginia:[[0,0],[6.8,11.54],[9.9,7.88]]},Rt=(A,O)=>{let Y=Vt[A];if(!Y)return 0;let xt=Y[0];for(let Tt of Y)O>=Tt[0]&&(xt=Tt);return Math.min(Math.max(0,xt[1]+O-xt[0]),Math.max(0,(ae.duration||99)-.1))},qt=null,se=(A,O)=>{qt={k:A,w:O,ok:0},ae.pause(),ae.currentTime=Rt(A,O)},ne=()=>{if(!qt||!qt.ok||!M)return;let A=(Jt.currentTime-qt.w+18)%12-6;Jt.paused||Math.abs(A)<.06||A>=0&&A<.12?(ae._ok=1,ae.play().catch(()=>{}),Jt.play().catch(()=>{}),qt=null):A>0?(Jt.pause(),se(qt.k,Jt.currentTime)):A<-1&&se(qt.k,(Jt.currentTime+.3)%12)};ae.onseeked=()=>{qt&&(qt.ok=1,ne())};function Te(A){let O=A>=0?m.mons[A]:null,Y=O&&O.id.pr>=0&&S[O.id.pr].v!=null?S[O.id.pr].k:null;M=Y?1:0,qt=null,Y&&(qe=0,m.U.uHf.value=0,ae._ok=0,ae.src="clips/"+Y+".mp4",Ke||(Ke=pe(ae),m.U.uHd.value=Ke),location.hash==="#des"&&(globalThis.__des=()=>[+ae.currentTime.toFixed(2),+Rt(Y,Jt.currentTime).toFixed(2),ae._ok,+qe.toFixed(2)]),ae.onloadeddata=()=>{ae.onloadeddata=null,se(Y,(Jt.currentTime+.3)%12)},ae.load())}let Re=e?512:256,Ve=e?288:144,ze=new dn(Re*3,Ve,{depthBuffer:!1}),De=new Mn(26,Re/Ve,.1,160);m.U.uFe.value=ze.texture;let he=0,Mt=0,Ft=null,be=-9;function hn(A,O){let Y=Ft||u,xt=c.rotation.x,Tt=c.rotation.y,te=c.position.clone(),oe=c.visible,me=l.a.visible,Ie=u.mesh.visible;c.rotation.set(-.03*G.fy,[.1*G.fx+.05*Math.sin(O*.4),.03*Math.sin(O*.5),.52+.06*Math.sin(O*.3)][A],0),Nt.set(2.68,-6,-8.8),ve.copy(Nt).applyEuler(c.rotation),c.position.copy(Nt).sub(ve),c.updateMatrixWorld(!0),De.position.set(...[[2.68,-2.6,50],[.35,-.25,12.5],[4.2,-3.2,36]][A]),De.updateMatrixWorld(),Y.sort(De);let Ne=Si||!Y.busy()||Mt++>20;return Ne&&(Mt=0,c.visible=!0,l.a.visible=!1,u.mesh.visible=!1,Y.mesh.visible=!0,Y.U.uF.value=Ve/2/Math.tan(13*Math.PI/180),Y.U.uView.value.set(Re,Ve),ze.viewport.set(A*Re,0,Re,Ve),ze.scissor.set(A*Re,0,Re,Ve),ze.scissorTest=!0,n.setRenderTarget(ze),n.render(o,De),n.setRenderTarget(null),Y.mesh.visible=!1),c.rotation.set(xt,Tt,0),c.position.copy(te),c.updateMatrixWorld(!0),c.visible=oe,l.a.visible=me,u.mesh.visible=Ie,Ne}function Ze(A){if(Si){for(let Y=0;Y<3;Y++)hn(Y,A);return}let O=m.mons[b.f];b.k>.9&&!(O&&O.id.cam!=null)||A-be<(b.n<4?.05:rt>1||r?.6:.11)||hn(he,A)&&(be=A,b.n++,he=(he+1)%3)}function Vn(A,O,Y){let xt=E/B,Tt=xt<1.06,te=1-Math.exp(-Y*6),oe=1-Math.exp(-Y*2.2),me=G.seen?G.x:Math.sin(O*.31)*.45,Ie=G.seen?G.y:.18*Math.sin(O*.23+1);G.gx+=(me-G.gx)*te,G.gy+=(Ie-G.gy)*te,G.fx+=(me-G.fx)*oe,G.fy+=(Ie-G.fy)*oe;let Ne=ge(.03,.22,A),Le=1-Ne,de=0,je=u?ge(0,1.4,O-f):0;V(Y);let an=0,Bn=0;for(let nn of wt)an+=nn.d.y,Bn+=nn.d.x;let Hn=(G.fx*.1+Gt+Bn*.012)*Le,Pn=(-G.fy*.045+le-an*.01)*Le;c.rotation.set(Pn,Hn,0),Nt.set(2.68,-6,-8.8),ve.copy(Nt).applyEuler(c.rotation),c.position.copy(Nt).sub(ve);let Ye=Math.tan(13*Math.PI/180),Qe=Math.max((Tt?37:27.5)/2/Ye,(Tt?21.5:24)/2/Ye/xt);de=Y0(A,Qe);let Me=.26-de;yt(de,Y),Qt(Me,Y);let on=ge(3,9,de)*(1-ge(ee-14,ee-6,de));if(de<0){let nn=Me/Qe,pi=Math.pow(nn,1.5)*ge(2,9,Me),Ln=ge(Qe*.12,Qe*.9,Me);a.position.set(bh[0]*pi,bh[1]*pi+(Tt?-4.6:0)*pi,1.1-de),a.up.set(0,1,0),a.rotation.set(0,0,0),a.setViewOffset(E,B,0,(Tt?0:B*-.015)*Ln,E,B)}else{let nn=yi(de),pi=yi(Math.min(de+2.6,ee+4));de>ee+3.5&&nn[0].copy(ye[0]).addScaledVector(ye[1],de-ee);let Ln=ge(4,8,de)*(1-ge(ee-9,ee-3,de));a.position.copy(nn[0]).addScaledVector(nn[2],G.fx*.16*Ln+.05*Math.sin(O*.6)*Ln).addScaledVector(nn[3],G.fy*.12*Ln+.04*Math.sin(O*.83)*Ln);let Us=pi[0].clone().addScaledVector(nn[2],G.fx*.32*Ln).addScaledVector(nn[3],G.fy*.22*Ln);de>ee&&Us.copy(nn[0]).addScaledVector(nn[1],3),a.up.copy(nn[3]).applyAxisAngle(nn[1],Math.sin(de*.16)*.32*ge(4,10,de)*(1-ge(ee-14,ee-4,de))+vt.e*.027*on),a.lookAt(Us),a.clearViewOffset(),de>ee+2?ht(de,A,O,Y):(b.f=-1,b.k=0)}a.aspect=xt,a.fov=ns(26,Tt?78:ns(66,60,ge(is-1,is+2.2,de)),ge(-1.2,6,-Me))+(vt.e*4+vt.b*(.18+.66*vt.en))*on,a.updateProjectionMatrix(),a.updateMatrixWorld(),c.updateMatrixWorld();let bi=1-ge(1.9,9,Me);re.uK.value=bi,re.uAll.value=1-ge(1.2,2.2,Me),l.U.uT.value=O,l.U.uPupil.value=ns(.165,.46,1-ge(.45,4.5,Me)),l.a.position.y=-.035*ge(1.2,3.5,Me),h.U.uDim.value=1-ge(.5,8.5,Me),l.U.uNear.value=1-ge(.35,2.2,Me),l.U.uFade.value=0,l.U.uLight.value=1,c.visible=Me>-.12&&!!u,h.group.visible=Me<8.6&&de<is+.4,m.group.visible=de>ee-26;let Oe=ge(ee+3.2,is+1.5,de);(vt.o==null||!lt)&&xh(ge(ee-11,ee+3,de)),m.group.visible&&(Dt(de,O,Y),m.update(O,Oe,b.f,b.h));let ea=de>ee+3.2?m.L:h.L;u&&(u.U.uF.value=B*X/2/Math.tan(a.fov*Math.PI/360),u.U.uView.value.set(E*X,B*X),u.mesh.visible=Me>1.15,u.mesh.visible&&u.sort(a));let rs=new H(G.fx*.8,G.fy*.7,.5).unproject(a).sub(a.position).normalize();h.U.uDir.value.copy(rs),h.U.uHead.value=ge(-1.6,1.6,-Me)*ns(1,.5,ge(.88,.95,A))*(1+2.3*ge(.74,.83,A)),h.update(Math.max(de,0),O,zi||Me>-2),u&&de>ee-6&&Ze(O);let na=(h.group.visible||m.group.visible)&&h.U.uDim.value>.002,as=x.U;if(as.uT.value=O,as.uZ.value=h.U.uZ.value,as.uDim.value=h.U.uDim.value,as.uMb.value=zi?0:Math.min(.022,Math.abs(vt.e)*.022)*on+.002,h.lp.copy(a.position).addScaledVector(Nt.set(1,0,0).applyQuaternion(a.quaternion),.42).addScaledVector(Nt.set(0,1,0).applyQuaternion(a.quaternion),.5),u&&Me<31&&Me>-5){let nn=u.mesh.visible;u.mesh.visible=!1,l.a.visible=!0;let pi=Math.tan(a.fov*Math.PI/360);Nt.set(0,0,1.1).applyMatrix4(c.matrixWorld).project(a);let Ln=null;if(Me>1.3){let $o=l.U.uPupil.value*1.35/pi/Me+.06,wc=$o/xt;Ln=[(Nt.x-wc)*.5+.5,(Nt.y-$o)*.5+.5,(Nt.x+wc)*.5+.5,(Nt.y+$o)*.5+.5].map(Ph=>kn(Ph)),(Ln[2]-Ln[0])*(Ln[3]-Ln[1])>.85&&(Ln=null)}na&&(x.render(n,p,a,mt,ea,de,Ln),n.autoClear=!1,n.clearDepth()),n.setRenderTarget(mt),n.render(o,a),n.autoClear=!0,l.a.visible=!1,u.mesh.visible=nn;let Us=Me<8.5,Tc=Us?zt:It;re.tS.value=Tc.texture,re.uLs.value=Us?1:0,nn&&(Us&&(u.U.uF.value*=.5,u.U.uView.value.multiplyScalar(.5)),n.setRenderTarget(Tc),n.render(o,a)),n.setRenderTarget(null),ce.copy(c.matrixWorld).invert().multiply(a.matrixWorld).multiply(a.projectionMatrixInverse),re.uM.value.copy(ce),re.uPx.value=1/Math.tan(a.fov*Math.PI/360)/Math.max(Me,.2),re.uAsp.value=xt,re.uZ.value=(1-ge(.4,2.6,Me))*(1-ge(.1,2.6,-Me))*.38,re.uB.value=(1-ge(4.5,19,Me))*ge(.15,.75,Me),re.uPu.value=l.U.uPupil.value,re.uH.value=B*X,re.uT.value=O,Nt.set(0,0,1.1).applyMatrix4(c.matrixWorld).project(a),re.uC.value.set(Nt.x,Nt.y),n.render(Zt,Xt)}else na?x.render(n,p,a,null,ea,de):(l.a.visible=bi>0,n.render(o,a));i.style.opacity=u?je:0;let os=1-ge(.012,.07,A);P.style.opacity=os,P.style.visibility=os<.02?"hidden":"visible",dt(os,O);let gr=ge(.06,.1,A);_.style.opacity=gr,_.style.visibility=gr>.02?"visible":"hidden",w[0].style.opacity=ge(.43,.47,A)*(1-ge(.56,.6,A)),w[1].style.opacity=ge(.64,.68,A)*(1-ge(.78,.82,A)),w[2].style.opacity=ge(1.13,1.19,A)*(1-ge(1.36,1.41,A))*(1-b.k),T.style.opacity=ge(.55,1,b.k),R.style.opacity=1-ge(.3,.8,b.k),R.style.visibility=b.k>.8?"hidden":"visible",T.style.visibility=b.k>.5?"visible":"hidden",T.style.pointerEvents=b.f>=0?"auto":"none",Th(A)}let jt=null,en,_n,cn,pn,On=An("son"),fi=An("vol");function Th(A){if(!jt)return;let O=ge(.2,.45,A),Y=1-ge(1.41,1.46,A),xt=jt.currentTime;_n.frequency.setTargetAtTime(ns(90,420,O)+520*ct.w+ge(.8,.95,A)*(1-ge(1,1.12,A))*700+O*vt.en*220*(.7-.2*vt.b),xt,.12),cn.gain.setTargetAtTime(.03*O*Y,xt,.2),pn.gain.setTargetAtTime((.012*O+.05*ge(.82,.95,A)*(1-.8*ge(1,1.12,A))+.014*O*vt.en*(.6-.25*vt.b)+.055*ct.w)*Y,xt,.12),en.gain.setTargetAtTime(On.getAttribute("aria-pressed")==="true"?fi.value/100*.8*(.35+.65*Y):0,xt,.15)}On.onclick=()=>{let A=On.getAttribute("aria-pressed")!=="true";if(On.setAttribute("aria-pressed",A),fi.hidden=!A,On.dataset.on=A?1:0,yc(),A&&!jt)try{jt=new(window.AudioContext||window.webkitAudioContext),en=jt.createGain(),en.gain.value=0,en.connect(jt.destination);let O=jt.createBuffer(1,jt.sampleRate*4,jt.sampleRate),Y=O.getChannelData(0),xt=0;for(let me=0;me<Y.length;me++)xt=.98*xt+.02*(Math.random()*2-1),Y[me]=xt*6;let Tt=me=>{let Ie=jt.createBufferSource();return Ie.buffer=O,Ie.loop=!0,Ie.playbackRate.value=me,Ie.start(),Ie};_n=jt.createBiquadFilter(),_n.type="lowpass",_n.frequency.value=90;let te=jt.createGain();te.gain.value=.3,Tt(.6).connect(_n).connect(te).connect(en);let oe=jt.createBiquadFilter();oe.type="highpass",oe.frequency.value=2600,pn=jt.createGain(),pn.gain.value=0,Tt(3).connect(oe).connect(pn).connect(en),cn=jt.createGain(),cn.gain.value=0,[60,120,180.5].forEach((me,Ie)=>{let Ne=jt.createOscillator(),Le=jt.createGain();Ne.frequency.value=me,Le.gain.value=[1,.5,.2][Ie],Ne.connect(Le).connect(cn),Ne.start()}),cn.connect(en)}catch{jt=null}else jt&&jt.resume()},h.ev.on=(A,O)=>{if(!jt||On.getAttribute("aria-pressed")!=="true")return;let Y=jt.currentTime+.01,xt=.55/(1+A*.45),Tt=jt.createOscillator(),te=jt.createGain(),oe=jt.createBufferSource(),me=jt.createBiquadFilter(),Ie=jt.createGain(),Ne=jt.createGain(),Le=jt.createBuffer(1,jt.sampleRate*.6|0,jt.sampleRate),de=Le.getChannelData(0);for(let je=0,an=0;je<de.length;je++)Math.random()<.02&&(an=Math.random()*2-1),an*=.93,de[je]=an+(Math.random()*2-1)*.25;oe.buffer=Le,me.type="bandpass",me.frequency.value=3200,me.Q.value=.6,Tt.type="sawtooth",Tt.frequency.value=118,Ne.gain.value=.16,te.gain.setValueAtTime(0,Y);for(let[je,an,Bn]of O)te.gain.setTargetAtTime(xt*Bn,Y+je,.004),te.gain.setTargetAtTime(xt*.05,Y+je+an,.03);te.gain.setTargetAtTime(0,Y+.5,.05),oe.connect(me).connect(Ie).connect(te),Tt.connect(Ne).connect(te),te.connect(en),oe.start(Y),Tt.start(Y),oe.stop(Y+.6),Tt.stop(Y+.6)};function wh(A){if(!jt||On.getAttribute("aria-pressed")!=="true"||A<.6)return;let O=jt.currentTime,Y=jt.createOscillator(),xt=jt.createGain(),Tt=jt.createOscillator(),te=jt.createGain();Y.type="triangle",Y.frequency.setValueAtTime(210,O),Y.frequency.exponentialRampToValueAtTime(95,O+.5),Tt.frequency.value=13,te.gain.setValueAtTime(34,O),te.gain.linearRampToValueAtTime(0,O+.55),Tt.connect(te).connect(Y.frequency),xt.gain.setValueAtTime(1e-4,O),xt.gain.linearRampToValueAtTime(Math.min(.5,A*.07),O+.02),xt.gain.exponentialRampToValueAtTime(5e-4,O+.6),Y.connect(xt).connect(en),Y.start(),Tt.start(),Y.stop(O+.65),Tt.stop(O+.65)}let yc=()=>{On.textContent=On.dataset[(On.dataset.on==="1"?"off":"on")+pr.lang]||On.textContent};addEventListener("idioma",yc);let di=null;["wheel","touchstart","keydown"].forEach(A=>addEventListener(A,()=>di=null,{passive:!0})),An("entrar").onclick=()=>{let A=d.offsetHeight-innerHeight,Y=d.getBoundingClientRect().top+scrollY+A*1.2/xc;if(zi){scrollTo(0,Y);return}di={t:0,from:scrollY,to:Y}},$(),new ResizeObserver($).observe(C);let Yo=0,Ps=0,Zo=A=>{A.U.uG=$t,A.U.uD=Bt,A.mesh.material.uniforms.uG=$t,A.mesh.material.uniforms.uD=Bt,c.add(A.mesh);let O=u;u=A,O&&(O.mesh.visible=!1,Ft=O)},Eh={lo:7588437,hi:20860888},Ah=A=>O=>{y.firstElementChild.style.width=kn(O/Eh[A])*100+"%"},$r=()=>new Promise(A=>requestAnimationFrame(A));async function Mc(){try{let A=new mi,O=new ii(2,2);for(let oe of x.mats)A.add(new Fe(O,oe));a.updateMatrixWorld(),await Promise.all([n.compileAsync(p,a),n.compileAsync(o,a),n.compileAsync(A,Xt),n.compileAsync(Zt,Xt),h.tx.ok,bt]);for(let oe of h.tx.t)n.initTexture(oe),await $r();let Y=new Mn(66,E/B,.02,160),xt=yi(1.2);Y.position.copy(xt[0]),Y.up.copy(xt[3]),Y.lookAt(yi(4)[0]),Y.updateProjectionMatrix(),Y.updateMatrixWorld(),h.update(1.2,0,!0),h.U.uDim.value=1,x.render(n,p,Y,mt,h.L,1.2),await $r(),m.group.visible=!0,h.group.visible=!1,m.update(0,1,-1,-1),Y.position.copy(m.group.position).add(Zr),Y.rotation.set(0,0,0),Y.updateMatrixWorld(),x.render(n,p,Y,mt,m.L,99),h.group.visible=!0,n.setRenderTarget(null),await $r();let Tt=l.a.visible;l.a.visible=!0,a.position.set(0,0,6),a.updateMatrixWorld(),n.setRenderTarget(mt),n.render(o,a),l.a.visible=Tt,await $r();let te=new dn(16,16);for(let oe of[It,zt])n.setRenderTarget(oe),n.clear(),re.tS.value=oe.texture,n.setRenderTarget(te),n.render(Zt,Xt);n.setRenderTarget(null),te.dispose(),O.dispose()}catch(A){console.error(A),n.setRenderTarget(null)}}if(Si){window.__warm=Mc,window.__tx=()=>h.tx.n,window.__load=async A=>{await document.fonts.load("60px Mano"),await document.fonts.load("600 24px Archivo"),m.rotular(Pt()),await bt;let O=await Xo("head_"+A+".png",()=>{});return Zo(O),a.position.set(0,0,60),a.updateMatrixWorld(),c.updateMatrixWorld(!0),O.sort(a),await O.first,f=-99,O.n},window.__draw=(A,O,Y={})=>{if(v=A,Y.pull){let xt=wt[0];xt.g.set(...Y.pull[0],2.3),xt.d.set(...Y.pull[1]),xt.to.copy(xt.d),xt.v.set(0,0,0),xt.on=!0}else wt[0].d.set(0,0,0);return Y.yaw!=null&&(Gt=Y.yaw),Y.look!=null&&(vc(Y.look),lt=!0),b.f=Y.f??-1,b.f>=0&&ft(),vt.o=Y.br||[0,0],h.ev.f=Y.z,ct.o=Y.w||[0,0],Y.m&&(G.seen=!0,G.x=G.fx=G.gx=Y.m[0],G.y=G.fy=G.gy=Y.m[1]),Vn(A,O,1e-4),{tris:n.info.render.triangles}},pr.classList.add("listo");return}let Jo=performance.now(),ki=0,ss=[],Kr=0,Qr=0,ta=1,Ls=null,jo=0,mr=0,Sc=0,Ch=location.hash==="#des"&&/llvmpipe|swiftshader/i.test(s);document.addEventListener("visibilitychange",()=>{jo=1});function bc(A){requestAnimationFrame(bc);let O=(A-Jo)/1e3;Jo=A;let Y=Math.min(O,.05);if(d.getBoundingClientRect().bottom<=0){jt&&en.gain.setTargetAtTime(0,jt.currentTime,.2);return}if(Yo+=Y,di){di.t+=Math.min(O,.2)/21;let oe=kn(di.t);scrollTo(0,ns(di.from,di.to,ns(oe,ge(0,1,oe),.22))),oe>=1&&(di=null)}let xt=d.getBoundingClientRect();if(v=kn(-xt.top/Math.max(1,xt.height-innerHeight))*xc,ki+=(v-ki)*(1-Math.exp(-Y*(zi?60:8))),Math.abs(v-ki)<1e-5&&(ki=v),b.k>.99&&T.scrollTop>B*1.05){Jt.paused||Jt.pause(),ae.paused||ae.pause();return}if(M&&ae._ok&&ae.paused&&b.f>=0&&ae.play().catch(()=>{}),Vn(ki,Yo,Y),jo||O>.8&&!Ch){jo=0,ss.length=0,Kr=0;return}if(ss.push(O),Kr+=O,ss.length<45&&!(Kr>.8&&ss.length>3))return;let Tt=ss.sort((oe,me)=>oe-me)[ss.length>>1];ss.length=0,Kr=0;let te=Math.min(at(),e?b.k>.99?.8:.5:.9);if(ta>0){ta--;return}if(Tt>.0235){if(mr=0,Qr++,Qr<2&&Tt<.045)return;if(Ls&&Math.abs(Tt-.0333)<.0025&&Math.abs(Ls.md-.0333)<.0025){X=Ls.dpr,Ls=null,ta=20,$();return}Ls={md:Tt,dpr:X},Ps=1,(Tt>.028||X<=te)&&Se(Tt>.06||rt&&X<=te*1.15?2:1),X>te&&(X=Math.max(te,X*kn(Math.sqrt(.0155/Tt),.55,.9)),$()),Qr=0,ta=1}else Qr=0,Ls=null,Tt<.0185?mr++:mr=0,Ps&&mr>5&&Sc<3&&(Sc++,mr=0,Ps=0,rt>1&&(rt=1,x.U.uQ.value=re.uQ.value=1)),b.k>.99&&X<te?(X=te,$()):Tt<.0175&&X<at()&&!Ps&&(X=Math.min(at(),X*1.12),$())}let Rh=document.fonts?Promise.all([document.fonts.load("60px Mano"),document.fonts.load("600 24px Archivo")]).catch(()=>{}):0;Promise.resolve(Rh).then(()=>m.rotular(Pt()));let Ih=Mc();try{let A=await Xo("head_lo.png",Ah("lo"));await Promise.race([Ih,new Promise(O=>setTimeout(O,7e3))]),Zo(A)}catch(A){console.error(A),pr.classList.add("no3d");return}if(location.hash==="#des"&&(globalThis.__cal=()=>({gpu:s,deb:r,niv:rt,dpr:+X.toFixed(2),lim:+at().toFixed(2),px:[i.width,i.height],lento:Ps})),requestAnimationFrame(A=>{Jo=A,bc(A)}),await u.first,f=Yo,y.hidden=!0,pr.classList.add("listo"),e&&!(navigator.connection&&navigator.connection.saveData))try{if(await new Promise(O=>setTimeout(O,1600)),r||Ps)return;let A=await Xo("head_hi.png",null,n);for(;ki>.02&&ki<.26||di&&ki<.26;)await new Promise(O=>setTimeout(O,200));A.mesh.visible=!1,A.mesh.material.uniforms.uG=$t,A.mesh.material.uniforms.uD=Bt,c.add(A.mesh),c.updateMatrixWorld(!0),A.sort(a),await A.first,A.mesh.visible=!0,Zo(A)}catch(A){console.error(A)}}Z0().catch(i=>{console.error(i),pr.classList.add("no3d","listo")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
