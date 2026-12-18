(()=>{var Mu=0,jl=1,Su=2;var $l=1,bu=2,Ai=3,ki=0,Dn=1,Mn=2,Xi=0,Ms=1,jr=2,Kl=3,Ql=4,Yi=5,ss=100,Tu=101,wu=102,Eu=103,Au=104,Cu=200,yi=201,Ru=202,Iu=203,za=204,rs=205,Pu=206,Lu=207,Uu=208,Du=209,Nu=210,Fu=211,Ou=212,Bu=213,zu=214,lo=0,co=1,uo=2,Ss=3,ho=4,fo=5,po=6,mo=7,tc=0,ku=1,Vu=2,Mi=0,Hu=1,Gu=2,Wu=3,qu=4,Xu=5,Yu=6,Zu=7;var ec=300,Is=301,Ps=302,go=303,vo=304,$r=306,bs=1e3,is=1001,ka=1002,Cn=1003,Ju=1004;var Kr=1005;var pn=1006,xo=1007;var Nn=1008;var hi=1009,nc=1010,ic=1011,gr=1012,vr=1013,fi=1014,Kn=1015,us=1016,_o=1017,yo=1018,xr=1020,sc=35902,rc=35899,ac=1021,oc=1022,Rn=1023,ar=1026,_r=1027,Qr=1028,Mo=1029,lc=1030,So=1031;var yr=1033,ta=33776,ea=33777,na=33778,ia=33779,bo=35840,To=35841,wo=35842,Eo=35843,Ao=36196,Co=37492,Ro=37496,Io=37808,Po=37809,Lo=37810,Uo=37811,Do=37812,No=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Vo=37819,Ho=37820,Go=37821,Wo=36492,qo=36494,Xo=36495,Yo=36283,Zo=36284,Jo=36285,jo=36286;var Fr=2300,Va=2301,Oa=2302,Wl=2400,ql=2401,Xl=2402;var ju=3200,$u=3201;var Ku=0,Qu=1,In="",ii="srgb",Vi="srgb-linear",Or="linear",Ke="srgb";var ys=7680;var Yl=519,th=512,eh=513,nh=514,cc=515,ih=516,sh=517,rh=518,ah=519,Zl=35044,uc=35048;var Qn="300 es",_i=2e3,Br=2001;var Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xl=Math.PI/180,Ha=180/Math.PI;function sa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function pf(i,t){return(i%t+t)%t}function _l(i,t,e){return(1-e)*i+e*t}function Pr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ce=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],d=r[a+1],x=r[a+2],S=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=x,t[e+3]=S;return}if(f!==S||c!==p||l!==d||h!==x){let g=1-o,u=c*p+l*d+h*x+f*S,R=u>=0?1:-1,A=1-u*u;if(A>Number.EPSILON){let I=Math.sqrt(A),D=Math.atan2(I,u*R);g=Math.sin(g*D)/I,o=Math.sin(o*D)/I}let T=o*R;if(c=c*g+p*T,l=l*g+d*T,h=h*g+x*T,f=f*g+S*T,g===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=I,l*=I,h*=I,f*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],p=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+c*d-l*p,t[e+1]=c*x+h*p+l*f-o*d,t[e+2]=l*x+h*d+o*p-c*f,t[e+3]=h*x-o*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),p=c(n/2),d=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=p*h*f+l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f-p*d*x;break;case"YXZ":this._x=p*h*f+l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f+p*d*x;break;case"ZXY":this._x=p*h*f-l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f-p*d*x;break;case"ZYX":this._x=p*h*f-l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f+p*d*x;break;case"YZX":this._x=p*h*f+l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f-p*d*x;break;case"XZY":this._x=p*h*f-l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new W,su=new Wn,Ee=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],d=n[5],x=n[8],S=s[0],g=s[3],u=s[6],R=s[1],A=s[4],T=s[7],I=s[2],D=s[5],P=s[8];return r[0]=a*S+o*R+c*I,r[3]=a*g+o*A+c*D,r[6]=a*u+o*T+c*P,r[1]=l*S+h*R+f*I,r[4]=l*g+h*A+f*D,r[7]=l*u+h*T+f*P,r[2]=p*S+d*R+x*I,r[5]=p*g+d*A+x*D,r[8]=p*u+d*T+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,d=l*r-a*c,x=e*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=f*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=p*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=d*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Ee;function hc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oh(){let i=or("canvas");return i.style.display="block",i}var ru={};function lr(i){i in ru||(ru[i]=!0,console.warn(i))}function lh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var au=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){let i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:n,transfer:Ke,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),i}var We=mf();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=or("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,cr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=sa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vf=0,bl=new W,Un=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=is,s=is,r=pn,a=Nn,o=Rn,c=hi,l=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=sa(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=ec;Un.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],x=c[9],S=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+S)<.1&&Math.abs(x+g)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,T=(d+1)/2,I=(u+1)/2,D=(h+p)/4,P=(f+S)/4,L=(x+g)/4;return A>T&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=P/n):T>I?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=D/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=L/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-x)*(g-x)+(f-S)*(f-S)+(p-h)*(p-h));return Math.abs(R)<.001&&(R=1),this.x=(g-x)/R,this.y=(f-S)/R,this.z=(p-h)/R,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Un(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),_a.subVectors(this.max,Lr),Ys.subVectors(t.a,Lr),Zs.subVectors(t.b,Lr),Js.subVectors(t.c,Lr),ji.subVectors(Zs,Ys),$i.subVectors(Js,Zs),gs.subVectors(Ys,Js);let e=[0,-ji.z,ji.y,0,-$i.z,$i.y,0,-gs.z,gs.y,ji.z,0,-ji.x,$i.z,0,-$i.x,gs.z,0,-gs.x,-ji.y,ji.x,0,-$i.y,$i.x,0,-gs.y,gs.x,0];return!Tl(e,Ys,Zs,Js,_a)||(e=[1,0,0,0,1,0,0,0,1],!Tl(e,Ys,Zs,Js,_a))?!1:(ya.crossVectors(ji,$i),e=[ya.x,ya.y,ya.z],Tl(e,Ys,Zs,Js,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new W,new W,new W,new W,new W,new W,new W,new W],gi=new W,xa=new as,Ys=new W,Zs=new W,Js=new W,ji=new W,$i=new W,gs=new W,Lr=new W,_a=new W,ya=new W,vs=new W;function Tl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var xf=new as,Ur=new W,wl=new W,ur=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(wl)),this.expandByPoint(Ur.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ni=new W,El=new W,Ma=new W,Ki=new W,Al=new W,Sa=new W,Cl=new W,hr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){El.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Ki.dot(this.direction),c=-Ki.dot(Ma),l=Ki.lengthSq(),h=Math.abs(1-a*a),f,p,d,x;if(h>0)if(f=a*c-o,p=a*o-c,x=r*h,f>=0)if(p>=-x)if(p<=x){let S=1/h;f*=S,p*=S,d=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(El).addScaledVector(Ma,p),d}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){Al.subVectors(e,t),Sa.subVectors(n,t),Cl.crossVectors(Al,Sa);let a=this.direction.dot(Cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,t);let c=o*this.direction.dot(Sa.crossVectors(Ki,Sa));if(c<0)return null;let l=o*this.direction.dot(Al.cross(Ki));if(l<0||c+l>a)return null;let h=-o*Ki.dot(Cl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,p,d,x,S,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,p,d,x,S,g)}set(t,e,n,s,r,a,o,c,l,h,f,p,d,x,S,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=x,u[11]=S,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,d=a*f,x=o*h,S=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=p-S*l,e[9]=-o*c,e[2]=S-p*l,e[6]=x+d*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,d=c*f,x=l*h,S=l*f;e[0]=p+S*o,e[4]=x*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=S+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,d=c*f,x=l*h,S=l*f;e[0]=p-S*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=S-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,d=a*f,x=o*h,S=o*f;e[0]=c*h,e[4]=x*l-d,e[8]=p*l+S,e[1]=c*f,e[5]=S*l+p,e[9]=d*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,d=a*l,x=o*c,S=o*l;e[0]=c*h,e[4]=S-p*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+x,e[10]=p-S*f}else if(t.order==="XZY"){let p=a*c,d=a*l,x=o*c,S=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+S,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=S*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_f,t,yf)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Qi.crossVectors(n,ei),Qi.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Qi.crossVectors(n,ei)),Qi.normalize(),ba.crossVectors(ei,Qi),s[0]=Qi.x,s[4]=ba.x,s[8]=ei.x,s[1]=Qi.y,s[5]=ba.y,s[9]=ei.y,s[2]=Qi.z,s[6]=ba.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],d=n[13],x=n[2],S=n[6],g=n[10],u=n[14],R=n[3],A=n[7],T=n[11],I=n[15],D=s[0],P=s[4],L=s[8],_=s[12],y=s[1],N=s[5],q=s[9],Z=s[13],X=s[2],lt=s[6],H=s[10],ot=s[14],j=s[3],Tt=s[7],It=s[11],Vt=s[15];return r[0]=a*D+o*y+c*X+l*j,r[4]=a*P+o*N+c*lt+l*Tt,r[8]=a*L+o*q+c*H+l*It,r[12]=a*_+o*Z+c*ot+l*Vt,r[1]=h*D+f*y+p*X+d*j,r[5]=h*P+f*N+p*lt+d*Tt,r[9]=h*L+f*q+p*H+d*It,r[13]=h*_+f*Z+p*ot+d*Vt,r[2]=x*D+S*y+g*X+u*j,r[6]=x*P+S*N+g*lt+u*Tt,r[10]=x*L+S*q+g*H+u*It,r[14]=x*_+S*Z+g*ot+u*Vt,r[3]=R*D+A*y+T*X+I*j,r[7]=R*P+A*N+T*lt+I*Tt,r[11]=R*L+A*q+T*H+I*It,r[15]=R*_+A*Z+T*ot+I*Vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],x=t[3],S=t[7],g=t[11],u=t[15];return x*(+r*c*f-s*l*f-r*o*p+n*l*p+s*o*d-n*c*d)+S*(+e*c*d-e*l*p+r*a*p-s*a*d+s*l*h-r*c*h)+g*(+e*l*f-e*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+u*(-s*o*h-e*c*f+e*o*p+s*a*f-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],x=t[12],S=t[13],g=t[14],u=t[15],R=f*g*l-S*p*l+S*c*d-o*g*d-f*c*u+o*p*u,A=x*p*l-h*g*l-x*c*d+a*g*d+h*c*u-a*p*u,T=h*S*l-x*f*l+x*o*d-a*S*d-h*o*u+a*f*u,I=x*f*c-h*S*c-x*o*p+a*S*p+h*o*g-a*f*g,D=e*R+n*A+s*T+r*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return t[0]=R*P,t[1]=(S*p*r-f*g*r-S*s*d+n*g*d+f*s*u-n*p*u)*P,t[2]=(o*g*r-S*c*r+S*s*l-n*g*l-o*s*u+n*c*u)*P,t[3]=(f*c*r-o*p*r-f*s*l+n*p*l+o*s*d-n*c*d)*P,t[4]=A*P,t[5]=(h*g*r-x*p*r+x*s*d-e*g*d-h*s*u+e*p*u)*P,t[6]=(x*c*r-a*g*r-x*s*l+e*g*l+a*s*u-e*c*u)*P,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*d+e*c*d)*P,t[8]=T*P,t[9]=(x*f*r-h*S*r-x*n*d+e*S*d+h*n*u-e*f*u)*P,t[10]=(a*S*r-x*o*r+x*n*l-e*S*l-a*n*u+e*o*u)*P,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*d-e*o*d)*P,t[12]=I*P,t[13]=(h*S*s-x*f*s+x*n*p-e*S*p-h*n*g+e*f*g)*P,t[14]=(x*o*s-a*S*s-x*n*c+e*S*c+a*n*g-e*o*g)*P,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*p+e*o*p)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,d=r*h,x=r*f,S=a*h,g=a*f,u=o*f,R=c*l,A=c*h,T=c*f,I=n.x,D=n.y,P=n.z;return s[0]=(1-(S+u))*I,s[1]=(d+T)*I,s[2]=(x-A)*I,s[3]=0,s[4]=(d-T)*D,s[5]=(1-(p+u))*D,s[6]=(g+R)*D,s[7]=0,s[8]=(x+A)*P,s[9]=(g-R)*P,s[10]=(1-(p+S))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vi.copy(this);let l=1/r,h=1/a,f=1/o;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=_i,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===_i)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Br)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===_i)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Br)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new W,vi=new Ve,_f=new W(0,0,0),yf=new W(1,1,1),Qi=new W,ba=new W,ei=new W,lu=new Ve,cu=new Wn,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mf=0,uu=new W,$s=new Wn,Fi=new Ve,Ta=new W,Dr=new W,Sf=new W,bf=new Wn,hu=new W(1,0,0),fu=new W(0,1,0),du=new W(0,0,1),pu={type:"added"},Tf={type:"removed"},Ks={type:"childadded",child:null},Rl={type:"childremoved",child:null},ci=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new $n,n=new Wn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ee}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Dr,Ta,this.up):Fi.lookAt(Ta,Dr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Fi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ci.DEFAULT_UP=new W(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new W,Oi=new W,Il=new W,Bi=new W,Qs=new W,tr=new W,mu=new W,Pl=new W,Ll=new W,Ul=new W,Dl=new Ue,Nl=new Ue,Fl=new Ue,ns=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Oi.subVectors(n,e),Il.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(Oi),c=xi.dot(Il),l=Oi.dot(Oi),h=Oi.dot(Il),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-o*h)*p,x=(a*h-o*c)*p;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dl.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Fl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Fl,r.z),a}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Oi.subVectors(t,e),xi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),xi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),tr.subVectors(r,n),Pl.subVectors(t,n);let c=Qs.dot(Pl),l=tr.dot(Pl);if(c<=0&&l<=0)return e.copy(n);Ll.subVectors(t,s);let h=Qs.dot(Ll),f=tr.dot(Ll);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Qs,a);Ul.subVectors(t,r);let d=Qs.dot(Ul),x=tr.dot(Ul);if(x>=0&&d<=x)return e.copy(r);let S=d*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(tr,o);let g=h*x-d*f;if(g<=0&&f-h>=0&&d-x>=0)return mu.subVectors(r,s),o=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(mu,o);let u=1/(g+S+p);return a=S*u,o=p*u,e.copy(n).addScaledVector(Qs,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=pf(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ol(a,r,t+1/3),this.g=Ol(a,r,t),this.b=Ol(a,r,t-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return We.workingToColorSpace(zn.copy(this),t),Math.round(Fe(zn.r*255,0,255))*65536+Math.round(Fe(zn.g*255,0,255))*256+Math.round(Fe(zn.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=ii){We.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(wa);let n=_l(ts.h,wa.h,e),s=_l(ts.s,wa.s,e),r=_l(ts.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Ye;Ye.NAMES=ch;var wf=0,Ts=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=Ms,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=rs,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==rs&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new W,Ea=new Ce,Ef=0,jn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array),s=Jn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array),s=Jn(s,this.array),r=Jn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zl&&(t.usage=this.usage),t}};var Vr=class extends jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=0,oi=new Ve,Bl=new ci,er=new W,ni=new as,Nr=new as,En=new W,gn=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(ni.min,Nr.min),ni.expandByPoint(En),En.addVectors(ni.max,Nr.max),ni.expandByPoint(En)):(ni.expandByPoint(Nr.min),ni.expandByPoint(Nr.max))}ni.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)En.fromBufferAttribute(o,l),c&&(er.fromBufferAttribute(t,l),En.add(er)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new W,c[L]=new W;let l=new W,h=new W,f=new W,p=new Ce,d=new Ce,x=new Ce,S=new W,g=new W;function u(L,_,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),p.fromBufferAttribute(r,L),d.fromBufferAttribute(r,_),x.fromBufferAttribute(r,y),h.sub(l),f.sub(l),d.sub(p),x.sub(p);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(S.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(N),o[L].add(S),o[_].add(S),o[y].add(S),c[L].add(g),c[_].add(g),c[y].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let L=0,_=R.length;L<_;++L){let y=R[L],N=y.start,q=y.count;for(let Z=N,X=N+q;Z<X;Z+=3)u(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let A=new W,T=new W,I=new W,D=new W;function P(L){I.fromBufferAttribute(s,L),D.copy(I);let _=o[L];A.copy(_),A.sub(I.multiplyScalar(I.dot(_))).normalize(),T.crossVectors(D,_);let N=T.dot(c[L])<0?-1:1;a.setXYZW(L,A.x,A.y,A.z,N)}for(let L=0,_=R.length;L<_;++L){let y=R[L],N=y.start,q=y.count;for(let Z=N,X=N+q;Z<X;Z+=3)P(t.getX(Z+0)),P(t.getX(Z+1)),P(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,h=new W,f=new W;if(t)for(let p=0,d=t.count;p<d;p+=3){let x=t.getX(p+0),S=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,p=new l.constructor(c.length*h),d=0,x=0;for(let S=0,g=c.length;S<g;S++){o.isInterleavedBufferAttribute?d=c[S]*o.data.stride+o.offset:d=c[S]*h;for(let u=0;u<h;u++)p[x++]=l[d++]}return new jn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new Ve,xs=new hr,Aa=new ur,vu=new W,Ca=new W,Ra=new W,Ia=new W,zl=new W,Pa=new W,xu=new W,La=new W,Be=class extends ci{constructor(t=new gn,e=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(zl.fromBufferAttribute(f,t),a?Pa.addScaledVector(zl,h):Pa.addScaledVector(zl.sub(e),h))}e.add(Pa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Aa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Aa,vu)===null||xs.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=p.length;x<S;x++){let g=p[x],u=a[g.materialIndex],R=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let T=R,I=A;T<I;T+=3){let D=o.getX(T),P=o.getX(T+1),L=o.getX(T+2);s=Ua(this,u,t,n,l,h,f,D,P,L),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let g=x,u=S;g<u;g+=3){let R=o.getX(g),A=o.getX(g+1),T=o.getX(g+2);s=Ua(this,a,t,n,l,h,f,R,A,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=p.length;x<S;x++){let g=p[x],u=a[g.materialIndex],R=Math.max(g.start,d.start),A=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let T=R,I=A;T<I;T+=3){let D=T,P=T+1,L=T+2;s=Ua(this,u,t,n,l,h,f,D,P,L),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),S=Math.min(c.count,d.start+d.count);for(let g=x,u=S;g<u;g+=3){let R=g,A=g+1,T=g+2;s=Ua(this,a,t,n,l,h,f,R,A,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Cf(i,t,e,n,s,r,a,o){let c;if(t.side===Dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ki,o),c===null)return null;La.copy(o),La.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:i}}function Ua(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ca),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Ia);let h=Cf(i,t,e,n,Ca,Ra,Ia,xu);if(h){let f=new W;ns.getBarycoord(xu,Ca,Ra,Ia,f),s&&(h.uv=ns.getInterpolatedAttribute(s,o,c,l,f,new Ce)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,c,l,f,new Ce)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,c,l,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new W,materialIndex:0};ns.getNormal(Ca,Ra,Ia,p.normal),h.face=p,h.barycoord=f}return h}var fr=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],p=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function x(S,g,u,R,A,T,I,D,P,L,_){let y=T/P,N=I/L,q=T/2,Z=I/2,X=D/2,lt=P+1,H=L+1,ot=0,j=0,Tt=new W;for(let It=0;It<H;It++){let Vt=It*N-Z;for(let qt=0;qt<lt;qt++){let Jt=qt*y-q;Tt[S]=Jt*R,Tt[g]=Vt*A,Tt[u]=X,l.push(Tt.x,Tt.y,Tt.z),Tt[S]=0,Tt[g]=0,Tt[u]=D>0?1:-1,h.push(Tt.x,Tt.y,Tt.z),f.push(qt/P),f.push(1-It/L),ot+=1}}for(let It=0;It<L;It++)for(let Vt=0;Vt<P;Vt++){let qt=p+Vt+lt*It,Jt=p+Vt+lt*(It+1),Se=p+(Vt+1)+lt*(It+1),ve=p+(Vt+1)+lt*It;c.push(qt,Jt,ve),c.push(Jt,Se,ve),j+=6}o.addGroup(d,j,_),d+=j,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var uh={clone:Ls,merge:Vn},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gi=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new W,_u=new Ce,yu=new Ce,An=class extends Gi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,_u,yu),e.subVectors(yu,_u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,Xa=class extends ci{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new An(nr,ir,t,e);r.layers=this.layers,this.add(r);let a=new An(nr,ir,t,e);a.layers=this.layers,this.add(a);let o=new An(nr,ir,t,e);o.layers=this.layers,this.add(o);let c=new An(nr,ir,t,e);c.layers=this.layers,this.add(c);let l=new An(nr,ir,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Gr=class extends Un{constructor(t=[],e=Is,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Xi});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===Nn&&(e.minFilter=pn),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kn=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),u=this._getHandJoint(l,S);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&p>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var wi=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ei=class extends Un{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Cn,h=Cn,f,p){super(null,a,o,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class extends jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var kl=new W,Uf=new W,Df=new Ee,li=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kl.subVectors(n,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Df.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new ur,Nf=new Ce(.5,.5),Da=new W,Wr=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],x=r[8],S=r[9],g=r[10],u=r[11],R=r[12],A=r[13],T=r[14],I=r[15];if(s[0].setComponents(l-a,d-h,u-x,I-R).normalize(),s[1].setComponents(l+a,d+h,u+x,I+R).normalize(),s[2].setComponents(l+o,d+f,u+S,I+A).normalize(),s[3].setComponents(l-o,d-f,u-S,I-A).normalize(),n)s[4].setComponents(c,p,g,T).normalize(),s[5].setComponents(l-c,d-p,u-g,I-T).normalize();else if(s[4].setComponents(l-c,d-p,u-g,I-T).normalize(),e===_i)s[5].setComponents(l+c,d+p,u+g,I+T).normalize();else if(e===Br)s[5].setComponents(c,p,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Nf.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Un{constructor(t,e,n,s,r=pn,a=pn,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}};var Xr=class extends Un{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends Un{constructor(t,e,n=fi,s,r,a,o=Cn,c=Cn,l,h=ar,f=1){if(h!==ar&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yr=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var As=class i extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new W,h=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zr=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],x=0,S=[],g=n/2,u=0;R(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(p,3)),this.setAttribute("uv",new we(d,2));function R(){let T=new W,I=new W,D=0,P=(e-t)/n;for(let L=0;L<=r;L++){let _=[],y=L/r,N=y*(e-t)+t;for(let q=0;q<=s;q++){let Z=q/s,X=Z*c+o,lt=Math.sin(X),H=Math.cos(X);I.x=N*lt,I.y=-y*n+g,I.z=N*H,f.push(I.x,I.y,I.z),T.set(lt,P,H).normalize(),p.push(T.x,T.y,T.z),d.push(Z,1-y),_.push(x++)}S.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let y=S[_][L],N=S[_+1][L],q=S[_+1][L+1],Z=S[_][L+1];(t>0||_!==0)&&(h.push(y,N,Z),D+=3),(e>0||_!==r-1)&&(h.push(N,q,Z),D+=3)}l.addGroup(u,D,0),u+=D}function A(T){let I=x,D=new Ce,P=new W,L=0,_=T===!0?t:e,y=T===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*y,0),p.push(0,y,0),d.push(.5,.5),x++;let N=x;for(let q=0;q<=s;q++){let X=q/s*c+o,lt=Math.cos(X),H=Math.sin(X);P.x=_*H,P.y=g*y,P.z=_*lt,f.push(P.x,P.y,P.z),p.push(0,y,0),D.x=lt*.5+.5,D.y=H*.5*y+.5,d.push(D.x,D.y),x++}for(let q=0;q<s;q++){let Z=I+q,X=N+q;T===!0?h.push(X,X+1,Z):h.push(X+1,X,Z),L+=3}l.addGroup(u,L,T===!0?1:2),u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Za=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ce:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,c=new Ve;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function dc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Na=new W,Vl=new dc,Hl=new dc,Gl=new dc,Cs=class extends Za{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);S<1e-4&&(S=1),x<1e-4&&(x=S),g<1e-4&&(g=S),Vl.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,x,S,g),Hl.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,x,S,g),Gl.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,x,S,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Hl.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Gl.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(Vl.calc(c),Hl.calc(c),Gl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ui=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,p=e/c,d=[],x=[],S=[],g=[];for(let u=0;u<h;u++){let R=u*p-a;for(let A=0;A<l;A++){let T=A*f-r;x.push(T,-R,0),S.push(0,0,1),g.push(A/o),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let R=0;R<o;R++){let A=R+l*u,T=R+l*(u+1),I=R+1+l*(u+1),D=R+1+l*u;d.push(A,T,D),d.push(T,I,D)}this.setIndex(d),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(S,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pr=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new W,p=new W,d=[],x=[],S=[],g=[];for(let u=0;u<=n;u++){let R=[],A=u/n,T=0;u===0&&a===0?T=.5/e:u===n&&c===Math.PI&&(T=-.5/e);for(let I=0;I<=e;I++){let D=I/e;f.x=-t*Math.cos(s+D*r)*Math.sin(a+A*o),f.y=t*Math.cos(a+A*o),f.z=t*Math.sin(s+D*r)*Math.sin(a+A*o),x.push(f.x,f.y,f.z),p.copy(f).normalize(),S.push(p.x,p.y,p.z),g.push(D+T,1-A),R.push(l++)}h.push(R)}for(let u=0;u<n;u++)for(let R=0;R<e;R++){let A=h[u][R+1],T=h[u][R],I=h[u+1][R],D=h[u+1][R+1];(u!==0||a>0)&&d.push(A,T,D),(u!==n-1||c<Math.PI)&&d.push(T,I,D)}this.setIndex(d),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(S,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ja=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ff(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,c=2*n-e;break;case Xl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),S=x*x,g=S*x,u=-p*g+2*p*S-p*x,R=(1+p)*g+(-1.5-2*p)*S+(-.5+p)*x+1,A=(-1-d)*g+(1.5+d)*S+.5*x,T=d*g-d*S;for(let I=0;I!==o;++I)r[I]=u*a[h+I]+R*a[l+I]+A*a[c+I]+T*a[f+I];return r}},Ka=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*f+a[c+p]*h;return r}},Qa=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ff(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,p=f-n,d=f+n;for(let x=0;x!==n;++x){let S=e[f+x];if(S!==e[p+x]||S!==e[d+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Va;var os=class extends si{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Fr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="color";var eo=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="number";var no=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Jr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends si{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Fr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="vector";var Ba={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},so=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hh=new so,mr=class{constructor(t){this.manager=t!==void 0?t:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=new WeakMap,ro=class extends mr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=sr.get(a);f===void 0&&(f=[],sr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=or("img");function c(){h(),e&&e(this);let f=sr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Ba.remove(`image:${t}`);let p=sr.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onError&&x.onError(f)}sr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ba.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var qi=class extends mr{constructor(t){super(t)}load(t,e,n,s){let r=new Un,a=new ro(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var ao=class extends Gi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var cs=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oo=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var pc="\\[\\]\\.:\\/",Of=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Bf="[^"+pc.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",mc),kf=/(WCOD+)?/.source.replace("WCOD",Bf),Vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Gf=new RegExp("^"+zf+kf+Vf+Hf+"$"),Wf=["material","materials","bones","map"],Jl=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){let e=Gf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Jl;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);function gc(i,t,e,n){let s=qf(n);switch(e){case ac:return i*t;case Qr:return i*t/s.components*s.byteLength;case Mo:return i*t/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case yr:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:case Eo:return Math.max(i,16)*Math.max(t,8)/4;case bo:case wo:return Math.max(i,8)*Math.max(t,8)/2;case Ao:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case qo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(i){switch(i){case hi:case nc:return{byteLength:1,components:1};case gr:case ic:case us:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case fi:case vr:case Kn:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yf(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<f.length;d++){let x=f[p],S=f[d];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++p,f[p]=S)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let S=f[d];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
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
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,ld=`#ifdef USE_BUMPMAP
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Td="gl_FragColor = linearToOutputTexel( gl_FragColor );",wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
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
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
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
#endif`,Xd=`struct PhysicalMaterial {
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
}`,Yd=`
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,ym=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,wm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:jf,alphamap_pars_fragment:$f,alphatest_fragment:Kf,alphatest_pars_fragment:Qf,aomap_fragment:td,aomap_pars_fragment:ed,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:hd,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:vd,cube_uv_reflection_fragment:xd,defaultnormal_vertex:_d,displacementmap_pars_vertex:yd,displacementmap_vertex:Md,emissivemap_fragment:Sd,emissivemap_pars_fragment:bd,colorspace_fragment:Td,colorspace_pars_fragment:wd,envmap_fragment:Ed,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:kd,envmap_vertex:Id,fog_vertex:Pd,fog_pars_vertex:Ld,fog_fragment:Ud,fog_pars_fragment:Dd,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Wd,lights_physical_fragment:qd,lights_physical_pars_fragment:Xd,lights_fragment_begin:Yd,lights_fragment_maps:Zd,lights_fragment_end:Jd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Qd,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:up,normal_fragment_begin:hp,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:yp,opaque_fragment:Mp,packing:Sp,premultiplied_alpha_fragment:bp,project_vertex:Tp,dithering_fragment:wp,dithering_pars_fragment:Ep,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Pp,shadowmask_pars_fragment:Lp,skinbase_vertex:Up,skinning_pars_vertex:Dp,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:zp,tonemapping_pars_fragment:kp,transmission_fragment:Vp,transmission_pars_fragment:Hp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:qp,worldpos_vertex:Xp,background_vert:Yp,background_frag:Zp,backgroundCube_vert:Jp,backgroundCube_frag:jp,cube_vert:$p,cube_frag:Kp,depth_vert:Qp,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:um,meshmatcap_vert:hm,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:vm,meshphysical_frag:xm,meshtoon_vert:_m,meshtoon_frag:ym,points_vert:Mm,points_frag:Sm,shadow_vert:bm,shadow_frag:Tm,sprite_vert:wm,sprite_frag:Em},Ht={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Ci={basic:{uniforms:Vn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Vn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Vn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Vn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Vn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Vn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Vn([Ht.points,Ht.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Vn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Vn([Ht.common,Ht.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Vn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Vn([Ht.sprite,Ht.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:Vn([Ht.common,Ht.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:Vn([Ht.lights,Ht.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Ci.physical={uniforms:Vn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var $o={r:0,b:0,g:0},Us=new $n,Am=new Ve;function Cm(i,t,e,n,s,r,a){let o=new Ye(0),c=r===!0?0:1,l,h,f=null,p=0,d=null;function x(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?e:t).get(T)),T}function S(A){let T=!1,I=x(A);I===null?u(o,c):I&&I.isColor&&(u(I,1),T=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,T){let I=x(T);I&&(I.isCubeTexture||I.mapping===$r)?(h===void 0&&(h=new Be(new fr(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ls(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(T.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(Us)),h.material.toneMapped=We.getTransfer(I.colorSpace)!==Ke,(f!==I||p!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=I,p=I.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Be(new ui(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ls(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=We.getTransfer(I.colorSpace)!==Ke,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||p!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=I,p=I.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function u(A,T){A.getRGB($o,fc(i)),n.buffers.color.setClear($o.r,$o.g,$o.b,T,a)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,T=1){o.set(A),c=T,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,u(o,c)},render:S,addToRenderList:g,dispose:R}}function Rm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(y,N,q,Z,X){let lt=!1,H=f(Z,q,N);r!==H&&(r=H,l(r.object)),lt=d(y,Z,q,X),lt&&x(y,Z,q,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,T(y,N,q,Z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,N,q){let Z=q.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let lt=X[N.id];lt===void 0&&(lt={},X[N.id]=lt);let H=lt[Z];return H===void 0&&(H=p(c()),lt[Z]=H),H}function p(y){let N=[],q=[],Z=[];for(let X=0;X<e;X++)N[X]=0,q[X]=0,Z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:Z,object:y,attributes:{},index:null}}function d(y,N,q,Z){let X=r.attributes,lt=N.attributes,H=0,ot=q.getAttributes();for(let j in ot)if(ot[j].location>=0){let It=X[j],Vt=lt[j];if(Vt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(Vt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(Vt=y.instanceColor)),It===void 0||It.attribute!==Vt||Vt&&It.data!==Vt.data)return!0;H++}return r.attributesNum!==H||r.index!==Z}function x(y,N,q,Z){let X={},lt=N.attributes,H=0,ot=q.getAttributes();for(let j in ot)if(ot[j].location>=0){let It=lt[j];It===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(It=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(It=y.instanceColor));let Vt={};Vt.attribute=It,It&&It.data&&(Vt.data=It.data),X[j]=Vt,H++}r.attributes=X,r.attributesNum=H,r.index=Z}function S(){let y=r.newAttributes;for(let N=0,q=y.length;N<q;N++)y[N]=0}function g(y){u(y,0)}function u(y,N){let q=r.newAttributes,Z=r.enabledAttributes,X=r.attributeDivisors;q[y]=1,Z[y]===0&&(i.enableVertexAttribArray(y),Z[y]=1),X[y]!==N&&(i.vertexAttribDivisor(y,N),X[y]=N)}function R(){let y=r.newAttributes,N=r.enabledAttributes;for(let q=0,Z=N.length;q<Z;q++)N[q]!==y[q]&&(i.disableVertexAttribArray(q),N[q]=0)}function A(y,N,q,Z,X,lt,H){H===!0?i.vertexAttribIPointer(y,N,q,X,lt):i.vertexAttribPointer(y,N,q,Z,X,lt)}function T(y,N,q,Z){S();let X=Z.attributes,lt=q.getAttributes(),H=N.defaultAttributeValues;for(let ot in lt){let j=lt[ot];if(j.location>=0){let Tt=X[ot];if(Tt===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(Tt=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(Tt=y.instanceColor)),Tt!==void 0){let It=Tt.normalized,Vt=Tt.itemSize,qt=t.get(Tt);if(qt===void 0)continue;let Jt=qt.buffer,Se=qt.type,ve=qt.bytesPerElement,tt=Se===i.INT||Se===i.UNSIGNED_INT||Tt.gpuType===vr;if(Tt.isInterleavedBufferAttribute){let Q=Tt.data,Lt=Q.stride,jt=Tt.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<j.locationSize;mt++)u(j.location+mt,Q.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<j.locationSize;mt++)g(j.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let mt=0;mt<j.locationSize;mt++)A(j.location+mt,Vt/j.locationSize,Se,It,Lt*ve,(jt+Vt/j.locationSize*mt)*ve,tt)}else{if(Tt.isInstancedBufferAttribute){for(let Q=0;Q<j.locationSize;Q++)u(j.location+Q,Tt.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Q=0;Q<j.locationSize;Q++)g(j.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Q=0;Q<j.locationSize;Q++)A(j.location+Q,Vt/j.locationSize,Se,It,Vt*ve,Vt/j.locationSize*Q*ve,tt)}}else if(H!==void 0){let It=H[ot];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(j.location,It);break;case 3:i.vertexAttrib3fv(j.location,It);break;case 4:i.vertexAttrib4fv(j.location,It);break;default:i.vertexAttrib1fv(j.location,It)}}}}R()}function I(){L();for(let y in n){let N=n[y];for(let q in N){let Z=N[q];for(let X in Z)h(Z[X].object),delete Z[X];delete N[q]}delete n[y]}}function D(y){if(n[y.id]===void 0)return;let N=n[y.id];for(let q in N){let Z=N[q];for(let X in Z)h(Z[X].object),delete Z[X];delete N[q]}delete n[y.id]}function P(y){for(let N in n){let q=n[N];if(q[y.id]===void 0)continue;let Z=q[y.id];for(let X in Z)h(Z[X].object),delete Z[X];delete q[y.id]}}function L(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:g,disableUnusedAttributes:R}}function Im(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,n,1)}function c(l,h,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)a(l[x],h[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let x=0;for(let S=0;S<f;S++)x+=h[S]*p[S];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Rn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let L=P===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==hi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Kn&&!L)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:T,vertexTextures:I,maxSamples:D}}function Lm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new li,o=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let x=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let R=r?0:n,A=R*4,T=u.clippingState||null;c.value=T,T=h(x,p,A,d);for(let I=0;I!==A;++I)T[I]=e[I];u.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,x){let S=f!==null?f.length:0,g=null;if(S!==0){if(g=c.value,x!==!0||g===null){let u=d+S*4,R=p.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<u)&&(g=new Float32Array(u));for(let A=0,T=d;A!==S;++A,T+=4)a.copy(f[A]).applyMatrix4(R,o),a.normal.toArray(g,T),g[T+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function Um(i){let t=new WeakMap;function e(a,o){return o===go?a.mapping=Is:o===vo&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===go||o===vo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ya(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Sr=4,fh=[.125,.215,.35,.446,.526,.582],Fs=20,vc=new ao,dh=new Ye,xc=null,_c=0,yc=0,Mc=!1,Ns=(1+Math.sqrt(5))/2,Mr=1/Ns,ph=[new W(-Ns,Mr,0),new W(Ns,Mr,0),new W(-Mr,0,Ns),new W(Mr,0,Ns),new W(0,Ns,-Mr),new W(0,Ns,Mr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Dm=new W,tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dm}=r;xc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,_c,yc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:us,format:Rn,colorSpace:Vi,depthBuffer:!1},s=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nm(r)),this._blurMaterial=Fm(r,t,e)}return s}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,s,r){let c=new An(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(dh),f.toneMapping=Mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let S=new ws({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),g=new Be(new fr,S),u=!1,R=t.background;R?R.isColor&&(S.color.copy(R),t.background=null,u=!0):(S.color.copy(dh),u=!0);for(let A=0;A<6;A++){let T=A%3;T===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):T===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let I=this._cubeSize;Ko(s,T*I,A>2?I:0,I,I),f.setRenderTarget(s),u&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=R}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Is||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ko(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ph[(s-r-1)%ph.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Be(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),S=r/x,g=isFinite(r)?1+Math.floor(h*S):Fs;g>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fs}`);let u=[],R=0;for(let P=0;P<Fs;++P){let L=P/S,_=Math.exp(-L*L/2);u.push(_),P===0?R+=_:P<g&&(R+=2*_)}for(let P=0;P<u.length;P++)u[P]=u[P]/R;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:A}=this;p.dTheta.value=x,p.mipInt.value=A-n;let T=this._sizeLods[s],I=3*T*(s>A-Sr?s-A+Sr:0),D=4*(this._cubeSize-T);Ko(e,I,D,3*T,2*T),c.setRenderTarget(e),c.render(f,vc)}};function Nm(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Sr?c=fh[a-i+Sr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,S=3,g=2,u=1,R=new Float32Array(S*x*d),A=new Float32Array(g*x*d),T=new Float32Array(u*x*d);for(let D=0;D<d;D++){let P=D%3*2/3-1,L=D>2?0:-1,_=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];R.set(_,S*x*D),A.set(p,g*x*D);let y=[D,D,D,D,D,D];T.set(y,u*x*D)}let I=new gn;I.setAttribute("position",new jn(R,S)),I.setAttribute("uv",new jn(A,g)),I.setAttribute("faceIndex",new jn(T,u)),t.push(I),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(i,t,e){let n=new _n(i,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fm(i,t,e){let n=new Float32Array(Fs),s=new W(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function gh(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function vh(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===go||c===vo,h=c===Is||c===Ps;if(l||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new tl(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new tl(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,t,e,n){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,x=f.attributes.position,S=0;if(d!==null){let R=d.array;S=d.version;for(let A=0,T=R.length;A<T;A+=3){let I=R[A+0],D=R[A+1],P=R[A+2];p.push(I,D,D,P,P,I)}}else if(x!==void 0){let R=x.array;S=x.version;for(let A=0,T=R.length/3-1;A<T;A+=3){let I=A+0,D=A+1,P=A+2;p.push(I,D,D,P,P,I)}}else return;let g=new(hc(p)?Hr:Vr)(p,1);g.version=S;let u=r.get(f);u&&t.remove(u),r.set(f,g)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function km(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function l(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,p*a,x),e.update(d,n,x))}function h(p,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,x);let g=0;for(let u=0;u<x;u++)g+=d[u];e.update(g,n,1)}function f(p,d,x,S){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/a,d[u],S[u]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,S,0,x);let u=0;for(let R=0;R<x;R++)u+=d[R]*S[R];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Vm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let _=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],A=0;d===!0&&(A=1),x===!0&&(A=2),S===!0&&(A=3);let T=o.attributes.position.count*A,I=1;T>t.maxTextureSize&&(I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let D=new Float32Array(T*I*4*f),P=new zr(D,T,I,f);P.type=Kn,P.needsUpdate=!0;let L=A*4;for(let y=0;y<f;y++){let N=g[y],q=u[y],Z=R[y],X=T*I*4*y;for(let lt=0;lt<N.count;lt++){let H=lt*L;d===!0&&(s.fromBufferAttribute(N,lt),D[X+H+0]=s.x,D[X+H+1]=s.y,D[X+H+2]=s.z,D[X+H+3]=0),x===!0&&(s.fromBufferAttribute(q,lt),D[X+H+4]=s.x,D[X+H+5]=s.y,D[X+H+6]=s.z,D[X+H+7]=0),S===!0&&(s.fromBufferAttribute(Z,lt),D[X+H+8]=s.x,D[X+H+9]=s.y,D[X+H+10]=s.z,D[X+H+11]=Z.itemSize===4?s.w:1)}}p={count:f,texture:P,size:new Ce(T,I)},n.set(o,p),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let S=0;S<l.length;S++)d+=l[S];let x=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Gm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Fh=new Un,xh=new Es(1,1),Oh=new zr,Bh=new qa,zh=new Gr,_h=[],yh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),bh=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function Zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),bn(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),bn(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),bn(e,n)}}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function e0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function r0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xh.compareFunction=cc,r=xh):r=Fh,e.setTexture2D(t||r,s)}function a0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bh,s)}function o0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function l0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Oh,s)}function c0(i){switch(i){case 5126:return Wm;case 35664:return qm;case 35665:return Xm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return jm;case 5124:case 35670:return $m;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function u0(i,t){i.uniform1fv(this.addr,t)}function h0(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function f0(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function d0(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function p0(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m0(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g0(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v0(i,t){i.uniform1iv(this.addr,t)}function x0(i,t){i.uniform2iv(this.addr,t)}function _0(i,t){i.uniform3iv(this.addr,t)}function y0(i,t){i.uniform4iv(this.addr,t)}function M0(i,t){i.uniform1uiv(this.addr,t)}function S0(i,t){i.uniform2uiv(this.addr,t)}function b0(i,t){i.uniform3uiv(this.addr,t)}function T0(i,t){i.uniform4uiv(this.addr,t)}function w0(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fh,r[a])}function E0(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bh,r[a])}function A0(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||zh,r[a])}function C0(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Oh,r[a])}function R0(i){switch(i){case 5126:return u0;case 35664:return h0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return v0;case 35667:case 35671:return x0;case 35668:case 35672:return _0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return S0;case 36295:return b0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R0(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function I0(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Th(e,l===void 0?new bc(o,i,t):new Tc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new wc(o),Th(e,f)),e=f}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);I0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var P0=37297,L0=0;function U0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Eh=new Ee;function D0(i){We._getMatrix(Eh,We.workingColorSpace,i);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+U0(i.getShaderSource(t),o)}else return r}function N0(i,t){let e=D0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F0(i,t){let e;switch(t){case Hu:e="Linear";break;case Gu:e="Reinhard";break;case Wu:e="Cineon";break;case qu:e="ACESFilmic";break;case Yu:e="AgX";break;case Zu:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new W;function O0(){We.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function z0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ra(i){return i!==""}function Ch(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(V0,G0)}var H0=new Map;function G0(i,t){let e=Re[t];if(e===void 0){let n=H0.get(t);if(n!==void 0)e=Re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(W0,q0)}function q0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function X0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ps:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function J0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Vu:t="ENVMAP_BLENDING_ADD";break}return t}function j0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=X0(e),l=Y0(e),h=Z0(e),f=J0(e),p=j0(e),d=B0(e),x=z0(r),S=s.createProgram(),g,u,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ra).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ra).join(`
`),u.length>0&&(u+=`
`)):(g=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),u=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Mi?F0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,N0("linearToOutputTexel",e.outputColorSpace),O0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=Ec(a),a=Ch(a,e),a=Rh(a,e),o=Ec(o),o=Ch(o,e),o=Rh(o,e),a=Ih(a),o=Ih(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===Qn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let A=R+g+a,T=R+u+o,I=wh(s,s.VERTEX_SHADER,A),D=wh(s,s.FRAGMENT_SHADER,T);s.attachShader(S,I),s.attachShader(S,D),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function P(N){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(S)||"",Z=s.getShaderInfoLog(I)||"",X=s.getShaderInfoLog(D)||"",lt=q.trim(),H=Z.trim(),ot=X.trim(),j=!0,Tt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,I,D);else{let It=Ah(s,I,"vertex"),Vt=Ah(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+lt+`
`+It+`
`+Vt)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(H===""||ot==="")&&(Tt=!1);Tt&&(N.diagnostics={runnable:j,programLog:lt,vertexShader:{log:H,prefix:g},fragmentShader:{log:ot,prefix:u}})}s.deleteShader(I),s.deleteShader(D),L=new br(s,S),_=k0(s,S)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(S,P0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L0++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=I,this.fragmentShader=D,this}var K0=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function Q0(i,t,e,n,s,r,a){let o=new kr,c=new Ac,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,N,q,Z){let X=q.fog,lt=Z.geometry,H=_.isMeshStandardMaterial?q.environment:null,ot=(_.isMeshStandardMaterial?e:t).get(_.envMap||H),j=ot&&ot.mapping===$r?ot.image.height:null,Tt=x[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let It=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Vt=It!==void 0?It.length:0,qt=0;lt.morphAttributes.position!==void 0&&(qt=1),lt.morphAttributes.normal!==void 0&&(qt=2),lt.morphAttributes.color!==void 0&&(qt=3);let Jt,Se,ve,tt;if(Tt){let k=Ci[Tt];Jt=k.vertexShader,Se=k.fragmentShader}else Jt=_.vertexShader,Se=_.fragmentShader,c.update(_),ve=c.getVertexShaderID(_),tt=c.getFragmentShaderID(_);let Q=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),jt=Z.isInstancedMesh===!0,mt=Z.isBatchedMesh===!0,pe=!!_.map,ue=!!_.matcap,U=!!ot,xe=!!_.aoMap,se=!!_.lightMap,oe=!!_.bumpMap,Gt=!!_.normalMap,kt=!!_.displacementMap,Bt=!!_.emissiveMap,de=!!_.metalnessMap,qe=!!_.roughnessMap,K=_.anisotropy>0,v=_.clearcoat>0,m=_.dispersion>0,F=_.iridescence>0,z=_.sheen>0,st=_.transmission>0,G=K&&!!_.anisotropyMap,pt=v&&!!_.clearcoatMap,ct=v&&!!_.clearcoatNormalMap,bt=v&&!!_.clearcoatRoughnessMap,At=F&&!!_.iridescenceMap,gt=F&&!!_.iridescenceThicknessMap,Ct=z&&!!_.sheenColorMap,ne=z&&!!_.sheenRoughnessMap,Wt=!!_.specularMap,Et=!!_.specularColorMap,$t=!!_.specularIntensityMap,B=st&&!!_.transmissionMap,vt=st&&!!_.thicknessMap,dt=!!_.gradientMap,Xt=!!_.alphaMap,_t=_.alphaTest>0,xt=!!_.alphaHash,Mt=!!_.extensions,_e=Mi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_e=i.toneMapping);let w={shaderID:Tt,shaderType:_.type,shaderName:_.name,vertexShader:Jt,fragmentShader:Se,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:mt,batchingColor:mt&&Z._colorsTexture!==null,instancing:jt,instancingColor:jt&&Z.instanceColor!==null,instancingMorph:jt&&Z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Vi,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:ue,envMap:U,envMapMode:U&&ot.mapping,envMapCubeUVHeight:j,aoMap:xe,lightMap:se,bumpMap:oe,normalMap:Gt,displacementMap:p&&kt,emissiveMap:Bt,normalMapObjectSpace:Gt&&_.normalMapType===Qu,normalMapTangentSpace:Gt&&_.normalMapType===Ku,metalnessMap:de,roughnessMap:qe,anisotropy:K,anisotropyMap:G,clearcoat:v,clearcoatMap:pt,clearcoatNormalMap:ct,clearcoatRoughnessMap:bt,dispersion:m,iridescence:F,iridescenceMap:At,iridescenceThicknessMap:gt,sheen:z,sheenColorMap:Ct,sheenRoughnessMap:ne,specularMap:Wt,specularColorMap:Et,specularIntensityMap:$t,transmission:st,transmissionMap:B,thicknessMap:vt,gradientMap:dt,opaque:_.transparent===!1&&_.blending===Ms&&_.alphaToCoverage===!1,alphaMap:Xt,alphaTest:_t,alphaHash:xt,combine:_.combine,mapUv:pe&&S(_.map.channel),aoMapUv:xe&&S(_.aoMap.channel),lightMapUv:se&&S(_.lightMap.channel),bumpMapUv:oe&&S(_.bumpMap.channel),normalMapUv:Gt&&S(_.normalMap.channel),displacementMapUv:kt&&S(_.displacementMap.channel),emissiveMapUv:Bt&&S(_.emissiveMap.channel),metalnessMapUv:de&&S(_.metalnessMap.channel),roughnessMapUv:qe&&S(_.roughnessMap.channel),anisotropyMapUv:G&&S(_.anisotropyMap.channel),clearcoatMapUv:pt&&S(_.clearcoatMap.channel),clearcoatNormalMapUv:ct&&S(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&S(_.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&S(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&S(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&S(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&S(_.sheenRoughnessMap.channel),specularMapUv:Wt&&S(_.specularMap.channel),specularColorMapUv:Et&&S(_.specularColorMap.channel),specularIntensityMapUv:$t&&S(_.specularIntensityMap.channel),transmissionMapUv:B&&S(_.transmissionMap.channel),thicknessMapUv:vt&&S(_.thicknessMap.channel),alphaMapUv:Xt&&S(_.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Gt||K),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!lt.attributes.uv&&(pe||Xt),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Lt,skinning:Z.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:qt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&We.getTransfer(_.map.colorSpace)===Ke,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&We.getTransfer(_.emissiveMap.colorSpace)===Ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mn,flipSided:_.side===Dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&_.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return w.vertexUv1s=l.has(1),w.vertexUv2s=l.has(2),w.vertexUv3s=l.has(3),l.clear(),w}function u(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)y.push(N),y.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(R(y,_),A(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function R(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function A(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function T(_){let y=x[_.type],N;if(y){let q=Ci[y];N=uh.clone(q.uniforms)}else N=_.uniforms;return N}function I(_,y){let N;for(let q=0,Z=h.length;q<Z;q++){let X=h[q];if(X.cacheKey===y){N=X,++N.usedTimes;break}}return N===void 0&&(N=new $0(i,y,_,r),h.push(N)),N}function D(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function P(_){c.remove(_)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:T,acquireProgram:I,releaseProgram:D,releaseShaderCache:P,programs:h,dispose:L}}function tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,p,d,x,S,g){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:S,group:g},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=S,u.group=g),t++,u}function o(f,p,d,x,S,g){let u=a(f,p,d,x,S,g);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,x,S,g){let u=a(f,p,d,x,S,g);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||eg),n.length>1&&n.sort(p||Lh),s.length>1&&s.sort(p||Lh)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Uh,i.set(n,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ye};break;case"SpotLight":e={position:new W,direction:new W,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":e={color:new Ye,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rg=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function og(i){let t=new ig,e=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new Ve,a=new Ve;function o(l){let h=0,f=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,x=0,S=0,g=0,u=0,R=0,A=0,T=0,I=0,D=0,P=0;l.sort(ag);for(let _=0,y=l.length;_<y;_++){let N=l[_],q=N.color,Z=N.intensity,X=N.distance,lt=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=q.r*Z,f+=q.g*Z,p+=q.b*Z;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],Z);P++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ot=N.shadow,j=e.get(N);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=lt,n.directionalShadowMatrix[d]=N.shadow.matrix,R++}n.directional[d]=H,d++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(q).multiplyScalar(Z),H.distance=X,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[S]=H;let ot=N.shadow;if(N.map&&(n.spotLightMap[I]=N.map,I++,ot.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[S]=ot.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=lt,T++}S++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(q).multiplyScalar(Z),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=H,g++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let ot=N.shadow,j=e.get(N);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=lt,n.pointShadowMatrix[x]=N.shadow.matrix,A++}n.point[x]=H,x++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(Z),H.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[u]=H,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let L=n.hash;(L.directionalLength!==d||L.pointLength!==x||L.spotLength!==S||L.rectAreaLength!==g||L.hemiLength!==u||L.numDirectionalShadows!==R||L.numPointShadows!==A||L.numSpotShadows!==T||L.numSpotMaps!==I||L.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=S,n.rectArea.length=g,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=T+I-D,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,L.directionalLength=d,L.pointLength=x,L.spotLength=S,L.rectAreaLength=g,L.hemiLength=u,L.numDirectionalShadows=R,L.numPointShadows=A,L.numSpotShadows=T,L.numSpotMaps=I,L.numLightProbes=P,n.version=rg++)}function c(l,h){let f=0,p=0,d=0,x=0,S=0,g=h.matrixWorldInverse;for(let u=0,R=l.length;u<R;u++){let A=l[u];if(A.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(A.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(A.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(g),S++}}}return{setup:o,setupView:c,state:n}}function Dh(i){let t=new og(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function lg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dh(i),t.set(s,[o])):r>=a.length?(o=new Dh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function hg(i,t,e){let n=new Wr,s=new Ce,r=new Ce,a=new Ue,o=new Ja({depthPacking:$u}),c=new ja,l={},h=e.maxTextureSize,f={[ki]:Dn,[Dn]:ki,[Mn]:Mn},p=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:cg,fragmentShader:ug}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new gn;x.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Be(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let u=this.type;this.render=function(D,P,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Xi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Z=u!==Ai&&this.type===Ai,X=u===Ai&&this.type!==Ai;for(let lt=0,H=D.length;lt<H;lt++){let ot=D[lt],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Tt=j.getFrameExtents();if(s.multiply(Tt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Tt.x),s.x=r.x*Tt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Tt.y),s.y=r.y*Tt.y,j.mapSize.y=r.y)),j.map===null||Z===!0||X===!0){let Vt=this.type!==Ai?{minFilter:Cn,magFilter:Cn}:{};j.map!==null&&j.map.dispose(),j.map=new _n(s.x,s.y,Vt),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let It=j.getViewportCount();for(let Vt=0;Vt<It;Vt++){let qt=j.getViewport(Vt);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),q.viewport(a),j.updateMatrices(ot,Vt),n=j.getFrustum(),T(P,L,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===Ai&&R(j,L),j.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(_,y,N)};function R(D,P){let L=t.update(S);p.defines.VSM_SAMPLES!==D.blurSamples&&(p.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new _n(s.x,s.y)),p.uniforms.shadow_pass.value=D.map.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(P,null,L,p,S,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(P,null,L,d,S,null)}function A(D,P,L,_){let y=null,N=L.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)y=N;else if(y=L.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let q=y.uuid,Z=P.uuid,X=l[q];X===void 0&&(X={},l[q]=X);let lt=X[Z];lt===void 0&&(lt=y.clone(),X[Z]=lt,P.addEventListener("dispose",I)),y=lt}if(y.visible=P.visible,y.wireframe=P.wireframe,_===Ai?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:f[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let q=i.properties.get(y);q.light=L}return y}function T(D,P,L,_,y){if(D.visible===!1)return;if(D.layers.test(P.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&y===Ai)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,D.matrixWorld);let Z=t.update(D),X=D.material;if(Array.isArray(X)){let lt=Z.groups;for(let H=0,ot=lt.length;H<ot;H++){let j=lt[H],Tt=X[j.materialIndex];if(Tt&&Tt.visible){let It=A(D,Tt,_,y);D.onBeforeShadow(i,D,P,L,Z,It,j),i.renderBufferDirect(L,null,Z,It,D,j),D.onAfterShadow(i,D,P,L,Z,It,j)}}}else if(X.visible){let lt=A(D,X,_,y);D.onBeforeShadow(i,D,P,L,Z,lt,null),i.renderBufferDirect(L,null,Z,lt,D,null),D.onAfterShadow(i,D,P,L,Z,lt,null)}}let q=D.children;for(let Z=0,X=q.length;Z<X;Z++)T(q[Z],P,L,_,y)}function I(D){D.target.removeEventListener("dispose",I);for(let L in l){let _=l[L],y=D.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var fg={[lo]:co,[uo]:po,[ho]:mo,[Ss]:fo,[co]:lo,[po]:uo,[mo]:ho,[fo]:Ss};function dg(i,t){function e(){let B=!1,vt=new Ue,dt=null,Xt=new Ue(0,0,0,0);return{setMask:function(_t){dt!==_t&&!B&&(i.colorMask(_t,_t,_t,_t),dt=_t)},setLocked:function(_t){B=_t},setClear:function(_t,xt,Mt,_e,w){w===!0&&(_t*=_e,xt*=_e,Mt*=_e),vt.set(_t,xt,Mt,_e),Xt.equals(vt)===!1&&(i.clearColor(_t,xt,Mt,_e),Xt.copy(vt))},reset:function(){B=!1,dt=null,Xt.set(-1,0,0,0)}}}function n(){let B=!1,vt=!1,dt=null,Xt=null,_t=null;return{setReversed:function(xt){if(vt!==xt){let Mt=t.get("EXT_clip_control");xt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),vt=xt;let _e=_t;_t=null,this.setClear(_e)}},getReversed:function(){return vt},setTest:function(xt){xt?Q(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(xt){dt!==xt&&!B&&(i.depthMask(xt),dt=xt)},setFunc:function(xt){if(vt&&(xt=fg[xt]),Xt!==xt){switch(xt){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=xt}},setLocked:function(xt){B=xt},setClear:function(xt){_t!==xt&&(vt&&(xt=1-xt),i.clearDepth(xt),_t=xt)},reset:function(){B=!1,dt=null,Xt=null,_t=null,vt=!1}}}function s(){let B=!1,vt=null,dt=null,Xt=null,_t=null,xt=null,Mt=null,_e=null,w=null;return{setTest:function(k){B||(k?Q(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(k){vt!==k&&!B&&(i.stencilMask(k),vt=k)},setFunc:function(k,$,E){(dt!==k||Xt!==$||_t!==E)&&(i.stencilFunc(k,$,E),dt=k,Xt=$,_t=E)},setOp:function(k,$,E){(xt!==k||Mt!==$||_e!==E)&&(i.stencilOp(k,$,E),xt=k,Mt=$,_e=E)},setLocked:function(k){B=k},setClear:function(k){w!==k&&(i.clearStencil(k),w=k)},reset:function(){B=!1,vt=null,dt=null,Xt=null,_t=null,xt=null,Mt=null,_e=null,w=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],x=null,S=!1,g=null,u=null,R=null,A=null,T=null,I=null,D=null,P=new Ye(0,0,0),L=0,_=!1,y=null,N=null,q=null,Z=null,X=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ot>=2);let Tt=null,It={},Vt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Jt=new Ue().fromArray(Vt),Se=new Ue().fromArray(qt);function ve(B,vt,dt,Xt){let _t=new Uint8Array(4),xt=i.createTexture();i.bindTexture(B,xt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<dt;Mt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(vt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return xt}let tt={};tt[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ss),oe(!1),Gt(jl),Q(i.CULL_FACE),xe(Xi);function Q(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Lt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function jt(B,vt){return f[B]!==vt?(i.bindFramebuffer(B,vt),f[B]=vt,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function mt(B,vt){let dt=d,Xt=!1;if(B){dt=p.get(vt),dt===void 0&&(dt=[],p.set(vt,dt));let _t=B.textures;if(dt.length!==_t.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Mt=_t.length;xt<Mt;xt++)dt[xt]=i.COLOR_ATTACHMENT0+xt;dt.length=_t.length,Xt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(dt)}function pe(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let ue={[ss]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};ue[Eu]=i.MIN,ue[Au]=i.MAX;let U={[Cu]:i.ZERO,[yi]:i.ONE,[Ru]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[rs]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(B,vt,dt,Xt,_t,xt,Mt,_e,w,k){if(B===Xi){S===!0&&(Lt(i.BLEND),S=!1);return}if(S===!1&&(Q(i.BLEND),S=!0),B!==Yi){if(B!==g||k!==_){if((u!==ss||T!==ss)&&(i.blendEquation(i.FUNC_ADD),u=ss,T=ss),k)switch(B){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}R=null,A=null,I=null,D=null,P.set(0,0,0),L=0,g=B,_=k}return}_t=_t||vt,xt=xt||dt,Mt=Mt||Xt,(vt!==u||_t!==T)&&(i.blendEquationSeparate(ue[vt],ue[_t]),u=vt,T=_t),(dt!==R||Xt!==A||xt!==I||Mt!==D)&&(i.blendFuncSeparate(U[dt],U[Xt],U[xt],U[Mt]),R=dt,A=Xt,I=xt,D=Mt),(_e.equals(P)===!1||w!==L)&&(i.blendColor(_e.r,_e.g,_e.b,w),P.copy(_e),L=w),g=B,_=!1}function se(B,vt){B.side===Mn?Lt(i.CULL_FACE):Q(i.CULL_FACE);let dt=B.side===Dn;vt&&(dt=!dt),oe(dt),B.blending===Ms&&B.transparent===!1?xe(Xi):xe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Xt=B.stencilWrite;o.setTest(Xt),Xt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function Gt(B){B!==Mu?(Q(i.CULL_FACE),B!==N&&(B===jl?i.cullFace(i.BACK):B===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),N=B}function kt(B){B!==q&&(H&&i.lineWidth(B),q=B)}function Bt(B,vt,dt){B?(Q(i.POLYGON_OFFSET_FILL),(Z!==vt||X!==dt)&&(i.polygonOffset(vt,dt),Z=vt,X=dt)):Lt(i.POLYGON_OFFSET_FILL)}function de(B){B?Q(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function qe(B){B===void 0&&(B=i.TEXTURE0+lt-1),Tt!==B&&(i.activeTexture(B),Tt=B)}function K(B,vt,dt){dt===void 0&&(Tt===null?dt=i.TEXTURE0+lt-1:dt=Tt);let Xt=It[dt];Xt===void 0&&(Xt={type:void 0,texture:void 0},It[dt]=Xt),(Xt.type!==B||Xt.texture!==vt)&&(Tt!==dt&&(i.activeTexture(dt),Tt=dt),i.bindTexture(B,vt||tt[B]),Xt.type=B,Xt.texture=vt)}function v(){let B=It[Tt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(B){Jt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Jt.copy(B))}function ne(B){Se.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Se.copy(B))}function Wt(B,vt){let dt=l.get(vt);dt===void 0&&(dt=new WeakMap,l.set(vt,dt));let Xt=dt.get(B);Xt===void 0&&(Xt=i.getUniformBlockIndex(vt,B.name),dt.set(B,Xt))}function Et(B,vt){let Xt=l.get(vt).get(B);c.get(vt)!==Xt&&(i.uniformBlockBinding(vt,Xt,B.__bindingPointIndex),c.set(vt,Xt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Tt=null,It={},f={},p=new WeakMap,d=[],x=null,S=!1,g=null,u=null,R=null,A=null,T=null,I=null,D=null,P=new Ye(0,0,0),L=0,_=!1,y=null,N=null,q=null,Z=null,X=null,Jt.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Lt,bindFramebuffer:jt,drawBuffers:mt,useProgram:pe,setBlending:xe,setMaterial:se,setFlipSided:oe,setCullFace:Gt,setLineWidth:kt,setPolygonOffset:Bt,setScissorTest:de,activeTexture:qe,bindTexture:K,unbindTexture:v,compressedTexImage2D:m,compressedTexImage3D:F,texImage2D:At,texImage3D:gt,updateUBOMapping:Wt,uniformBlockBinding:Et,texStorage2D:ct,texStorage3D:bt,texSubImage2D:z,texSubImage3D:st,compressedTexSubImage2D:G,compressedTexSubImage3D:pt,scissor:Ct,viewport:ne,reset:$t}}function pg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(v,m){return d?new OffscreenCanvas(v,m):or("canvas")}function S(v,m,F){let z=1,st=K(v);if((st.width>F||st.height>F)&&(z=F/Math.max(st.width,st.height)),z<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let G=Math.floor(z*st.width),pt=Math.floor(z*st.height);f===void 0&&(f=x(G,pt));let ct=m?x(G,pt):f;return ct.width=G,ct.height=pt,ct.getContext("2d").drawImage(v,0,0,G,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+G+"x"+pt+")."),ct}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),v;return v}function g(v){return v.generateMipmaps}function u(v){i.generateMipmap(v)}function R(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(v,m,F,z,st=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let G=m;if(m===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8)),m===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),m===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8)),m===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),m===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),m===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),m===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),m===i.RGBA){let pt=st?Or:We.getTransfer(z);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=pt===Ke?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function T(v,m){let F;return v?m===null||m===fi||m===xr?F=i.DEPTH24_STENCIL8:m===Kn?F=i.DEPTH32F_STENCIL8:m===gr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===fi||m===xr?F=i.DEPTH_COMPONENT24:m===Kn?F=i.DEPTH_COMPONENT32F:m===gr&&(F=i.DEPTH_COMPONENT16),F}function I(v,m){return g(v)===!0||v.isFramebufferTexture&&v.minFilter!==Cn&&v.minFilter!==pn?Math.log2(Math.max(m.width,m.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?m.mipmaps.length:1}function D(v){let m=v.target;m.removeEventListener("dispose",D),L(m),m.isVideoTexture&&h.delete(m)}function P(v){let m=v.target;m.removeEventListener("dispose",P),y(m)}function L(v){let m=n.get(v);if(m.__webglInit===void 0)return;let F=v.source,z=p.get(F);if(z){let st=z[m.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(v),Object.keys(z).length===0&&p.delete(F)}n.remove(v)}function _(v){let m=n.get(v);i.deleteTexture(m.__webglTexture);let F=v.source,z=p.get(F);delete z[m.__cacheKey],a.memory.textures--}function y(v){let m=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(m.__webglFramebuffer[z]))for(let st=0;st<m.__webglFramebuffer[z].length;st++)i.deleteFramebuffer(m.__webglFramebuffer[z][st]);else i.deleteFramebuffer(m.__webglFramebuffer[z]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[z])}else{if(Array.isArray(m.__webglFramebuffer))for(let z=0;z<m.__webglFramebuffer.length;z++)i.deleteFramebuffer(m.__webglFramebuffer[z]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let z=0;z<m.__webglColorRenderbuffer.length;z++)m.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[z]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let F=v.textures;for(let z=0,st=F.length;z<st;z++){let G=n.get(F[z]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(F[z])}n.remove(v)}let N=0;function q(){N=0}function Z(){let v=N;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),N+=1,v}function X(v){let m=[];return m.push(v.wrapS),m.push(v.wrapT),m.push(v.wrapR||0),m.push(v.magFilter),m.push(v.minFilter),m.push(v.anisotropy),m.push(v.internalFormat),m.push(v.format),m.push(v.type),m.push(v.generateMipmaps),m.push(v.premultiplyAlpha),m.push(v.flipY),m.push(v.unpackAlignment),m.push(v.colorSpace),m.join()}function lt(v,m){let F=n.get(v);if(v.isVideoTexture&&de(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&F.__version!==v.version){let z=v.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(F,v,m);return}}else v.isExternalTexture&&(F.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+m)}function H(v,m){let F=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&F.__version!==v.version){tt(F,v,m);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+m)}function ot(v,m){let F=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&F.__version!==v.version){tt(F,v,m);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+m)}function j(v,m){let F=n.get(v);if(v.version>0&&F.__version!==v.version){Q(F,v,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+m)}let Tt={[bs]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},It={[Cn]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},Vt={[th]:i.NEVER,[ah]:i.ALWAYS,[eh]:i.LESS,[cc]:i.LEQUAL,[nh]:i.EQUAL,[rh]:i.GEQUAL,[ih]:i.GREATER,[sh]:i.NOTEQUAL};function qt(v,m){if(m.type===Kn&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===pn||m.magFilter===xo||m.magFilter===Kr||m.magFilter===Nn||m.minFilter===pn||m.minFilter===xo||m.minFilter===Kr||m.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,Tt[m.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,Tt[m.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,Tt[m.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,It[m.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,It[m.minFilter]),m.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Vt[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Cn||m.minFilter!==Kr&&m.minFilter!==Nn||m.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Jt(v,m){let F=!1;v.__webglInit===void 0&&(v.__webglInit=!0,m.addEventListener("dispose",D));let z=m.source,st=p.get(z);st===void 0&&(st={},p.set(z,st));let G=X(m);if(G!==v.__cacheKey){st[G]===void 0&&(st[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),st[G].usedTimes++;let pt=st[v.__cacheKey];pt!==void 0&&(st[v.__cacheKey].usedTimes--,pt.usedTimes===0&&_(m)),v.__cacheKey=G,v.__webglTexture=st[G].texture}return F}function Se(v,m,F){return Math.floor(Math.floor(v/F)/m)}function ve(v,m,F,z){let G=v.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,F,z,m.data);else{G.sort((gt,Ct)=>gt.start-Ct.start);let pt=0;for(let gt=1;gt<G.length;gt++){let Ct=G[pt],ne=G[gt],Wt=Ct.start+Ct.count,Et=Se(ne.start,m.width,4),$t=Se(Ct.start,m.width,4);ne.start<=Wt+1&&Et===$t&&Se(ne.start+ne.count-1,m.width,4)===Et?Ct.count=Math.max(Ct.count,ne.start+ne.count-Ct.start):(++pt,G[pt]=ne)}G.length=pt+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),bt=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let gt=0,Ct=G.length;gt<Ct;gt++){let ne=G[gt],Wt=Math.floor(ne.start/4),Et=Math.ceil(ne.count/4),$t=Wt%m.width,B=Math.floor(Wt/m.width),vt=Et,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,$t,B,vt,dt,F,z,m.data)}v.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function tt(v,m,F){let z=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(z=i.TEXTURE_3D);let st=Jt(v,m),G=m.source;e.bindTexture(z,v.__webglTexture,i.TEXTURE0+F);let pt=n.get(G);if(G.version!==pt.__version||st===!0){e.activeTexture(i.TEXTURE0+F);let ct=We.getPrimaries(We.workingColorSpace),bt=m.colorSpace===In?null:We.getPrimaries(m.colorSpace),At=m.colorSpace===In||ct===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let gt=S(m.image,!1,s.maxTextureSize);gt=qe(m,gt);let Ct=r.convert(m.format,m.colorSpace),ne=r.convert(m.type),Wt=A(m.internalFormat,Ct,ne,m.colorSpace,m.isVideoTexture);qt(z,m);let Et,$t=m.mipmaps,B=m.isVideoTexture!==!0,vt=pt.__version===void 0||st===!0,dt=G.dataReady,Xt=I(m,gt);if(m.isDepthTexture)Wt=T(m.format===_r,m.type),vt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Wt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,gt.width,gt.height,0,Ct,ne,null));else if(m.isDataTexture)if($t.length>0){B&&vt&&e.texStorage2D(i.TEXTURE_2D,Xt,Wt,$t[0].width,$t[0].height);for(let _t=0,xt=$t.length;_t<xt;_t++)Et=$t[_t],B?dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Et.width,Et.height,Ct,ne,Et.data):e.texImage2D(i.TEXTURE_2D,_t,Wt,Et.width,Et.height,0,Ct,ne,Et.data);m.generateMipmaps=!1}else B?(vt&&e.texStorage2D(i.TEXTURE_2D,Xt,Wt,gt.width,gt.height),dt&&ve(m,gt,Ct,ne)):e.texImage2D(i.TEXTURE_2D,0,Wt,gt.width,gt.height,0,Ct,ne,gt.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){B&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Wt,$t[0].width,$t[0].height,gt.depth);for(let _t=0,xt=$t.length;_t<xt;_t++)if(Et=$t[_t],m.format!==Rn)if(Ct!==null)if(B){if(dt)if(m.layerUpdates.size>0){let Mt=gc(Et.width,Et.height,m.format,m.type);for(let _e of m.layerUpdates){let w=Et.data.subarray(_e*Mt/Et.data.BYTES_PER_ELEMENT,(_e+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,_e,Et.width,Et.height,1,Ct,w)}m.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Et.width,Et.height,gt.depth,Ct,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Wt,Et.width,Et.height,gt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Et.width,Et.height,gt.depth,Ct,ne,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Wt,Et.width,Et.height,gt.depth,0,Ct,ne,Et.data)}else{B&&vt&&e.texStorage2D(i.TEXTURE_2D,Xt,Wt,$t[0].width,$t[0].height);for(let _t=0,xt=$t.length;_t<xt;_t++)Et=$t[_t],m.format!==Rn?Ct!==null?B?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Et.width,Et.height,Ct,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Et.width,Et.height,Ct,ne,Et.data):e.texImage2D(i.TEXTURE_2D,_t,Wt,Et.width,Et.height,0,Ct,ne,Et.data)}else if(m.isDataArrayTexture)if(B){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Wt,gt.width,gt.height,gt.depth),dt)if(m.layerUpdates.size>0){let _t=gc(gt.width,gt.height,m.format,m.type);for(let xt of m.layerUpdates){let Mt=gt.data.subarray(xt*_t/gt.data.BYTES_PER_ELEMENT,(xt+1)*_t/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,gt.width,gt.height,1,Ct,ne,Mt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,ne,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,gt.width,gt.height,gt.depth,0,Ct,ne,gt.data);else if(m.isData3DTexture)B?(vt&&e.texStorage3D(i.TEXTURE_3D,Xt,Wt,gt.width,gt.height,gt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,ne,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,gt.width,gt.height,gt.depth,0,Ct,ne,gt.data);else if(m.isFramebufferTexture){if(vt)if(B)e.texStorage2D(i.TEXTURE_2D,Xt,Wt,gt.width,gt.height);else{let _t=gt.width,xt=gt.height;for(let Mt=0;Mt<Xt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Wt,_t,xt,0,Ct,ne,null),_t>>=1,xt>>=1}}else if($t.length>0){if(B&&vt){let _t=K($t[0]);e.texStorage2D(i.TEXTURE_2D,Xt,Wt,_t.width,_t.height)}for(let _t=0,xt=$t.length;_t<xt;_t++)Et=$t[_t],B?dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Ct,ne,Et):e.texImage2D(i.TEXTURE_2D,_t,Wt,Ct,ne,Et);m.generateMipmaps=!1}else if(B){if(vt){let _t=K(gt);e.texStorage2D(i.TEXTURE_2D,Xt,Wt,_t.width,_t.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,ne,gt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ct,ne,gt);g(m)&&u(z),pt.__version=G.version,m.onUpdate&&m.onUpdate(m)}v.__version=m.version}function Q(v,m,F){if(m.image.length!==6)return;let z=Jt(v,m),st=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+F);let G=n.get(st);if(st.version!==G.__version||z===!0){e.activeTexture(i.TEXTURE0+F);let pt=We.getPrimaries(We.workingColorSpace),ct=m.colorSpace===In?null:We.getPrimaries(m.colorSpace),bt=m.colorSpace===In||pt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let At=m.isCompressedTexture||m.image[0].isCompressedTexture,gt=m.image[0]&&m.image[0].isDataTexture,Ct=[];for(let xt=0;xt<6;xt++)!At&&!gt?Ct[xt]=S(m.image[xt],!0,s.maxCubemapSize):Ct[xt]=gt?m.image[xt].image:m.image[xt],Ct[xt]=qe(m,Ct[xt]);let ne=Ct[0],Wt=r.convert(m.format,m.colorSpace),Et=r.convert(m.type),$t=A(m.internalFormat,Wt,Et,m.colorSpace),B=m.isVideoTexture!==!0,vt=G.__version===void 0||z===!0,dt=st.dataReady,Xt=I(m,ne);qt(i.TEXTURE_CUBE_MAP,m);let _t;if(At){B&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,$t,ne.width,ne.height);for(let xt=0;xt<6;xt++){_t=Ct[xt].mipmaps;for(let Mt=0;Mt<_t.length;Mt++){let _e=_t[Mt];m.format!==Rn?Wt!==null?B?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt,0,0,_e.width,_e.height,Wt,_e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt,$t,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt,0,0,_e.width,_e.height,Wt,Et,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt,$t,_e.width,_e.height,0,Wt,Et,_e.data)}}}else{if(_t=m.mipmaps,B&&vt){_t.length>0&&Xt++;let xt=K(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,$t,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(gt){B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ct[xt].width,Ct[xt].height,Wt,Et,Ct[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,$t,Ct[xt].width,Ct[xt].height,0,Wt,Et,Ct[xt].data);for(let Mt=0;Mt<_t.length;Mt++){let w=_t[Mt].image[xt].image;B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt+1,0,0,w.width,w.height,Wt,Et,w.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt+1,$t,w.width,w.height,0,Wt,Et,w.data)}}else{B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Wt,Et,Ct[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,$t,Wt,Et,Ct[xt]);for(let Mt=0;Mt<_t.length;Mt++){let _e=_t[Mt];B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt+1,0,0,Wt,Et,_e.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt+1,$t,Wt,Et,_e.image[xt])}}}g(m)&&u(i.TEXTURE_CUBE_MAP),G.__version=st.version,m.onUpdate&&m.onUpdate(m)}v.__version=m.version}function Lt(v,m,F,z,st,G){let pt=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),bt=A(F.internalFormat,pt,ct,F.colorSpace),At=n.get(m),gt=n.get(F);if(gt.__renderTarget=m,!At.__hasExternalTextures){let Ct=Math.max(1,m.width>>G),ne=Math.max(1,m.height>>G);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,G,bt,Ct,ne,m.depth,0,pt,ct,null):e.texImage2D(st,G,bt,Ct,ne,0,pt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),Bt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,st,gt.__webglTexture,0,kt(m)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,st,gt.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(v,m,F){if(i.bindRenderbuffer(i.RENDERBUFFER,v),m.depthBuffer){let z=m.depthTexture,st=z&&z.isDepthTexture?z.type:null,G=T(m.stencilBuffer,st),pt=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=kt(m);Bt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,G,m.width,m.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,G,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,G,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,v)}else{let z=m.textures;for(let st=0;st<z.length;st++){let G=z[st],pt=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),bt=A(G.internalFormat,pt,ct,G.colorSpace),At=kt(m);F&&Bt(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,bt,m.width,m.height):Bt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,bt,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,bt,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(v,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(m.depthTexture);z.__renderTarget=m,(!z.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),lt(m.depthTexture,0);let st=z.__webglTexture,G=kt(m);if(m.depthTexture.format===ar)Bt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(m.depthTexture.format===_r)Bt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function pe(v){let m=n.get(v),F=v.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==v.depthTexture){let z=v.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),z){let st=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,z.removeEventListener("dispose",st)};z.addEventListener("dispose",st),m.__depthDisposeCallback=st}m.__boundDepthTexture=z}if(v.depthTexture&&!m.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let z=v.texture.mipmaps;z&&z.length>0?mt(m.__webglFramebuffer[0],v):mt(m.__webglFramebuffer,v)}else if(F){m.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[z]),m.__webglDepthbuffer[z]===void 0)m.__webglDepthbuffer[z]=i.createRenderbuffer(),jt(m.__webglDepthbuffer[z],v,!1);else{let st=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=m.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,G)}}else{let z=v.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),jt(m.__webglDepthbuffer,v,!1);else{let st=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(v,m,F){let z=n.get(v);m!==void 0&&Lt(z.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&pe(v)}function U(v){let m=v.texture,F=n.get(v),z=n.get(m);v.addEventListener("dispose",P);let st=v.textures,G=v.isWebGLCubeRenderTarget===!0,pt=st.length>1;if(pt||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=m.version,a.memory.textures++),G){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(m.mipmaps&&m.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let bt=0;bt<m.mipmaps.length;bt++)F.__webglFramebuffer[ct][bt]=i.createFramebuffer()}else F.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<m.mipmaps.length;ct++)F.__webglFramebuffer[ct]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(pt)for(let ct=0,bt=st.length;ct<bt;ct++){let At=n.get(st[ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&Bt(v)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<st.length;ct++){let bt=st[ct];F.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);let At=r.convert(bt.format,bt.colorSpace),gt=r.convert(bt.type),Ct=A(bt.internalFormat,At,gt,bt.colorSpace,v.isXRRenderTarget===!0),ne=kt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(F.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),qt(i.TEXTURE_CUBE_MAP,m);for(let ct=0;ct<6;ct++)if(m.mipmaps&&m.mipmaps.length>0)for(let bt=0;bt<m.mipmaps.length;bt++)Lt(F.__webglFramebuffer[ct][bt],v,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt);else Lt(F.__webglFramebuffer[ct],v,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(m)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ct=0,bt=st.length;ct<bt;ct++){let At=st[ct],gt=n.get(At),Ct=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Ct=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,gt.__webglTexture),qt(Ct,At),Lt(F.__webglFramebuffer,v,At,i.COLOR_ATTACHMENT0+ct,Ct,0),g(At)&&u(Ct)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ct=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,z.__webglTexture),qt(ct,m),m.mipmaps&&m.mipmaps.length>0)for(let bt=0;bt<m.mipmaps.length;bt++)Lt(F.__webglFramebuffer[bt],v,m,i.COLOR_ATTACHMENT0,ct,bt);else Lt(F.__webglFramebuffer,v,m,i.COLOR_ATTACHMENT0,ct,0);g(m)&&u(ct),e.unbindTexture()}v.depthBuffer&&pe(v)}function xe(v){let m=v.textures;for(let F=0,z=m.length;F<z;F++){let st=m[F];if(g(st)){let G=R(v),pt=n.get(st).__webglTexture;e.bindTexture(G,pt),u(G),e.unbindTexture()}}}let se=[],oe=[];function Gt(v){if(v.samples>0){if(Bt(v)===!1){let m=v.textures,F=v.width,z=v.height,st=i.COLOR_BUFFER_BIT,G=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(v),ct=m.length>1;if(ct)for(let At=0;At<m.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);let bt=v.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let At=0;At<m.length;At++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[At]);let gt=n.get(m[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,F,z,0,0,F,z,st,i.NEAREST),c===!0&&(se.length=0,oe.length=0,se.push(i.COLOR_ATTACHMENT0+At),v.depthBuffer&&v.resolveDepthBuffer===!1&&(se.push(G),oe.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<m.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,pt.__webglColorRenderbuffer[At]);let gt=n.get(m[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){let m=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function kt(v){return Math.min(s.maxSamples,v.samples)}function Bt(v){let m=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function de(v){let m=a.render.frame;h.get(v)!==m&&(h.set(v,m),v.update())}function qe(v,m){let F=v.colorSpace,z=v.format,st=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||F!==Vi&&F!==In&&(We.getTransfer(F)===Ke?(z!==Rn||st!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),m}function K(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.setTexture2D=lt,this.setTexture2DArray=H,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=ue,this.setupRenderTarget=U,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Bt}function mg(i,t){function e(n,s=In){let r,a=We.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===vr)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===us)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===Rn)return i.RGBA;if(n===ar)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Qr)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===lc)return i.RG;if(n===So)return i.RG_INTEGER;if(n===yr)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===To||n===wo||n===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Co||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===Co)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Io||n===Po||n===Lo||n===Uo||n===Do||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===qo||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:gg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,x=null,S=typeof XRWebGLBinding<"u",g=new Rc,u={},R=e.getContextAttributes(),A=null,T=null,I=[],D=[],P=new Ce,L=null,_=new An;_.viewport=new Ue;let y=new An;y.viewport=new Ue;let N=[_,y],q=new oo,Z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Q=I[tt];return Q===void 0&&(Q=new dr,I[tt]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(tt){let Q=I[tt];return Q===void 0&&(Q=new dr,I[tt]=Q),Q.getGripSpace()},this.getHand=function(tt){let Q=I[tt];return Q===void 0&&(Q=new dr,I[tt]=Q),Q.getHandSpace()};function lt(tt){let Q=D.indexOf(tt.inputSource);if(Q===-1)return;let Lt=I[Q];Lt!==void 0&&(Lt.update(tt.inputSource,tt.frame,l||a),Lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<I.length;tt++){let Q=D[tt];Q!==null&&(D[tt]=null,I[tt].disconnect(Q))}Z=null,X=null,g.reset();for(let tt in u)delete u[tt];t.setRenderTarget(A),d=null,p=null,f=null,s=null,T=null,ve.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ot),R.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,jt=null,mt=null;R.depth&&(mt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=R.stencil?_r:ar,jt=R.stencil?xr:fi);let pe={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(pe),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),T=new _n(p.textureWidth,p.textureHeight,{format:Rn,type:hi,depthTexture:new Es(p.textureWidth,p.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Lt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new _n(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(tt){for(let Q=0;Q<tt.removed.length;Q++){let Lt=tt.removed[Q],jt=D.indexOf(Lt);jt>=0&&(D[jt]=null,I[jt].disconnect(Lt))}for(let Q=0;Q<tt.added.length;Q++){let Lt=tt.added[Q],jt=D.indexOf(Lt);if(jt===-1){for(let pe=0;pe<I.length;pe++)if(pe>=D.length){D.push(Lt),jt=pe;break}else if(D[pe]===null){D[pe]=Lt,jt=pe;break}if(jt===-1)break}let mt=I[jt];mt&&mt.connect(Lt)}}let j=new W,Tt=new W;function It(tt,Q,Lt){j.setFromMatrixPosition(Q.matrixWorld),Tt.setFromMatrixPosition(Lt.matrixWorld);let jt=j.distanceTo(Tt),mt=Q.projectionMatrix.elements,pe=Lt.projectionMatrix.elements,ue=mt[14]/(mt[10]-1),U=mt[14]/(mt[10]+1),xe=(mt[9]+1)/mt[5],se=(mt[9]-1)/mt[5],oe=(mt[8]-1)/mt[0],Gt=(pe[8]+1)/pe[0],kt=ue*oe,Bt=ue*Gt,de=jt/(-oe+Gt),qe=de*-oe;if(Q.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(qe),tt.translateZ(de),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),mt[10]===-1)tt.projectionMatrix.copy(Q.projectionMatrix),tt.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let K=ue+de,v=U+de,m=kt-qe,F=Bt+(jt-qe),z=xe*U/v*K,st=se*U/v*K;tt.projectionMatrix.makePerspective(m,F,z,st,K,v),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Vt(tt,Q){Q===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Q.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Q=tt.near,Lt=tt.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),q.near=y.near=_.near=Q,q.far=y.far=_.far=Lt,(Z!==q.near||X!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),Z=q.near,X=q.far),q.layers.mask=tt.layers.mask|6,_.layers.mask=q.layers.mask&3,y.layers.mask=q.layers.mask&5;let jt=tt.parent,mt=q.cameras;Vt(q,jt);for(let pe=0;pe<mt.length;pe++)Vt(mt[pe],jt);mt.length===2?It(q,_,y):q.projectionMatrix.copy(_.projectionMatrix),qt(tt,q,jt)};function qt(tt,Q,Lt){Lt===null?tt.matrix.copy(Q.matrixWorld):(tt.matrix.copy(Lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Q.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Q.projectionMatrix),tt.projectionMatrixInverse.copy(Q.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ha*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(tt){c=tt,p!==null&&(p.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(tt){return u[tt]};let Jt=null;function Se(tt,Q){if(h=Q.getViewerPose(l||a),x=Q,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let jt=!1;Lt.length!==q.cameras.length&&(q.cameras.length=0,jt=!0);for(let U=0;U<Lt.length;U++){let xe=Lt[U],se=null;if(d!==null)se=d.getViewport(xe);else{let Gt=f.getViewSubImage(p,xe);se=Gt.viewport,U===0&&(t.setRenderTargetTextures(T,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(T))}let oe=N[U];oe===void 0&&(oe=new An,oe.layers.enable(U),oe.viewport=new Ue,N[U]=oe),oe.matrix.fromArray(xe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(xe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(se.x,se.y,se.width,se.height),U===0&&(q.matrix.copy(oe.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),jt===!0&&q.cameras.push(oe)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let U=f.getDepthInformation(Lt[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(mt&&mt.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let U=0;U<Lt.length;U++){let xe=Lt[U].camera;if(xe){let se=u[xe];se||(se=new Yr,u[xe]=se);let oe=f.getCameraImage(xe);se.sourceTexture=oe}}}}for(let Lt=0;Lt<I.length;Lt++){let jt=D[Lt],mt=I[Lt];jt!==null&&mt!==void 0&&mt.update(jt,Q,l||a)}Jt&&Jt(tt,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ve=new Nh;ve.setAnimationLoop(Se),this.setAnimationLoop=function(tt){Jt=tt},this.dispose=function(){}}},Ds=new $n,xg=new Ve;function _g(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,fc(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,R,A,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&d(g,u,T)):u.isMeshMatcapMaterial?(r(g,u),x(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),S(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?c(g,u,R,A):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Dn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Dn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let R=t.get(u),A=R.envMap,T=R.envMapRotation;A&&(g.envMap.value=A,Ds.copy(T),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(Ds)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,R,A){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*R,g.scale.value=A*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,R){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,u){u.matcap&&(g.matcap.value=u.matcap)}function S(g,u){let R=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,A){let T=A.program;n.uniformBlockBinding(R,T)}function l(R,A){let T=s[R.id];T===void 0&&(x(R),T=h(R),s[R.id]=T,R.addEventListener("dispose",g));let I=A.program;n.updateUBOMapping(R,I);let D=t.render.frame;r[R.id]!==D&&(p(R),r[R.id]=D)}function h(R){let A=f();R.__bindingPointIndex=A;let T=i.createBuffer(),I=R.__size,D=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,T),T}function f(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let A=s[R.id],T=R.uniforms,I=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,P=T.length;D<P;D++){let L=Array.isArray(T[D])?T[D]:[T[D]];for(let _=0,y=L.length;_<y;_++){let N=L[_];if(d(N,D,_,I)===!0){let q=N.__offset,Z=Array.isArray(N.value)?N.value:[N.value],X=0;for(let lt=0;lt<Z.length;lt++){let H=Z[lt],ot=S(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,q+X,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,A,T,I){let D=R.value,P=A+"_"+T;if(I[P]===void 0)return typeof D=="number"||typeof D=="boolean"?I[P]=D:I[P]=D.clone(),!0;{let L=I[P];if(typeof D=="number"||typeof D=="boolean"){if(L!==D)return I[P]=D,!0}else if(L.equals(D)===!1)return L.copy(D),!0}return!1}function x(R){let A=R.uniforms,T=0,I=16;for(let P=0,L=A.length;P<L;P++){let _=Array.isArray(A[P])?A[P]:[A[P]];for(let y=0,N=_.length;y<N;y++){let q=_[y],Z=Array.isArray(q.value)?q.value:[q.value];for(let X=0,lt=Z.length;X<lt;X++){let H=Z[X],ot=S(H),j=T%I,Tt=j%ot.boundary,It=j+Tt;T+=Tt,It!==0&&I-It<ot.storage&&(T+=I-It),q.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=T,T+=ot.storage}}}let D=T%I;return D>0&&(T+=I-D),R.__size=T,R.__cache={},this}function S(R){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function g(R){let A=R.target;A.removeEventListener("dispose",g);let T=a.indexOf(A.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function u(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var el=class{constructor(t={}){let{canvas:e=oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),S=new Int32Array(4),g=null,u=null,R=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1;this._outputColorSpace=ii;let D=0,P=0,L=null,_=-1,y=null,N=new Ue,q=new Ue,Z=null,X=new Ye(0),lt=0,H=e.width,ot=e.height,j=1,Tt=null,It=null,Vt=new Ue(0,0,H,ot),qt=new Ue(0,0,H,ot),Jt=!1,Se=new Wr,ve=!1,tt=!1,Q=new Ve,Lt=new W,jt=new Ue,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ue(){return L===null?j:1}let U=n;function xe(b,O){return e.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let O="webgl2";if(U=xe(O,b),U===null)throw xe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,oe,Gt,kt,Bt,de,qe,K,v,m,F,z,st,G,pt,ct,bt,At,gt,Ct,ne,Wt,Et,$t;function B(){se=new Bm(U),se.init(),Wt=new mg(U,se),oe=new Pm(U,se,t,Wt),Gt=new dg(U,se),oe.reversedDepthBuffer&&p&&Gt.buffers.depth.setReversed(!0),kt=new Vm(U),Bt=new tg,de=new pg(U,se,Gt,Bt,oe,Wt,kt),qe=new Um(T),K=new Om(T),v=new Yf(U),Et=new Rm(U,v),m=new zm(U,v,kt,Et),F=new Gm(U,m,v,kt),gt=new Hm(U,oe,de),ct=new Lm(Bt),z=new Q0(T,qe,K,se,oe,Et,ct),st=new _g(T,Bt),G=new ng,pt=new lg(se),At=new Cm(T,qe,K,Gt,F,d,c),bt=new hg(T,F,oe),$t=new yg(U,kt,oe,Gt),Ct=new Im(U,se,kt),ne=new km(U,se,kt),kt.programs=z.programs,T.capabilities=oe,T.extensions=se,T.properties=Bt,T.renderLists=G,T.shadowMap=bt,T.state=Gt,T.info=kt}B();let vt=new Ic(T,U);this.xr=vt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(H,ot,!1))},this.getSize=function(b){return b.set(H,ot)},this.setSize=function(b,O,et=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,ot=O,e.width=Math.floor(b*j),e.height=Math.floor(O*j),et===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(H*j,ot*j).floor()},this.setDrawingBufferSize=function(b,O,et){H=b,ot=O,j=et,e.width=Math.floor(b*et),e.height=Math.floor(O*et),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(N)},this.getViewport=function(b){return b.copy(Vt)},this.setViewport=function(b,O,et,rt){b.isVector4?Vt.set(b.x,b.y,b.z,b.w):Vt.set(b,O,et,rt),Gt.viewport(N.copy(Vt).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(qt)},this.setScissor=function(b,O,et,rt){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,O,et,rt),Gt.scissor(q.copy(qt).multiplyScalar(j).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(b){Gt.setScissorTest(Jt=b)},this.setOpaqueSort=function(b){Tt=b},this.setTransparentSort=function(b){It=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,et=!0){let rt=0;if(b){let J=!1;if(L!==null){let wt=L.texture.format;J=wt===yr||wt===So||wt===Mo}if(J){let wt=L.texture.type,Pt=wt===hi||wt===fi||wt===gr||wt===xr||wt===_o||wt===yo,zt=At.getClearColor(),Rt=At.getClearAlpha(),Kt=zt.r,re=zt.g,Qt=zt.b;Pt?(x[0]=Kt,x[1]=re,x[2]=Qt,x[3]=Rt,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=Kt,S[1]=re,S[2]=Qt,S[3]=Rt,U.clearBufferiv(U.COLOR,0,S))}else rt|=U.COLOR_BUFFER_BIT}O&&(rt|=U.DEPTH_BUFFER_BIT),et&&(rt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),At.dispose(),G.dispose(),pt.dispose(),Bt.dispose(),qe.dispose(),K.dispose(),F.dispose(),Et.dispose(),$t.dispose(),z.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",E),vt.removeEventListener("sessionend",it),ut.stop()};function dt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=kt.autoReset,O=bt.enabled,et=bt.autoUpdate,rt=bt.needsUpdate,J=bt.type;B(),kt.autoReset=b,bt.enabled=O,bt.autoUpdate=et,bt.needsUpdate=rt,bt.type=J}function _t(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xt(b){let O=b.target;O.removeEventListener("dispose",xt),Mt(O)}function Mt(b){_e(b),Bt.remove(b)}function _e(b){let O=Bt.get(b).programs;O!==void 0&&(O.forEach(function(et){z.releaseProgram(et)}),b.isShaderMaterial&&z.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,et,rt,J,wt){O===null&&(O=mt);let Pt=J.isMesh&&J.matrixWorld.determinant()<0,zt=ye(b,O,et,rt,J);Gt.setMaterial(rt,Pt);let Rt=et.index,Kt=1;if(rt.wireframe===!0){if(Rt=m.getWireframeAttribute(et),Rt===void 0)return;Kt=2}let re=et.drawRange,Qt=et.attributes.position,Me=re.start*Kt,Ie=(re.start+re.count)*Kt;wt!==null&&(Me=Math.max(Me,wt.start*Kt),Ie=Math.min(Ie,(wt.start+wt.count)*Kt)),Rt!==null?(Me=Math.max(Me,0),Ie=Math.min(Ie,Rt.count)):Qt!=null&&(Me=Math.max(Me,0),Ie=Math.min(Ie,Qt.count));let Xe=Ie-Me;if(Xe<0||Xe===1/0)return;Et.setup(J,rt,zt,et,Rt);let $e,Oe=Ct;if(Rt!==null&&($e=v.get(Rt),Oe=ne,Oe.setIndex($e)),J.isMesh)rt.wireframe===!0?(Gt.setLineWidth(rt.wireframeLinewidth*ue()),Oe.setMode(U.LINES)):Oe.setMode(U.TRIANGLES);else if(J.isLine){let Zt=rt.linewidth;Zt===void 0&&(Zt=1),Gt.setLineWidth(Zt*ue()),J.isLineSegments?Oe.setMode(U.LINES):J.isLineLoop?Oe.setMode(U.LINE_LOOP):Oe.setMode(U.LINE_STRIP)}else J.isPoints?Oe.setMode(U.POINTS):J.isSprite&&Oe.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Oe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Zt=J._multiDrawStarts,yt=J._multiDrawCounts,Ft=J._multiDrawCount,ge=Rt?v.get(Rt).bytesPerElement:1,mn=Bt.get(rt).currentProgram.getUniforms();for(let Je=0;Je<Ft;Je++)mn.setValue(U,"_gl_DrawID",Je),Oe.render(Zt[Je]/ge,yt[Je])}else if(J.isInstancedMesh)Oe.renderInstances(Me,Xe,J.count);else if(et.isInstancedBufferGeometry){let Zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,yt=Math.min(et.instanceCount,Zt);Oe.renderInstances(Me,Xe,yt)}else Oe.render(Me,Xe)};function w(b,O,et){b.transparent===!0&&b.side===Mn&&b.forceSinglePass===!1?(b.side=Dn,b.needsUpdate=!0,Dt(b,O,et),b.side=ki,b.needsUpdate=!0,Dt(b,O,et),b.side=Mn):Dt(b,O,et)}this.compile=function(b,O,et=null){et===null&&(et=b),u=pt.get(et),u.init(O),A.push(u),et.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),b!==et&&b.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),u.setupLights();let rt=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){let zt=wt[Pt];w(zt,et,J),rt.add(zt)}else w(wt,et,J),rt.add(wt)}),u=A.pop(),rt},this.compileAsync=function(b,O,et=null){let rt=this.compile(b,O,et);return new Promise(J=>{function wt(){if(rt.forEach(function(Pt){Bt.get(Pt).currentProgram.isReady()&&rt.delete(Pt)}),rt.size===0){J(b);return}setTimeout(wt,10)}se.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let k=null;function $(b){k&&k(b)}function E(){ut.stop()}function it(){ut.start()}let ut=new Nh;ut.setAnimationLoop($),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(b){k=b,vt.setAnimationLoop(b),b===null?ut.stop():ut.start()},vt.addEventListener("sessionstart",E),vt.addEventListener("sessionend",it),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(O),O=vt.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,O,L),u=pt.get(b,A.length),u.init(O),A.push(u),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Se.setFromProjectionMatrix(Q,_i,O.reversedDepth),tt=this.localClippingEnabled,ve=ct.init(this.clippingPlanes,tt),g=G.get(b,R.length),g.init(),R.push(g),vt.enabled===!0&&vt.isPresenting===!0){let wt=T.xr.getDepthSensingMesh();wt!==null&&Y(wt,O,-1/0,T.sortObjects)}Y(b,O,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(Tt,It),pe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,pe&&At.addToRenderList(g,b),this.info.render.frame++,ve===!0&&ct.beginShadows();let et=u.state.shadowsArray;bt.render(et,b,O),ve===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,J=g.transmissive;if(u.setupLights(),O.isArrayCamera){let wt=O.cameras;if(J.length>0)for(let Pt=0,zt=wt.length;Pt<zt;Pt++){let Rt=wt[Pt];Nt(rt,J,b,Rt)}pe&&At.render(b);for(let Pt=0,zt=wt.length;Pt<zt;Pt++){let Rt=wt[Pt];ht(g,b,Rt,Rt.viewport)}}else J.length>0&&Nt(rt,J,b,O),pe&&At.render(b),ht(g,b,O);L!==null&&P===0&&(de.updateMultisampleRenderTarget(L),de.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(T,b,O),Et.resetDefaultState(),_=-1,y=null,A.pop(),A.length>0?(u=A[A.length-1],ve===!0&&ct.setGlobalState(T.clippingPlanes,u.state.camera)):u=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function Y(b,O,et,rt){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)et=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Se.intersectsSprite(b)){rt&&jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Q);let Pt=F.update(b),zt=b.material;zt.visible&&g.push(b,Pt,zt,et,jt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Se.intersectsObject(b))){let Pt=F.update(b),zt=b.material;if(rt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),jt.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),jt.copy(Pt.boundingSphere.center)),jt.applyMatrix4(b.matrixWorld).applyMatrix4(Q)),Array.isArray(zt)){let Rt=Pt.groups;for(let Kt=0,re=Rt.length;Kt<re;Kt++){let Qt=Rt[Kt],Me=zt[Qt.materialIndex];Me&&Me.visible&&g.push(b,Pt,Me,et,jt.z,Qt)}}else zt.visible&&g.push(b,Pt,zt,et,jt.z,null)}}let wt=b.children;for(let Pt=0,zt=wt.length;Pt<zt;Pt++)Y(wt[Pt],O,et,rt)}function ht(b,O,et,rt){let J=b.opaque,wt=b.transmissive,Pt=b.transparent;u.setupLightsView(et),ve===!0&&ct.setGlobalState(T.clippingPlanes,et),rt&&Gt.viewport(N.copy(rt)),J.length>0&&Ut(J,O,et),wt.length>0&&Ut(wt,O,et),Pt.length>0&&Ut(Pt,O,et),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function Nt(b,O,et,rt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[rt.id]===void 0&&(u.state.transmissionRenderTarget[rt.id]=new _n(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?us:hi,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let wt=u.state.transmissionRenderTarget[rt.id],Pt=rt.viewport||N;wt.setSize(Pt.z*T.transmissionResolutionScale,Pt.w*T.transmissionResolutionScale);let zt=T.getRenderTarget(),Rt=T.getActiveCubeFace(),Kt=T.getActiveMipmapLevel();T.setRenderTarget(wt),T.getClearColor(X),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),pe&&At.render(et);let re=T.toneMapping;T.toneMapping=Mi;let Qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),u.setupLightsView(rt),ve===!0&&ct.setGlobalState(T.clippingPlanes,rt),Ut(b,et,rt),de.updateMultisampleRenderTarget(wt),de.updateRenderTargetMipmap(wt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ie=0,Xe=O.length;Ie<Xe;Ie++){let $e=O[Ie],Oe=$e.object,Zt=$e.geometry,yt=$e.material,Ft=$e.group;if(yt.side===Mn&&Oe.layers.test(rt.layers)){let ge=yt.side;yt.side=Dn,yt.needsUpdate=!0,ft(Oe,et,rt,Zt,yt,Ft),yt.side=ge,yt.needsUpdate=!0,Me=!0}}Me===!0&&(de.updateMultisampleRenderTarget(wt),de.updateRenderTargetMipmap(wt))}T.setRenderTarget(zt,Rt,Kt),T.setClearColor(X,lt),Qt!==void 0&&(rt.viewport=Qt),T.toneMapping=re}function Ut(b,O,et){let rt=O.isScene===!0?O.overrideMaterial:null;for(let J=0,wt=b.length;J<wt;J++){let Pt=b[J],zt=Pt.object,Rt=Pt.geometry,Kt=Pt.group,re=Pt.material;re.allowOverride===!0&&rt!==null&&(re=rt),zt.layers.test(et.layers)&&ft(zt,O,et,Rt,re,Kt)}}function ft(b,O,et,rt,J,wt){b.onBeforeRender(T,O,et,rt,J,wt),b.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(T,O,et,rt,b,wt),J.transparent===!0&&J.side===Mn&&J.forceSinglePass===!1?(J.side=Dn,J.needsUpdate=!0,T.renderBufferDirect(et,O,rt,J,b,wt),J.side=ki,J.needsUpdate=!0,T.renderBufferDirect(et,O,rt,J,b,wt),J.side=Mn):T.renderBufferDirect(et,O,rt,J,b,wt),b.onAfterRender(T,O,et,rt,J,wt)}function Dt(b,O,et){O.isScene!==!0&&(O=mt);let rt=Bt.get(b),J=u.state.lights,wt=u.state.shadowsArray,Pt=J.state.version,zt=z.getParameters(b,J.state,wt,O,et),Rt=z.getProgramCacheKey(zt),Kt=rt.programs;rt.environment=b.isMeshStandardMaterial?O.environment:null,rt.fog=O.fog,rt.envMap=(b.isMeshStandardMaterial?K:qe).get(b.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Kt===void 0&&(b.addEventListener("dispose",xt),Kt=new Map,rt.programs=Kt);let re=Kt.get(Rt);if(re!==void 0){if(rt.currentProgram===re&&rt.lightsStateVersion===Pt)return me(b,zt),re}else zt.uniforms=z.getUniforms(b),b.onBeforeCompile(zt,T),re=z.acquireProgram(zt,Rt),Kt.set(Rt,re),rt.uniforms=zt.uniforms;let Qt=rt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Qt.clippingPlanes=ct.uniform),me(b,zt),rt.needsLights=he(b),rt.lightsStateVersion=Pt,rt.needsLights&&(Qt.ambientLightColor.value=J.state.ambient,Qt.lightProbe.value=J.state.probe,Qt.directionalLights.value=J.state.directional,Qt.directionalLightShadows.value=J.state.directionalShadow,Qt.spotLights.value=J.state.spot,Qt.spotLightShadows.value=J.state.spotShadow,Qt.rectAreaLights.value=J.state.rectArea,Qt.ltc_1.value=J.state.rectAreaLTC1,Qt.ltc_2.value=J.state.rectAreaLTC2,Qt.pointLights.value=J.state.point,Qt.pointLightShadows.value=J.state.pointShadow,Qt.hemisphereLights.value=J.state.hemi,Qt.directionalShadowMap.value=J.state.directionalShadowMap,Qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qt.spotShadowMap.value=J.state.spotShadowMap,Qt.spotLightMatrix.value=J.state.spotLightMatrix,Qt.spotLightMap.value=J.state.spotLightMap,Qt.pointShadowMap.value=J.state.pointShadowMap,Qt.pointShadowMatrix.value=J.state.pointShadowMatrix),rt.currentProgram=re,rt.uniformsList=null,re}function ie(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=br.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function me(b,O){let et=Bt.get(b);et.outputColorSpace=O.outputColorSpace,et.batching=O.batching,et.batchingColor=O.batchingColor,et.instancing=O.instancing,et.instancingColor=O.instancingColor,et.instancingMorph=O.instancingMorph,et.skinning=O.skinning,et.morphTargets=O.morphTargets,et.morphNormals=O.morphNormals,et.morphColors=O.morphColors,et.morphTargetsCount=O.morphTargetsCount,et.numClippingPlanes=O.numClippingPlanes,et.numIntersection=O.numClipIntersection,et.vertexAlphas=O.vertexAlphas,et.vertexTangents=O.vertexTangents,et.toneMapping=O.toneMapping}function ye(b,O,et,rt,J){O.isScene!==!0&&(O=mt),de.resetTextureUnits();let wt=O.fog,Pt=rt.isMeshStandardMaterial?O.environment:null,zt=L===null?T.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Vi,Rt=(rt.isMeshStandardMaterial?K:qe).get(rt.envMap||Pt),Kt=rt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,re=!!et.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Qt=!!et.morphAttributes.position,Me=!!et.morphAttributes.normal,Ie=!!et.morphAttributes.color,Xe=Mi;rt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xe=T.toneMapping);let $e=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Oe=$e!==void 0?$e.length:0,Zt=Bt.get(rt),yt=u.state.lights;if(ve===!0&&(tt===!0||b!==y)){let Pe=b===y&&rt.id===_;ct.setState(rt,b,Pe)}let Ft=!1;rt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==yt.state.version||Zt.outputColorSpace!==zt||J.isBatchedMesh&&Zt.batching===!1||!J.isBatchedMesh&&Zt.batching===!0||J.isBatchedMesh&&Zt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Zt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Zt.instancing===!1||!J.isInstancedMesh&&Zt.instancing===!0||J.isSkinnedMesh&&Zt.skinning===!1||!J.isSkinnedMesh&&Zt.skinning===!0||J.isInstancedMesh&&Zt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Zt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Zt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Zt.instancingMorph===!1&&J.morphTexture!==null||Zt.envMap!==Rt||rt.fog===!0&&Zt.fog!==wt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ct.numPlanes||Zt.numIntersection!==ct.numIntersection)||Zt.vertexAlphas!==Kt||Zt.vertexTangents!==re||Zt.morphTargets!==Qt||Zt.morphNormals!==Me||Zt.morphColors!==Ie||Zt.toneMapping!==Xe||Zt.morphTargetsCount!==Oe)&&(Ft=!0):(Ft=!0,Zt.__version=rt.version);let ge=Zt.currentProgram;Ft===!0&&(ge=Dt(rt,O,J));let mn=!1,Je=!1,Xn=!1,ze=ge.getUniforms(),Gn=Zt.uniforms;if(Gt.useProgram(ge.program)&&(mn=!0,Je=!0,Xn=!0),rt.id!==_&&(_=rt.id,Je=!0),mn||y!==b){Gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ze.setValue(U,"projectionMatrix",b.projectionMatrix),ze.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ae=ze.map.cameraPosition;Ae!==void 0&&Ae.setValue(U,Lt.setFromMatrixPosition(b.matrixWorld)),oe.logarithmicDepthBuffer&&ze.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ze.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Je=!0,Xn=!0)}if(J.isSkinnedMesh){ze.setOptional(U,J,"bindMatrix"),ze.setOptional(U,J,"bindMatrixInverse");let Pe=J.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ze.setValue(U,"boneTexture",Pe.boneTexture,de))}J.isBatchedMesh&&(ze.setOptional(U,J,"batchingTexture"),ze.setValue(U,"batchingTexture",J._matricesTexture,de),ze.setOptional(U,J,"batchingIdTexture"),ze.setValue(U,"batchingIdTexture",J._indirectTexture,de),ze.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&ze.setValue(U,"batchingColorTexture",J._colorsTexture,de));let Fn=et.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&gt.update(J,et,ge),(Je||Zt.receiveShadow!==J.receiveShadow)&&(Zt.receiveShadow=J.receiveShadow,ze.setValue(U,"receiveShadow",J.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Gn.envMap.value=Rt,Gn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&O.environment!==null&&(Gn.envMapIntensity.value=O.environmentIntensity),Je&&(ze.setValue(U,"toneMappingExposure",T.toneMappingExposure),Zt.needsLights&&De(Gn,Xn),wt&&rt.fog===!0&&st.refreshFogUniforms(Gn,wt),st.refreshMaterialUniforms(Gn,rt,j,ot,u.state.transmissionRenderTarget[b.id]),br.upload(U,ie(Zt),Gn,de)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(br.upload(U,ie(Zt),Gn,de),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ze.setValue(U,"center",J.center),ze.setValue(U,"modelViewMatrix",J.modelViewMatrix),ze.setValue(U,"normalMatrix",J.normalMatrix),ze.setValue(U,"modelMatrix",J.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let Pe=rt.uniformsGroups;for(let Ae=0,ks=Pe.length;Ae<ks;Ae++){let ti=Pe[Ae];$t.update(ti,ge),$t.bind(ti,ge)}}return ge}function De(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function he(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,O,et){let rt=Bt.get(b);rt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=O,Bt.get(b.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:et,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let et=Bt.get(b);et.__webglFramebuffer=O,et.__useDefaultFramebuffer=O===void 0};let sn=U.createFramebuffer();this.setRenderTarget=function(b,O=0,et=0){L=b,D=O,P=et;let rt=!0,J=null,wt=!1,Pt=!1;if(b){let Rt=Bt.get(b);if(Rt.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(U.FRAMEBUFFER,null),rt=!1;else if(Rt.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(Rt.__hasExternalTextures)de.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qt=b.depthTexture;if(Rt.__boundDepthTexture!==Qt){if(Qt!==null&&Bt.has(Qt)&&(b.width!==Qt.image.width||b.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}let Kt=b.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Pt=!0);let re=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(re[O])?J=re[O][et]:J=re[O],wt=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?J=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(re)?J=re[et]:J=re,N.copy(b.viewport),q.copy(b.scissor),Z=b.scissorTest}else N.copy(Vt).multiplyScalar(j).floor(),q.copy(qt).multiplyScalar(j).floor(),Z=Jt;if(et!==0&&(J=sn),Gt.bindFramebuffer(U.FRAMEBUFFER,J)&&rt&&Gt.drawBuffers(b,J),Gt.viewport(N),Gt.scissor(q),Gt.setScissorTest(Z),wt){let Rt=Bt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,et)}else if(Pt){let Rt=O;for(let Kt=0;Kt<b.textures.length;Kt++){let re=Bt.get(b.textures[Kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Kt,re.__webglTexture,et,Rt)}}else if(b!==null&&et!==0){let Rt=Bt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,et)}_=-1},this.readRenderTargetPixels=function(b,O,et,rt,J,wt,Pt,zt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt]),Rt){Gt.bindFramebuffer(U.FRAMEBUFFER,Rt);try{let Kt=b.textures[zt],re=Kt.format,Qt=Kt.type;if(!oe.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-rt&&et>=0&&et<=b.height-J&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(O,et,rt,J,Wt.convert(re),Wt.convert(Qt),wt))}finally{let Kt=L!==null?Bt.get(L).__webglFramebuffer:null;Gt.bindFramebuffer(U.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(b,O,et,rt,J,wt,Pt,zt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt]),Rt)if(O>=0&&O<=b.width-rt&&et>=0&&et<=b.height-J){Gt.bindFramebuffer(U.FRAMEBUFFER,Rt);let Kt=b.textures[zt],re=Kt.format,Qt=Kt.type;if(!oe.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(O,et,rt,J,Wt.convert(re),Wt.convert(Qt),0);let Ie=L!==null?Bt.get(L).__webglFramebuffer:null;Gt.bindFramebuffer(U.FRAMEBUFFER,Ie);let Xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lh(U,Xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.deleteBuffer(Me),U.deleteSync(Xe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,et=0){let rt=Math.pow(2,-et),J=Math.floor(b.image.width*rt),wt=Math.floor(b.image.height*rt),Pt=O!==null?O.x:0,zt=O!==null?O.y:0;de.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,Pt,zt,J,wt),Gt.unbindTexture()};let rn=U.createFramebuffer(),fn=U.createFramebuffer();this.copyTextureToTexture=function(b,O,et=null,rt=null,J=0,wt=null){wt===null&&(J!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=J,J=0):wt=0);let Pt,zt,Rt,Kt,re,Qt,Me,Ie,Xe,$e=b.isCompressedTexture?b.mipmaps[wt]:b.image;if(et!==null)Pt=et.max.x-et.min.x,zt=et.max.y-et.min.y,Rt=et.isBox3?et.max.z-et.min.z:1,Kt=et.min.x,re=et.min.y,Qt=et.isBox3?et.min.z:0;else{let Fn=Math.pow(2,-J);Pt=Math.floor($e.width*Fn),zt=Math.floor($e.height*Fn),b.isDataArrayTexture?Rt=$e.depth:b.isData3DTexture?Rt=Math.floor($e.depth*Fn):Rt=1,Kt=0,re=0,Qt=0}rt!==null?(Me=rt.x,Ie=rt.y,Xe=rt.z):(Me=0,Ie=0,Xe=0);let Oe=Wt.convert(O.format),Zt=Wt.convert(O.type),yt;O.isData3DTexture?(de.setTexture3D(O,0),yt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(de.setTexture2DArray(O,0),yt=U.TEXTURE_2D_ARRAY):(de.setTexture2D(O,0),yt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Ft=U.getParameter(U.UNPACK_ROW_LENGTH),ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mn=U.getParameter(U.UNPACK_SKIP_PIXELS),Je=U.getParameter(U.UNPACK_SKIP_ROWS),Xn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,$e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,re),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let ze=b.isDataArrayTexture||b.isData3DTexture,Gn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let Fn=Bt.get(b),Pe=Bt.get(O),Ae=Bt.get(Fn.__renderTarget),ks=Bt.get(Pe.__renderTarget);Gt.bindFramebuffer(U.READ_FRAMEBUFFER,Ae.__webglFramebuffer),Gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ks.__webglFramebuffer);for(let ti=0;ti<Rt;ti++)ze&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,J,Qt+ti),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(O).__webglTexture,wt,Xe+ti)),U.blitFramebuffer(Kt,re,Pt,zt,Me,Ie,Pt,zt,U.DEPTH_BUFFER_BIT,U.NEAREST);Gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Bt.has(b)){let Fn=Bt.get(b),Pe=Bt.get(O);Gt.bindFramebuffer(U.READ_FRAMEBUFFER,rn),Gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fn);for(let Ae=0;Ae<Rt;Ae++)ze?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fn.__webglTexture,J,Qt+Ae):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fn.__webglTexture,J),Gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,wt,Xe+Ae):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,wt),J!==0?U.blitFramebuffer(Kt,re,Pt,zt,Me,Ie,Pt,zt,U.COLOR_BUFFER_BIT,U.NEAREST):Gn?U.copyTexSubImage3D(yt,wt,Me,Ie,Xe+Ae,Kt,re,Pt,zt):U.copyTexSubImage2D(yt,wt,Me,Ie,Kt,re,Pt,zt);Gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gn?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(yt,wt,Me,Ie,Xe,Pt,zt,Rt,Oe,Zt,$e.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(yt,wt,Me,Ie,Xe,Pt,zt,Rt,Oe,$e.data):U.texSubImage3D(yt,wt,Me,Ie,Xe,Pt,zt,Rt,Oe,Zt,$e):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,wt,Me,Ie,Pt,zt,Oe,Zt,$e.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,wt,Me,Ie,$e.width,$e.height,Oe,$e.data):U.texSubImage2D(U.TEXTURE_2D,wt,Me,Ie,Pt,zt,Oe,Zt,$e);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ft),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xn),wt===0&&O.generateMipmaps&&U.generateMipmap(yt),Gt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),Gt.unbindTexture()},this.resetState=function(){D=0,P=0,L=null,Gt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var kh="data:image/jpeg;base64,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";var Tn=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.28+n3(p*4.3+3.)*.17;}
vec3 tone(vec3 c){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`,Vh=`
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
`,Lc=`uniform sampler2D uScan;vec3 scan(vec2 p,float l){if(p.y>.08)p.y=.08+.15*(1.-exp(-(p.y-.08)/.15));p*=mix(1.,.86,smoothstep(.9,1.4,abs(p.x)));return textureLod(uScan,vec2(.5)+p/3.01,l).rgb;}
uniform float uSide;float aq(float x){return pow(clamp(1.-pow(abs(x)/1.33,2.3),0.,1.),.8);}
float shade(vec3 w){vec2 p=w.xy-vec2(uSide>0.?5.365:0.,uSide>0.?-.08:0.);float q=aq(p.x);float u=.415*q-p.y,l=p.y+.52*q;return mix(.22,1.,smoothstep(-.08,.34,u))*mix(.62,1.,smoothstep(-.05,.14,l))*mix(.60,1.,smoothstep(1.34,.60,abs(p.x)));}
float fuera(vec3 w){vec2 p=w.xy-vec2(uSide>0.?5.365:0.,uSide>0.?-.08:0.);float q=aq(p.x);return max(p.y-.395*q,-.49*q-p.y);}`;function Hh(i){let t=new qi().load(kh);t.colorSpace=In,t.generateMipmaps=!0,t.minFilter=Nn,t.anisotropy=4;let e={uScan:{value:t},uT:{value:0},uPupil:{value:.16},uNear:{value:0},uFade:{value:1},uLight:{value:1},uL:{value:new W(-.6,.4,.7)},uSide:{value:0}},n={...e,uSide:{value:1},uPupil:{value:.16},uNear:{value:0}},s=new pr(1,i?96:64,i?64:40,0,Math.PI*2,Math.asin(.485),Math.PI*.5);s.rotateX(Math.PI/2);{let R=s.attributes.position,A=s.attributes.normal;for(let T=0;T<R.count;T++){let I=R.getX(T),D=R.getY(T),P=R.getZ(T),L=Math.abs(I),_=Math.min(1,Math.max(0,(L-.5)/.45)),y=_*_*(3-2*_),N=I*(1+.44*y);R.setX(T,N),R.setZ(T,P*(1-y)+(.86-.62*(Math.abs(N)-.5))*y);let q=A.getX(T)*(1-.45*y),Z=A.getY(T),X=A.getZ(T)+.5*y,lt=Math.hypot(q,Z,X);A.setXYZ(T,q/lt,Z/lt,X/lt)}}let r=i?384:220,a=i?56:34,o=[],c=[];for(let R=0;R<=a;R++)for(let A=0;A<=r;A++)o.push(A/r*Math.PI*2,R/a,0);for(let R=0;R<a;R++)for(let A=0;A<r;A++){let T=R*(r+1)+A,I=T+r+1;c.push(T,I,T+1,I,I+1,T+1)}let l=new gn;l.setAttribute("position",new we(o,3)),l.setIndex(c);let h=`uniform float uPupil;
 float fib(float a,float v){vec3 d=vec3(cos(a),sin(a),0.);
  float w=n3(vec3(d.xy*5.,v*2.5))*.20;float a2=a+w*.5;vec3 e=vec3(cos(a2),sin(a2),0.);
  float f=n3(vec3(e.xy*13.,v*1.8))*.34+n3(vec3(e.xy*41.,v*2.6+4.))*.36+n3(vec3(e.xy*97.,v*4.+8.))*.30;
  float cr=n3(vec3(d.xy*6.,v*4.+11.));f-=.13*smoothstep(.60,.80,cr)*smoothstep(.2,.4,v)*smoothstep(.95,.6,v);
  float zz=.27+.07*(n3(vec3(d.xy*9.,3.))-.5)*2.;f+=.34*exp(-pow((v-zz)/.055,2.));return f;}`,f=new pr(.65,64,32,0,Math.PI*2,0,Math.asin(.5/.65));f.rotateX(Math.PI/2),f.translate(0,0,.447);let p="varying vec3 vP,vW,vN;void main(){vP=position;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",d=R=>{let A=new kn,T=(P,L,_={})=>new Ze({uniforms:R,vertexShader:P,fragmentShader:L,..._});A.add(new Be(s,T(p,`varying vec3 vP,vW,vN;uniform float uLight;uniform vec3 uL;${Tn}${Lc}${Vh}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float r=length(vP.xy);
  vec3 q=vP*4.2+1.3*(vec3(n3(vP*6.),n3(vP*6.+9.),n3(vP*6.+20.))-.5);float v=smoothstep(.93,1.,1.-abs(n3(q)*2.-1.))*smoothstep(.55,1.,r);
  vec3 o=mix(scan(vP.xy+vec2(0.,0.),1.2),scan(vP.xy,3.2),.45);o*=1.-v*vec3(.01,.035,.035);o*=.965+.07*fbm(vP*22.);o*=mix(.62,1.,smoothstep(.470,.60,r));gl_FragColor=vec4(o,1.);}`)));let I=new Be(l,T(`varying float vA,vV;varying vec3 vW;${Tn}${h}void main(){vA=position.x;vV=position.y;
  float r=mix(uPupil,.50,vV);float h=fib(vA,vV);float z=.795+.065*vV*vV+(h-.5)*.030*smoothstep(1.,.8,vV)-.03*smoothstep(.06,0.,vV);vec4 w=modelMatrix*vec4(cos(vA)*r,sin(vA)*r,z,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying float vA,vV;varying vec3 vW;uniform float uNear,uLight;uniform vec3 uL;${Tn}${h}${Lc}void main(){
  float e=.010,f=fib(vA,vV),fa=fib(vA+e,vV)-f,fv=fib(vA,vV+.02)-f;vec2 t=vec2(-sin(vA),cos(vA)),r=vec2(cos(vA),sin(vA)),L=normalize(vec2(-.5,.6));
  vec3 low=scan(r*mix(.17,.505,vV)-vec2(0.,.035),3.6);float lu=dot(low,vec3(.3,.59,.11));low*=mix(1.,.42/max(lu,.05),smoothstep(.30,.62,lu)*.85);low=max(low,vec3(.085,.066,.056));
  float sl=-(dot(t,L)*fa*3.+dot(r,L)*fv*1.1);float g=smoothstep(.16,.95,f);float det=mix(.16,1.,smoothstep(13.,4.2,length(cameraPosition-vW)));vec3 o=low*mix(.97,.50+.98*g+sl*1.15,det);o=mix(o,o*vec3(1.16,.98,.80),g*.6*det);
  o*=mix(.35,1.,smoothstep(0.,.14,vV))*mix(.55,1.,smoothstep(1.,.80,vV));o=max(o,0.)*uLight;
  o+=vec3(1.,.60,.28)*uNear*(.62*exp(-vV*5.)*(.35+f)+.10*smoothstep(.55,.9,f));gl_FragColor=vec4(min(o,1.),1.);}`,{side:Mn}));I.frustumCulled=!1,A.add(I);let D=new Be(f,T(p,`varying vec3 vP,vW,vN;uniform float uFade;${Tn}${Lc}${Vh}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float fr=(.22+.7*pow(1.-max(dot(N,V),0.),4.))*.30;
  float o=env(reflect(-V,N))*fr*smoothstep(.06,-.10,fuera(vW))*uFade;gl_FragColor=vec4(vec3(1.,.95,.88)*o,1.);}`,{transparent:!0,blending:jr,depthWrite:!1}));return D.renderOrder=1,A.add(D),A},x=d(e),S=d(n),g=new Be(new As(.5,24),new ws({color:0}));g.position.z=.72,S.add(g),S.position.set(5.365,-.08,0);let u=new kn;return u.add(x,S),{root:u,a:x,b:S,U:e,U2:n}}function Gh(i,t){let e={type:us,format:Rn,minFilter:pn,magFilter:pn},n=new _n(4,4,{...e,count:2,samples:i?4:0,depthBuffer:!0});n.depthTexture=new Es(4,4,fi),n.depthTexture.minFilter=n.depthTexture.magFilter=Cn;let s=new _n(4,4,{depthBuffer:!1,minFilter:pn,magFilter:pn}),r=new _n(4,4,{...e,depthBuffer:!1,generateMipmaps:!0,minFilter:Nn}),a=new Gi,o=new wi,c=new Be(new ui(2,2));c.frustumCulled=!1,o.add(c);let l={...t,tA:{value:n.textures[0]},tB:{value:n.textures[1]},tD:{value:n.depthTexture},tO:{value:s.texture},tC:{value:r.texture},uPI:{value:new Ve},uPr:{value:new Ve},uVw:{value:new Ve},uL:{value:[]},uR:{value:new Ce},uT:{value:0},uMb:{value:0},uDim:{value:1},uAir:{value:1},uQ:{value:1},uZ:{value:new Ue},uF:{value:[0,1,2,3].map(()=>new Ue)},uFz:{value:new Ue},uEx:{value:1},uIn:{value:0}},h=0,f=0,p=new W,d=new W,x="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",S=`varying vec2 v;uniform sampler2D tA,tB,tO,tC;uniform highp sampler2D tD;uniform mat4 uPI,uPr,uVw;uniform vec4 uL[6];uniform vec4 uZ;uniform vec2 uR;uniform float uT,uMb,uDim,uAir,uSa,uQ;uniform vec3 TU,uAi,uSh,uHi;
  vec3 pos(vec2 u){vec4 p=uPI*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return p.xyz/p.w;}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`,g=(_,y=x)=>new Ze({uniforms:l,vertexShader:y,fragmentShader:S+_,depthTest:!1,depthWrite:!1}),u=i?16:8,R=i?18:8,A=g(`void main(){vec3 P=pos(v);if(P.z<-40.){gl_FragColor=vec4(1.);return;}vec2 e=1./uR;
  vec3 a=pos(v+vec2(e.x,0.))-P,b=P-pos(v-vec2(e.x,0.)),c=pos(v+vec2(0.,e.y))-P,d=P-pos(v-vec2(0.,e.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  float j=ign(gl_FragCoord.xy),o=0.,R=.42;vec2 k=vec2(uPr[0][0],uPr[1][1])*.5/-P.z;
  float n1=floor(${u}.*uQ),n2=floor(${R}.*uQ);for(int i=0;i<${u};i++){if(float(i)>=n1)break;float t=(float(i)+j)/n1,h=float(i)*2.39996+j*6.2832;vec2 u=v+vec2(cos(h),sin(h))*R*t*k;vec3 q=pos(u)-P;float l=dot(q,q);o+=max(0.,dot(q,N)-.012-.004*-P.z)/(l+.012)*smoothstep(R*R*1.6,0.,l);}
  o=pow(clamp(1.-o*R*2.1/n1,0.,1.),1.5);
  // sombra hacia el bombillo que mas alumbra este punto
  float best=0.;vec3 L=vec3(0.);for(int i=0;i<6;i++){vec3 q=(uVw*vec4(uL[i].xyz,1.)).xyz-P;float w=uL[i].w/(.3+dot(q,q))*step(0.,dot(q,N)+.05);if(w>best){best=w;L=q;}}
  if(uZ.w>.02){vec3 q=(uVw*vec4(uZ.xyz,1.)).xyz-P;float w=uZ.w*1.3/(.06+dot(q,q)*1.1)*step(0.,dot(q,N)+.05);if(w>best){best=w;L=q;}}
  float s=1.;if(best>0.){float D=length(L),m=min(D*.85,1.5);vec3 l=L/D;P+=N*(.010+.004*-P.z);float occ=0.;
   for(int i=0;i<${R};i++){if(float(i)>=n2)break;float t=(float(i)+.2+j)/n2;vec3 q=P+l*m*t*t;if(q.z>-.05)break;vec4 h=uPr*vec4(q,1.);vec2 u=h.xy/h.w*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float dz=pos(u).z-q.z;if(dz>.006+.03*t&&dz<.30){occ=max(occ,1.-t*t*.55);}}
   s=1.-occ;}
  if(!(o*o+s*s<9.)){o=1.;s=1.;}gl_FragColor=vec4(o,s,0.,1.);}`),T=g(`void main(){vec3 P=pos(v);float D=length(P),w=0.;vec2 e=1./(uR*.5),s=vec2(0.);
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 u=v+(vec2(x,y)-.5)*e;float z=pos(u).z,k=1./(.02+abs(z-P.z)*8./(1.+.4*-P.z));s+=texture2D(tO,u).rg*k;w+=k;}s/=w;
  vec3 c=texture2D(tA,v).rgb*mix(vec3(.10,.075,.06),vec3(1.),s.r)+texture2D(tB,v).rgb*mix(.05,1.,s.g)*mix(.55,1.,s.r);
  // aire: luz dispersa de cada bombillo a lo largo del rayo
  vec3 r=P/D,air=vec3(0.);float ex=exp(-D*.060);for(int i=0;i<6;i++){vec3 q=(uVw*vec4(uL[i].xyz,1.)).xyz;float b=dot(q,r),h=sqrt(max(dot(q,q)-b*b,.0016));air+=uAi*uL[i].w*(atan((D-b)/h)-atan(-b/h))/h*exp(-max(b,0.)*.10);}
  vec3 az=vec3(0.);if(uZ.w>.002){vec3 q=(uVw*vec4(uZ.xyz,1.)).xyz;float b=dot(q,r),h=sqrt(max(dot(q,q)-b*b,.0025));az=vec3(.70,.85,1.)*uZ.w*(atan((D-b)/h)-atan(-b/h))/h*.0065;}
  c=c*ex+az+air*.0066*uAir+vec3(.0042,.0036,.0032)*(1.-ex);float mk=1.-clamp(texture2D(tB,v).a,0.,1.);c=mix(min(c,vec3(40.)),texture2D(tA,v).rgb,mk);if(!(dot(c,c)<1e5))c=vec3(0.);if(!(mk>=0.))mk=0.;gl_FragColor=vec4(c,mk);}`),D=g(`varying vec4 vO;uniform vec4 uF[4];uniform float uEx,uIn;${Tn}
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
  void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);for(int i=0;i<4;i++){float o=0.;vec2 c=uF[i].xy*.5+.5;if(uF[i].z>.001)for(int k=0;k<16;k++){float f=float(k),a=f*2.39996;vec2 u=c+vec2(cos(a),sin(a)*1.4)*.011*sqrt((f+.5)/16.);vec4 p=uPI*vec4(vec3(clamp(u,.001,.999),textureLod(tD,clamp(u,.001,.999),0.).r)*2.-1.,1.);o+=step(uFz[i]-.13,-p.z/p.w);}vO[i]=o/16.;}}`),P=0,L=0;return{U:l,nivel(_){n.samples&&(n.samples=0,n.dispose()),l.uQ.value=_>1?.5:1},size(_,y){P=Math.max(8,Math.round(_)),L=Math.max(8,Math.round(y)),n.setSize(P,L),s.setSize(P>>1,L>>1),r.setSize(P,L),l.uR.value.set(P,L)},mats:[A,T,D],render(_,y,N,q,Z,X=9,lt=null){let H=l.uT.value,ot=Math.min(.1,Math.max(0,H-f));f=H;let j=l.uZ.value,Tt=Z.filter(tt=>tt.w>.01&&!tt.day).map(tt=>{p.set(tt.x,tt.y,tt.z);let Q=d.copy(p).applyMatrix4(N.matrixWorldInverse).z*-1;return[tt,Q,tt.w/(1+Q*Q*.085)]}).filter(tt=>tt[1]>.15).sort((tt,Q)=>Q[2]-tt[2]).slice(0,3),It=(tt,Q,Lt,jt,mt)=>{p.set(Q.x,Q.y,Q.z).project(N);let pe=Math.max(Math.abs(p.x),Math.abs(p.y)),ue=Math.min(1,Math.max(0,(1.06-pe)/.16));l.uF.value[tt].set(p.x,p.y,jt*ue*Math.min(1,Lt*1.6),mt),l.uFz.value.setComponent(tt,Lt)};for(let tt=0;tt<3;tt++){let Q=Tt[tt];Q?It(tt,Q[0],Q[1],Math.min(Q[2],1.1)*.6,0):l.uF.value[tt].set(0,0,0,0)}{let tt=d.set(j.x,j.y,j.z).applyMatrix4(N.matrixWorldInverse).z*-1;j.w>.01&&tt>.15?It(3,j,tt,j.w*1.05/(1+tt*.16),1):l.uF.value[3].set(0,0,0,0)}let Vt=Math.min(1,Math.max(0,(X+1.2)/1.8)),qt=Math.min(1,Math.max(0,(X-.9)/6.5)),Jt=Vt*Vt*(3-2*Vt)*(1-qt*qt*(3-2*qt));l.uIn.value=Jt,h+=(j.w*.55-h)*(1-Math.exp(-ot*(j.w*.55>h?14:2.6))),l.uEx.value=(1+.85*Jt)/(1+h),l.uL.value=Z,l.uPr.value.copy(N.projectionMatrix),l.uPI.value.copy(N.projectionMatrixInverse),l.uVw.value.copy(N.matrixWorldInverse);let Se=tt=>{if(tt&&(tt.scissorTest=!!lt,lt)){let Q=Math.floor(lt[0]*tt.width),Lt=Math.floor(lt[1]*tt.height);tt.scissor.set(Q,Lt,Math.max(1,Math.ceil(lt[2]*tt.width)-Q),Math.max(1,Math.ceil(lt[3]*tt.height)-Lt))}};lt&&q&&(q.scissorTest=!1,_.setRenderTarget(q),_.clear()),Se(n),_.setRenderTarget(n),_.render(y,N);let ve=(tt,Q)=>{c.material=tt,Se(Q),_.setRenderTarget(Q),_.render(o,a)};ve(A,s),ve(T,r),ve(D,q),q&&(q.scissorTest=!1)}}}var Sg=[[0,0,1.1],[0,0,-1],[0,0,-4],[.7,-.3,-9],[2.8,-1.3,-15],[3.2,.5,-22],[1.2,1.5,-29],[0,.6,-36],[-.8,-.6,-43],[0,-.3,-50],[0,0,-56],[0,0,-62],[0,0,-68]].map(i=>new W(...i)),rl=new Cs(Sg,!1,"centripetal");rl.arcLengthDivisions=800;var Fc=rl.getLength(),ee=Fc-4,Xh=ee+2.6,aa=36,Zi=700,al=[],oa=new Float32Array((Zi+1)*16);{let i=new W(0,1,0);for(let t=0;t<=Zi;t++){let e=t/Zi,n=rl.getPointAt(e),s=rl.getTangentAt(e),r=new W().crossVectors(s,i).normalize(),a=new W().crossVectors(r,s);al.push([n,s,r,a]),al[t].forEach((o,c)=>{let l=(c*(Zi+1)+t)*4;oa[l]=o.x,oa[l+1]=o.y,oa[l+2]=o.z,oa[l+3]=1})}}var Dc=new Ei(oa,Zi+1,4,Rn,Kn);Dc.needsUpdate=!0;var cn=(i,t,e)=>i+(t-i)*e,Pn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),bg=i=>i-Math.floor(i);function Ii(i){let t=Math.min(Zi-1e-4,Math.max(0,i/Fc*Zi)),e=Math.floor(t),n=t-e;return al[e].map((s,r)=>s.clone().lerp(al[e+1][r],n))}var sl=i=>Pn(aa-9,aa-5,i)*(1-Pn(aa+5,aa+9,i)),Yh=i=>Pn(ee-13,ee-7,i),Ri=i=>cn(.5,1.5,Pn(1,7,i))+.1*Math.sin(i*.31)*Pn(6,10,i)+2.3*sl(i)+.55*Yh(i),Wh=i=>(i%2?1:-1)*(.55+.75*bg(Math.sin(i*12.9)*43.7)),Bs=new Ue(0,.05,0,0),Zh=i=>Pn(1,6,i)*(1-Pn(ee-15,ee-8,i)),Tg=(i,t,e,n)=>{let s=i*.85-Bs.x,r=Math.sin(s+.35*Math.sin(s)),a=e*e+n*n+1e-4,o=(e*e-n*n)/a,c=2*e*n/a;return 1+Bs.y*Zh(t)*(.25+.75*r)*(1+.45*(o*Math.cos(t*.5)+c*Math.sin(t*.5)))},qh=(i,t,e,n,s,r)=>{let a=e-s,o=Pn(1.6,13,a)*(1-Pn(ee-15,ee-8,e))*(.92+.08*Math.sin(r*.4+e*.2)),c=e/4.2,l=Math.floor(c),h=cn(Wh(l),Wh(l+1),Pn(.3,.7,c-l)),f=o*(h+n)+Bs.z*.045*Math.max(a,0)*Zh(e),p=(1+.16*o*Math.sin(e*1.1+r*.3))*Tg(a,e,i,t),d=Math.pow(Math.max(a-4,0),2)*.01*(1-Pn(ee-30,ee-16,e)),x=Math.cos(f),S=Math.sin(f);return[(i*x-t*S)*p+d*Math.sin(s*.13+1),(i*S+t*x)*p+d*Math.cos(s*.17)]},Uc=`uniform highp sampler2D uPath;uniform float uS,uT;uniform vec4 uBr;
 float sst(float a,float b,float x){return smoothstep(a,b,x);}
 float gk(float i){return (mod(i,2.)>.5?1.:-1.)*(.55+.75*fract(sin(i*12.9)*43.7));}
 vec4 pt(float s,int r){float f=clamp(s/${Fc.toFixed(4)}*${Zi}.,0.,${Zi}.-.001);int i=int(f);return mix(texelFetch(uPath,ivec2(i,r),0),texelFetch(uPath,ivec2(i+1,r),0),f-float(i));}
 void bendIt(vec3 l,vec3 n,float ext,out vec3 W,out vec3 N){float s=l.z,d=s-uS,am=sst(1.6,13.,d)*(1.-sst(${(ee-15).toFixed(3)},${(ee-8).toFixed(3)},s))*(.92+.08*sin(uT*.4+s*.2));
  float q=s/4.2,i=floor(q),g=mix(gk(i),gk(i+1.),sst(.3,.7,q-i));float vv=sst(1.,6.,s)*(1.-sst(${(ee-15).toFixed(3)},${(ee-8).toFixed(3)},s)),h=d*.85-uBr.x,hh=h+.35*sin(h);vec2 lq=l.xy*l.xy;float lo=1.+.45*dot(vec2(lq.x-lq.y,2.*l.x*l.y)/(lq.x+lq.y+1e-4),vec2(cos(s*.5),sin(s*.5))),so=1.+uBr.y*vv*(.25+.75*sin(hh))*lo,ds=uBr.y*vv*.75*cos(hh)*(1.+.35*cos(h))*.85*lo;float a=am*(g+ext)+uBr.z*.045*max(d,0.)*vv,k=(1.+.16*am*sin(s*1.1+uT*.3))*so,b=pow(max(d-4.,0.),2.)*.010*(1.-sst(${(ee-30).toFixed(3)},${(ee-16).toFixed(3)},s));
  mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));vec2 p=m*l.xy*k+b*vec2(sin(uS*.13+1.),cos(uS*.17));vec2 e=m*n.xy;
  vec3 R=pt(s,2).xyz,U=pt(s,3).xyz,Z=pt(s,1).xyz;W=pt(s,0).xyz+R*p.x+U*p.y;N=normalize(R*e.x+U*e.y+Z*(n.z-ds*dot(l.xy,n.xy)));}`,Nc=11,le=()=>(Nc=Nc*16807%2147483647)/2147483647,qn=(i,t,e)=>new W(i,t,e),Os=(...i)=>new W(...i),Pi={TU:{value:Os()},uEm:{value:Os()},uAi:{value:Os()},uFi:{value:Os()},uHl:{value:Os()},uSa:{value:1},uSh:{value:Os()},uHi:{value:Os()}},Jh=[[[1,.6,.29],[1,.5,.17],[1,.58,.27],[.03,.034,.04],[1,.93,.84],.94,[1,1,1],[1,1,1]],[[1,.69,.42],[1,.56,.23],[.6,.66,.66],[.034,.066,.092],[.7,.88,1],.8,[.66,.95,1.2],[1,.99,.95]],[[.64,.84,1],[.74,.9,1],[.36,.58,.8],[.026,.048,.076],[.68,.86,1],.5,[.68,.93,1.22],[.92,1,1.06]],[[.92,1,.76],[.92,1,.76],[.5,.62,.46],[.03,.046,.038],[.86,1,.88],.5,[.76,1.06,.86],[.97,1.02,.9]],[[.86,.8,.74],[.96,.8,.62],[.46,.62,.74],[.03,.057,.084],[.69,.87,1],.66,[.67,.94,1.21],[.97,.995,1]]];function Oc(i){let t=Jh[i];["TU","uEm","uAi","uFi","uHl","uSa","uSh","uHi"].forEach((n,s)=>{n==="uSa"?Pi[n].value=t[s]:Pi[n].value.set(...t[s])})}Oc(1);var il=[[.66,.95,.86],[.8,1,.93],[.2,.4,.39],[.016,.026,.03],[.78,.92,1],.96,[.72,.95,1.05],[1.02,1,.95]];function jh(i){let t=Jh[1];["TU","uEm","uAi","uFi","uHl","uSa","uSh","uHi"].forEach((n,s)=>{n==="uSa"?Pi[n].value=cn(t[s],il[s],i):Pi[n].value.set(cn(t[s][0],il[s][0],i),cn(t[s][1],il[s][1],i),cn(t[s][2],il[s][2],i))})}function $h(i){Nc=11;let t=[[0,0]],e=Array.from({length:6},()=>new Ue),n=[],s=qn(0,0,-99),r={...Pi,uZ:{value:new Ue},uZp:{value:s},uZd:{value:qn()},uZv:{value:new Ue(9,0,0,0)},uBr:{value:Bs},uT:{value:0},uS:{value:0},uPath:{value:Dc},uL:{value:e},uDir:{value:qn(0,0,-1)},uHead:{value:1},uDim:{value:1}},a=new kn,o={p:[],n:[],t:[],i:[],u:[]},c=0,l=qn(),h=qn(),f=qn(),p=qn(),d=qn(),x=qn();function S(K,v,m,F,z,st,G=0){let ct=qn(.31,.95,.1),bt=z===3?1.6:z===4?1.25:z===1?.8:.42;K(.5,d);let At=typeof F=="function"?F(.5,d.z):F,gt=Math.max(1,Math.round(6.2832*At/bt)),Ct=Math.max(6.2832*At/gt,bt*.6),ne=st*7.31%1,Wt=0,Et=qn();for(let $t=0;$t<=v;$t++){let B=$t/v;K(B,d),$t&&(Wt+=Et.distanceTo(d)),Et.copy(d),K(Math.min(1,B+.002),x),B+.002>1&&(K(1-.002,l),x.copy(d).add(d).sub(l)),l.subVectors(x,d).normalize(),h.copy(ct).addScaledVector(l,-ct.dot(l)).normalize(),ct.copy(h),f.crossVectors(l,h);let vt=typeof F=="function"?F(B,d.z):F;for(let dt=0;dt<=m;dt++){let Xt=dt/m*Math.PI*2;p.copy(h).multiplyScalar(Math.cos(Xt)).addScaledVector(f,Math.sin(Xt)),o.p.push(d.x+p.x*vt,d.y+p.y*vt,d.z+p.z*vt),o.n.push(p.x,p.y,p.z),o.t.push(z,d.z+(Math.abs(l.z)<.5?B*2:0),st,G),o.u.push(dt/m*gt+ne,Wt/Ct+ne*3)}}for(let $t=0;$t<v;$t++)for(let B=0;B<m;B++){let vt=c+$t*(m+1)+B,dt=vt+m+1;o.i.push(vt,vt+1,dt,dt,vt+1,dt+1)}c+=(v+1)*(m+1)}let g=(K,v,m,F,z,st,G,pt=0,ct=i?36:24)=>S((bt,At)=>At.set(K+Math.cos(bt*6.2832)*F,v+Math.sin(bt*6.2832)*F,m),ct,i?8:6,z,st,G,pt),u=(K,v,m,F)=>S((z,st)=>st.set(K.x,K.y,K.z+(z-.5)*2*v),8,10,z=>v*Math.sqrt(Math.max(4e-4,1-(2*z-1)**2)),m,F),R=()=>0,A=K=>{let v={tw:(le()-.5)*.1,f:.18+le()*.28,p:le()*6.28,f2:.5+le()*.8,phi:(K.th||0)+(le()-.5)*1.1,sd:le(),...K};return v.ch=R(v.th),v.at=(m,F)=>{let z=Pn(3,9,m),st=v.th+v.tw*(m-4)*z*.5+v.w*Math.sin(m*v.f+v.p)*z+v.w*.5*Math.sin(m*v.f2+v.p*2)*z,G=Ri(m)+v.off*cn(.4,1,z)+v.w*.5*Math.sin(m*v.f2*.9+v.p)*z-v.off*0,pt=Math.cos(st)*G,ct=Math.sin(st)*G,bt=Pn(ee-13,ee-3.3,m);if(bt>0){let At=t[v.ch],gt=1.16+v.r*1.1;pt=cn(pt,At[0]+Math.cos(v.phi)*gt,bt),ct=cn(ct,At[1]+Math.sin(v.phi)*gt,bt)}return F.set(pt,ct,m)},v},T=i?300:190,I=.9,D=ee-2.1,P=(K,v,m)=>S((F,z)=>K.at(cn(I,D,F),z),T,m,(F,z)=>K.r*cn(.28,1,Pn(1,6,z))*(v===4?1+.035*Math.sin(z*2.3+K.sd*40)+.022*Math.sin(z*6.1+K.sd*90)-.07*Math.pow(Math.max(0,Math.sin(z*.83+K.sd*70)),24):1+.05*Math.sin(z*3.1+K.sd*50)+.04*Math.sin(z*9.7+K.sd*20)),v,K.sd);for(let K=0;K<9;K++){let v=A({th:(K+le()*.5)/9*6.283+.3,off:-.05,r:.14+le()*.1,w:.012});v.tw=0,P(v,4,i?28:18);for(let m=5+le()*5;m<ee-4;m+=4+le()*6){v.at(m,d);let F=d.x,z=d.y;g(F,z,m,v.r+.012,.034,4,v.sd,0,i?22:16),g(F,z,m+.085,v.r+.012,.034,4,v.sd,0,i?22:16)}}for(let K=0;K<7;K++)P(A({th:le()*6.283,off:-.2-le()*.1,r:.07+le()*.07,w:.05}),1,i?30:18);let L=i?40:25;for(let K=0;K<L;K++){let v=le()<.55,m=v?-1.57+(le()-.5)*2.1:le()*6.283;P(A({th:m,off:-.14-le()*(v?.46:.28),r:.022+le()*le()*.06,w:v?.15:.09}),0,i?12:7)}let _=i?30:18;for(let K=0;K<_;K++){let v=6+K/_*(ee-24)+le()*1.2,m=le()<.72?.25+le()*2.64:le()*6.283,F=.026+le()*.04,z=1.6+le()*2.2,st=.45+le()*.5,G=(le()-.5)*.7,pt=Ri(v)-.08,ct=.55+le()*.25,bt=(Ct,ne)=>{let Wt=v+z*(1-Math.pow(Ct,1.6)*.25)*Ct,Et=Ri(Wt)-.08,$t=Ct*Ct,B=Math.cos(m+G*Ct*.3)*cn(pt,Et,Ct),vt=Math.sin(m+G*Ct*.3)*cn(pt,Et,Ct);B=cn(B,B*.72+G*.3,$t),vt=vt-st*$t*(vt>0?1:-.5);let dt=Math.hypot(B,vt);return dt<ct&&(B*=ct/dt,vt*=ct/dt),ne.set(B,vt,Wt)};S(bt,i?34:22,i?14:8,F,0,le()),bt(1,d),bt(.97,x);let At=d.clone(),gt=d.clone().sub(x).normalize();n.push({p:At,d:gt});for(let Ct=0;Ct<(i?9:5);Ct++){let ne=qn(le()-.5,le()-.5,le()-.5).multiplyScalar(1.5),Wt=.1+le()*.16;S((Et,$t)=>$t.copy(At).addScaledVector(gt,Wt*Et-.01).addScaledVector(ne,Wt*Et*Et*.9),5,4,Et=>.0055*(1-Et*.4),2,le())}}for(let K=0;K<(i?22:12);K++){let v=7+le()*(ee-26),m=1+le()*2,F=.9+le()*1.3,z=.9+le()*1.3;S((st,G)=>{let pt=v+m*st,ct=Ri(pt)-.12,bt=cn(F,z,st),At=Math.sin(bt)*ct-Math.sin(Math.PI*st)*(.25+m*.1);return G.set(Math.cos(bt)*ct,Math.max(At,.56),pt)},24,i?7:5,.014+le()*.026,0,le())}S((K,v)=>v.set(0,0,cn(1,ee-2.15,K)),i?240:170,36,(K,v)=>cn(Ri(v)+.22+.25*Yh(v),1.08,Pn(ee-3.3,ee-2.2,v)),3,0);for(let K=7;K<ee-13;K+=2.6+le()*1.8)g(0,0,K,Ri(K)+.17,.05,4,le());let y=i?17:12;for(let K=0;K<y;K++){let v=aa-7+K*14/(y-1),m=1.35+.95*Math.sin(Math.PI*K/(y-1)),F=(K%2?1:-1)*(.8+K*.19),z=[[-m,-m,m,-m],[m,-m,m,m],[m,m,-m,m],[-m,m,-m,-m]];for(let st of[1,1.42])for(let G of z)S((pt,ct)=>ct.set(cn(G[0],G[2],pt)*st*1.06,cn(G[1],G[3],pt)*st,v),2,i?10:7,st>1?.035:.062,4,le(),F*(st>1?-1:1));for(let st of[[-1,-1],[1,-1],[1,1],[-1,1]])S((G,pt)=>pt.set(st[0]*m*1.06*cn(1,1.9,G),st[1]*m*cn(1,1.9,G),v),2,6,.028,4,le(),F)}let N=[],q=(K,v,m,F=0,z=1)=>{let st=qn(K,v,m);N.push({x:K,y:v,s:m,ext:F,pw:z,fl:le()<.22,ph:le()*9});let G=Math.hypot(K,v)||1,pt=K/G,ct=v/G;u(st,.052,5,N.length-1),S((bt,At)=>At.set(K+pt*cn(.05,.2,bt),v+ct*cn(.05,.2,bt),m),2,9,.035,4,le(),F);for(let bt of[-.05,0,.05])g(K,v,m+bt,Math.sqrt(.085*.085-bt*bt),.005,4,0,F,14);S((bt,At)=>At.set(K+Math.cos(bt*6.283)*.085*pt,v+Math.cos(bt*6.283)*.085*ct,m+Math.sin(bt*6.283)*.085),14,4,.005,4,0)};{let K=0;for(let v=5.2;v<ee-14;v+=4.6+le()*1.4,K++){let m=K%2?.75+le()*.4:2+le()*.5,F=sl(v)>.3?1.5:Ri(v)-.36;q(Math.cos(m)*F,Math.sin(m)*F,v,0,sl(v)>.3?2.2:K?1:.4)}}N.push({x:0,y:0,s:ee+1.2,ext:0,pw:1.1,fl:!1,ph:0,day:1},{x:0,y:.2,s:ee-2.9,ext:0,pw:.26,fl:!1,ph:0,day:1});for(let K of t){g(K[0],K[1],ee-2.3,1.1,.13,4,le(),0,56),g(K[0],K[1],ee-2.5,1,.045,4,le(),0,48);for(let v=0;v<10;v++){let m=v/10*6.283;u(qn(K[0]+Math.cos(m)*1.12,K[1]+Math.sin(m)*.93,ee-2.44),.032,4,le())}}let Z=new gn;Z.setAttribute("position",new we(o.p,3)),Z.setAttribute("normal",new we(o.n,3)),Z.setAttribute("aT",new we(o.t,4)),Z.setAttribute("aU",new we(o.u,2)),Z.setIndex(o.i);let X=384,lt=1536,H=new Float32Array(X*lt);for(let K=0;K<o.p.length/3;K++){let v=o.t[K*4];if(v===3||v>4.5||v===2)continue;let m=o.p[K*3],F=o.p[K*3+1],z=o.p[K*3+2],st=Ri(z)+.22-Math.hypot(m,F);if(st>.75||st<-.2)continue;let G=Math.floor((Math.atan2(F,m)/6.28319+1)%1*X),pt=Math.floor(z/ee*lt);pt<0||pt>=lt||(H[pt*X+G]+=Math.exp(-Math.max(st,0)*2.2))}let ot=(K,v,m,F,z)=>{let st=new Float32Array(K.length);for(let G=0;G<lt;G++)for(let pt=0;pt<X;pt++){let ct=0;for(let bt=-z;bt<=z;bt++){let At=(pt+bt*v+X)%X,gt=Math.min(lt-1,Math.max(0,G+bt*m));ct+=K[gt*X+At]*(z+1-Math.abs(bt))}st[G*X+pt]=ct/((z+1)*(z+1))}return st},j=ot(ot(H,1,0,0,4),0,1,0,7),Tt=new Uint8Array(X*lt);for(let K=0;K<Tt.length;K++)Tt[K]=255*Math.exp(-j[K]*2.6);let It=new Ei(Tt,X,lt,Qr,hi);It.minFilter=It.magFilter=pn,It.wrapS=bs,It.needsUpdate=!0;let Vt=(...K)=>{let v=new Ei(new Uint8Array([...K,255]),1,1);return v.needsUpdate=!0,v},qt={uMa:{value:Vt(70,45,30)},uMn:{value:Vt(128,128,170)},uCa:{value:Vt(190,185,180)},uCn:{value:Vt(128,128,140)},uOc:{value:It}},Jt=new qi,Se={n:0,t:[]};Se.ok=Promise.all([["uMa","ma"],["uMn","mn"],["uCa","ca"],["uCn","cn"]].map(([K,v])=>new Promise(m=>Jt.load(v+".webp",F=>{F.wrapS=F.wrapT=bs,F.anisotropy=i?8:2,F.flipY=!1,F.colorSpace=In,F.needsUpdate=!0,qt[K].value=F,Se.t.push(F),Se.n++,m()},void 0,()=>m())))),Se.t.push(It,Dc),Object.assign(qt,r),qt.uLp={value:qn()};let ve=i?6:4,tt="uniform vec4 uL[6];uniform vec3 TU;",Q=`layout(location=0) out highp vec4 gA;layout(location=1) out highp vec4 gB;
`,Lt=new Ze({glslVersion:Qn,uniforms:qt,side:Mn,vertexShader:`attribute vec4 aT;attribute vec2 aU;varying vec3 vW,vN,vL;varying vec4 vT;varying vec2 vU;${Uc}uniform vec3 uZp,uZd;uniform vec4 uZv;void main(){vec3 q=position;if(aT.x<.5||(aT.x>1.5&&aT.x<2.5))q+=(vec3(uZd.y,-uZd.x,0.)*.10+vec3(0.,.05,0.))*uZv.z*exp(-2.6*distance(q,uZp));bendIt(q,normal,aT.w,vW,vN);vL=position;vT=aT;vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Q+`varying vec3 vW,vN,vL;varying vec4 vT;varying vec2 vU;uniform float uT,uHead;uniform vec3 uEm,uFi,uHl;uniform vec4 uZ,uZv;uniform vec3 uZp;uniform vec3 uDir,uLp;uniform sampler2D uMa,uMn,uCa,uCn,uOc;${Tn}${tt}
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
  for(int i=0;i<${ve};i++){vec3 l=uL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float p=uL[i].w/(.35+d2)*1.25;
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
  vec3 qa=amb*ao,qb=dir*mix(ao,1.,.35);if(!(dot(qa,vec3(1.))<1e4))qa=vec3(0.);if(!(dot(qb,vec3(1.))<1e4))qb=vec3(0.);qb*=min(1.,5./max(max(qb.r,qb.g),max(qb.b,1e-3)));gA=vec4(min(qa,vec3(5.))+em,1.);gB=vec4(qb,1.);}`}),jt=new Be(Z,Lt);jt.frustumCulled=!1,a.add(jt);let mt=new cs;mt.setAttribute("position",new we([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),mt.setIndex([0,1,2,0,2,3]);let pe=[],ue=[];N.forEach((K,v)=>{K.day||(pe.push(K.x,K.y,K.s),ue.push(.55*Math.sqrt(K.pw),0,v,K.ext))});let U=i?46:20;for(let K=0;K<U;K++){let v=8+K/U*(ee-13),m=Ri(v)*(.45+le()*.35),F=-1.57+(le()-.5)*3.6;pe.push(Math.cos(F)*m,Math.sin(F)*m,v),ue.push(.7+le()*.8+sl(v)*.8,1,le()*20,0)}mt.setAttribute("aP",new Wi(new Float32Array(pe),3)),mt.setAttribute("aQ",new Wi(new Float32Array(ue),4)),mt.instanceCount=pe.length/3;let xe=new Float32Array(32);r.uFl={value:xe};let se=new Be(mt,new Ze({glslVersion:Qn,uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,blending:Yi,blendSrc:yi,blendDst:rs,vertexShader:`attribute vec3 aP;attribute vec4 aQ;varying vec2 vU;varying vec4 vQ;varying vec3 vW;varying float vZ,vF;uniform float uFl[32];${Uc}void main(){vec3 W,N;vec3 p=aP;float k=fract(uT*.045+aQ.z*.37);if(aQ.y>.5)p.y+=k*.9;bendIt(p,vec3(0,1,0),aQ.w,W,N);vW=W;
   vF=aQ.y>.5?sin(3.1416*k):uFl[int(mod(aQ.z,32.))];vec4 m=viewMatrix*vec4(W,1.);vZ=-m.z;m.xy+=position.xy*aQ.x*(aQ.y>.5?.7+k*.8:1.);if(aQ.y<.5)m.z+=.07;vU=position.xy;vQ=aQ;gl_Position=projectionMatrix*m;}`,fragmentShader:Q+`varying vec2 vU;varying vec4 vQ;varying vec3 vW;varying float vZ,vF;uniform float uT,uDim;${Tn}${tt}void main(){if(uDim<.99)discard;float r=length(vU);if(r>1.)discard;
   if(vQ.y<.5){float g=pow(1.-r,3.4)*.42+pow(1.-r,14.)*.8;g*=vF*exp(-vZ*.05)*smoothstep(.3,1.4,vZ);gA=vec4(TU*g*.30,0.);gB=vec4(0.);return;}
   float n=fbm(vec3(vU*1.5+vQ.z,uT*.10+vQ.z));n=smoothstep(.34,.78,n)*smoothstep(1.,.25,r)*vF*smoothstep(.5,2.4,vZ)*exp(-vZ*.05);
   vec3 c=vec3(.012);for(int i=0;i<${ve};i++){float d=length(uL[i].xyz-vW);c+=TU*uL[i].w*.20/(1.+d*d*.9);}
   n*=smoothstep(.9,2.6,vZ);gA=vec4(c*.16*n,n*.20);gB=vec4(0.,0.,0.,n*.20);}`}));se.frustumCulled=!1,se.renderOrder=5,a.add(se);let oe=Ii(ee-2.4),Gt={uT:r.uT,uK:{value:0},TU:Pi.TU};{let K=new Zr(1.02,1.02,9,i?56:32,30,!0);K.rotateX(Math.PI/2),K.translate(0,0,-4.5);let v=new Be(K,new Ze({glslVersion:Qn,side:Dn,uniforms:Gt,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Q+`varying vec3 vP;uniform float uT,uK;uniform vec3 TU;${Tn}void main(){float d=-vP.z,a=atan(vP.y,vP.x);float g=fbm(vec3(cos(a)*3.,sin(a)*3.,d*1.4)),h=n3(vec3(cos(a)*16.,sin(a)*16.,d*6.)),m=smoothstep(.25,.85,g);vec3 al=mix(vec3(.034,.027,.022),vec3(.095,.050,.026),m)*(.75+.5*h);al*=.55+.45*smoothstep(0.,.10,abs(fract(d*.9)-.5)-.03);
   float l=.02+1.6*exp(-(9.-d)*.42)+3.*exp(-(9.-d)*1.3);float gl=pow(n3(vec3(a*9.,d*.6,2.)),3.)*exp(-(9.-d)*.5)*1.4;gA=vec4(TU*vec3(1.05,1.05,1.1)*(al*l*1.7+gl*.22),1.);gB=vec4(0.,0.,0.,1.);}`}));v.position.copy(oe[0]),a.add(v);let m=new Be(new As(1.04,48),new Ze({glslVersion:Qn,uniforms:Gt,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Q+`varying vec2 v;uniform float uT;${Tn}void main(){float h=-.18+.05*sin(v.x*3.);float n=fbm(vec3(v*vec2(1.8,2.6)-vec2(uT*.10,uT*.03),uT*.07));vec3 sky=mix(vec3(1.,.83,.58),vec3(.86,.76,.62),smoothstep(-.1,.9,v.y)),gr=mix(vec3(.50,.29,.13),vec3(.74,.50,.27),smoothstep(-1.,h,v.y));vec3 c=mix(gr,sky,smoothstep(-.02,.05,v.y-h));c=mix(c,vec3(1.,.85,.62),smoothstep(.30,.72,n)*smoothstep(.7,-.2,abs(v.y-h)));gA=vec4(vec3(.62,.95,.86)*1.7,1.);gB=vec4(0.,0.,0.,1.);}`}));m.position.copy(oe[0]).addScaledVector(oe[1],9),m.name="dk",v.name="me",a.add(m)}{let K=i?70:34,v=new cs;v.setAttribute("position",new we([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),v.setIndex([0,1,2,0,2,3]);let m=new Float32Array(K*4);for(let G=0;G<m.length;G++)m[G]=le();v.setAttribute("aS",new Wi(m,4)),v.instanceCount=K;let F={forceSinglePass:!0,glslVersion:Qn,uniforms:r,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:yi,blendDst:yi,side:Mn},z=new Be(v,new Ze({...F,vertexShader:`attribute vec4 aS;varying vec3 vC;varying float vX;uniform vec3 uZp,uZd;uniform vec4 uZv;${Uc}
   vec3 vuelo(float t,float piso){vec3 r=vec3(aS.x-.5,aS.y-.35,aS.z-.5)*2.;vec3 v=(uZd*.9+r*1.25)*(.5+1.9*aS.w*aS.w);float k=1.-exp(-1.6*t);vec3 p=uZp+v*k/1.6;float g=5.2,y=uZp.y+v.y*t*.8-.5*g*t*t;
    if(y<piso){float vy=v.y*.8,h=max(uZp.y-piso,.0),th=(vy+sqrt(vy*vy+2.*g*h))/g,b=(.25+.3*aS.x)*sqrt(vy*vy+2.*g*h),u=t-th;y=piso+max(0.,b*u-.5*g*u*u);}
    p.y=y;return p;}
   void main(){float t0=aS.x<.45?0.:aS.x<.75?.14:.30,t=uZv.x-t0-aS.y*.05,li=.35+.85*aS.z;if(t<0.||t>li){gl_Position=vec4(0.,0.,-9.,1.);vC=vec3(0.);vX=0.;return;}
    float piso=-uZv.y+.10*aS.w;vec3 a=vuelo(t,piso),b=vuelo(max(0.,t-.028),piso),A,B,N;bendIt(a,vec3(0,1,0),0.,A,N);bendIt(b,vec3(0,1,0),0.,B,N);
    vec4 p=projectionMatrix*viewMatrix*vec4(A,1.),q=projectionMatrix*viewMatrix*vec4(B,1.);if(p.w<.12||q.w<.12){gl_Position=vec4(0.,0.,-9.,1.);return;}
    float as=projectionMatrix[1][1]/projectionMatrix[0][0];vec2 e=(p.xy/p.w-q.xy/q.w)*vec2(as,1.);float L=length(e);e=L>1e-5?e/L:vec2(0.,1.);vec4 c=position.y>.5?p:q;float w=max(.0035*projectionMatrix[1][1]/c.w,.0016);
    c.xy+=(vec2(-e.y,e.x)*position.x*w+e*(position.y>.5?1.:-1.)*w)/vec2(as,1.)*c.w;gl_Position=c;vX=position.x;float f=1.-t/li;vC=mix(vec3(1.,.20,.03),vec3(1.,.78,.46),f*f)*f*(7.+16.*f)*(position.y>.5?1.:.35);}`,fragmentShader:Q+"varying vec3 vC;varying float vX;void main(){gA=vec4(vC*(1.-vX*vX),0.);gB=vec4(0.);}"}));z.frustumCulled=!1,z.renderOrder=7;let st=new Be(new ui(2,2),new Ze({...F,vertexShader:"varying vec2 v;uniform vec4 uZ;void main(){v=position.xy;vec4 m=viewMatrix*vec4(uZ.xyz,1.);m.xy+=position.xy*.26;m.z+=.04;gl_Position=uZ.w>.001?projectionMatrix*m:vec4(0.,0.,-9.,1.);}",fragmentShader:Q+`varying vec2 v;uniform vec4 uZ,uZv;${Tn}void main(){float r=length(v);if(r>1.)discard;float k=floor(uZv.x*34.),e=0.;
    for(int i=0;i<3;i++){float f=float(i),an=h31(vec3(k,f,3.))*6.283,ln=.35+.5*h31(vec3(f,k,8.));vec2 d=vec2(cos(an),sin(an)),q=vec2(dot(v,d),dot(v,vec2(-d.y,d.x)));float x=q.x/ln,w=(n3(vec3(q.x*9.,k,f*7.))-.5)*.34+(n3(vec3(q.x*27.,k+3.,f))-.5)*.13;e+=smoothstep(.030,.0,abs(q.y-w*smoothstep(0.,.3,x)))*step(0.,x)*smoothstep(1.,.75,x);}
    gA=vec4(min(uZ.w,1.2)*(vec3(.62,.80,1.)*e*16.+vec3(.75,.88,1.)*(exp(-r*r*70.)*22.+exp(-r*r*9.)*.55*(1.-r))),0.);gB=vec4(0.);}`}));st.frustumCulled=!1,st.renderOrder=8,a.add(z,st)}let kt={t0:-9,nx:0,i:-1,p:[[0,.07,1]],on:null,f:null};function Bt(K,v,m){let F=v-kt.t0;if(kt.f!=null||!m&&v>kt.nx&&F>1.2){let G=n.map((pt,ct)=>[pt.p.z-K,ct]).filter(([pt,ct])=>pt>1.7&&pt<7.5&&(kt.f!=null||ct!==kt.i));if(G.length){kt.i=G[kt.f!=null?0:Math.floor(Math.random()*Math.min(3,G.length))][1];let pt=n[kt.i],ct=Math.random();s.copy(pt.p),r.uZd.value.copy(pt.d),r.uZv.value.y=Ri(pt.p.z)-.12,kt.p=kt.f!=null||ct<.6?[[0,.07,1],[.14,.05,.6],[.3,.1,.85]]:[[0,.09,1],[.22,.06,.55]],kt.f!=null?kt.t0=v-kt.f:(kt.t0=v,kt.on&&kt.on(pt.p.z-K,kt.p)),F=v-kt.t0}else kt.f!=null&&(F=9);kt.nx=v+1.5+Math.random()*2.6}let z=0,st=0;for(let[G,pt,ct]of kt.p){let bt=F-G;bt>=0&&(z=Math.max(z,ct*(bt<pt?1:Math.exp(-(bt-pt)*38))),st+=ct*Math.exp(-bt*9)*Math.cos(bt*38))}if(r.uZv.value.x=F,r.uZv.value.z=F<2?st:0,r.uZv.value.w=F>=0&&F<2.5?Math.exp(-F*2.1):0,z>.004&&s.z-K>-1){let[G,pt]=qh(s.x,s.y,s.z,0,K,v),ct=Ii(s.z);ct[0].addScaledVector(ct[2],G).addScaledVector(ct[3],pt),r.uZ.value.set(ct[0].x,ct[0].y,ct[0].z,z)}else r.uZ.value.w=0}let de=N.map(()=>1);function qe(K,v,m){r.uT.value=v,r.uS.value=K,Bt(K,v,m),N.forEach((z,st)=>{let G=.94+.06*Math.sin(v*9+z.ph*7);if(z.fl){let pt=Math.sin(v*3.1+z.ph)+Math.sin(v*7.7+z.ph*3)+Math.sin(v*17.3);G*=pt>-1.1?1:.18}de[st]=G,xe[st]=G*z.pw});let F=N.map((z,st)=>[z,st]).filter(([z])=>z.s>K-2.5).slice(0,ve);for(let z=0;z<6;z++){let st=F[z];if(!st){e[z].w=0;continue}let[G,pt]=st;e[z].day=!!G.day;let[ct,bt]=qh(G.x,G.y,G.s,G.ext,K,v),At=Ii(G.s);At[0].addScaledVector(At[2],ct).addScaledVector(At[3],bt),e[z].set(At[0].x,At[0].y,At[0].z,de[pt]*G.pw*Pn(-2.5,-1,G.s-K)*(G.day?G.s<ee?1-Pn(ee-12,ee-6,K):1-Pn(ee-7,ee-1.5,K):1)*(z===ve-1&&F.length>=ve?.6:1))}}return{group:a,dk:a.getObjectByName("dk"),me:a.getObjectByName("me"),TX:qt,U:r,ev:kt,update:qe,L:e,lp:qt.uLp.value,tx:Se,tris:o.i.length/3}}var tn=-1.95,Ln=2,zs=new W(0,-.04,-2.6),ri=14,at=(i=0,t=0,e=0)=>new W(i,t,e),un=(i,t,e)=>i+(t-i)*e;function Kh(i,t){let e=77,n=()=>(e=e*16807%2147483647)/2147483647,s=w=>(n()-.5)*w,r={p:[],n:[],o:[],t:[],i:[],e:[]},a=null,o=0,c=0,l=at(),h=at(),f=new Ee,p=new Ve,d=(w,k,$,E,it)=>{let ut=w.a,Y=w.f;it[0]=ut*(Math.sin($*5.1*Y+w.s)+.6*Math.sin(E*7.3*Y+w.s*2.1+k*3)),it[1]=ut*(Math.sin(k*4.3*Y+w.s*1.7)+.7*Math.sin(E*6.1*Y+w.s*.6)),it[2]=ut*.7*(Math.sin(k*6.7*Y+w.s*3)+Math.sin($*5.9*Y+w.s*.9));for(let ht of w.d){let Nt=k-ht[0],Ut=$-ht[1],ft=E-ht[2],Dt=ht[6]*Math.exp(-(Nt*Nt+Ut*Ut+ft*ft)/(ht[7]*ht[7]));it[0]+=ht[3]*Dt,it[1]+=ht[4]*Dt,it[2]+=ht[5]*Dt}return it},x=[0,0,0],S=[0,0,0],g=.008,u=(w,k,$,E,it,ut,Y,ht,Nt,Ut,ft,Dt)=>{if(a){let ie=a;d(ie,k,$,E,x);let me=[0,0,0];for(let ye=0;ye<3;ye++)d(ie,k+(ye===0?g:0),$+(ye===1?g:0),E+(ye===2?g:0),S),me[ye]=((S[0]-x[0])*it+(S[1]-x[1])*ut+(S[2]-x[2])*Y*1)/g;k+=x[0],$+=x[1],E+=x[2],it-=me[0],ut-=me[1],Y-=me[2]}r.e.push(o),l.set(k,$,E).applyMatrix4(w),h.set(it,ut,Y).transformDirection(w),r.p.push(l.x,l.y,l.z),r.n.push(h.x,h.y,h.z),r.o.push(ht,Nt,Ut),r.t.push(ft,Dt)},R=(w,k,$)=>{let E=$?k:k-1;for(let it=0;it<w-1;it++)for(let ut=0;ut<E;ut++){let Y=c+it*k+ut,ht=c+it*k+(ut+1)%k,Nt=Y+k,Ut=ht+k;r.i.push(Y,ht,Nt,Nt,ht,Ut)}c+=w*k},A=i?5:3,T=(w,k,$)=>{let E=[];for(let[Y,ht,Nt]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let Ut=0;Ut<=A;Ut++){let ft=(Nt+Ut/A)*Math.PI/2,Dt=Math.cos(ft),ie=Math.sin(ft);E.push([Y*(w-$)+Dt*$,ht*(k-$)+ie*$,Dt,ie,1])}let it=[],ut=A+1;for(let Y=0;Y<4;Y++){for(let ft=0;ft<ut;ft++)it.push(E[Y*ut+ft]);let ht=E[Y*ut+A],Nt=E[(Y+1)%4*ut],Ut=I;for(let ft=1;ft<Ut;ft++){let Dt=ft/Ut;it.push([un(ht[0],Nt[0],Dt),un(ht[1],Nt[1],Dt),ht[2],ht[3],Math.pow(Math.abs(2*Dt-1),5)])}}return it},I=1;function D(w,k,$,E,it){I=a?5:1;let ut=[k[0]];for(let Y=1;Y<k.length;Y++){let ht=k[Y-1],Nt=k[Y],Ut=a&&Math.abs(Nt[0]-ht[0])>.1?4:1;for(let ft=1;ft<=Ut;ft++)ut.push(ft===Ut?Nt:Nt.map((Dt,ie)=>un(ht[ie]||0,Dt||0,ft/Ut)))}for(let Y=0;Y<ut.length-1;Y++){let[ht,Nt,Ut,ft,Dt=0,ie=0]=ut[Y],[me,ye,De,he,sn=0,rn=0]=ut[Y+1],fn=T(Nt,Ut,ft),b=T(ye,De,he),O=me-ht;for(let[et,rt,J,wt]of[[fn,ht,Dt,ie],[b,me,sn,rn]])et.forEach((Pt,zt)=>{let Rt=(ye-Nt)*Math.abs(fn[zt][2])+(De-Ut)*Math.abs(fn[zt][3]),Kt=Math.hypot(O,Rt)||1;o=Math.max(fn[zt][4]*.85,Math.abs(Rt)>1e-5&&Math.abs(Rt)<.06&&Math.abs(O)<.06?1:0);let re=fn[zt][2]*O/Kt,Qt=fn[zt][3]*O/Kt,Me=Math.abs(O)<1e-6?1:-Rt/Kt;u(w,Pt[0]+J,Pt[1]+wt,rt,re,Qt,Me,Pt[0]+J+E*9,Pt[1]+wt+E*5,rt,$,E)});R(2,fn.length,!0)}if(o=0,it){let[Y,ht,Nt,Ut,ft=0,Dt=0]=ut[ut.length-1],ie=T(ht,Nt,Ut);u(w,ft,Dt,Y,0,0,1,ft+E*9,Dt+E*5,Y,$,E),ie.forEach(me=>u(w,me[0]+ft,me[1]+Dt,Y,0,0,1,me[0]+ft+E*9,me[1]+Dt+E*5,Y,$,E));for(let me=0;me<ie.length;me++)r.i.push(c,c+1+me,c+1+(me+1)%ie.length);c+=ie.length+1}}let P=(w,k,$,E,it,ut,Y=.012)=>{let ht=Math.min(Y,k*.4,$*.4,E*.4);D(w,[[-E,0,0,0],[-E,k-ht,$-ht,ht],[-E+ht,k,$,ht],[E-ht,k,$,ht],[E,k-ht,$-ht,ht]],it,ut,!0)},L=(w,k,$,E=0,it=0,ut=0)=>new Ve().compose(at(w,k,$),new Wn().setFromEuler(new $n(it,E,ut,"YXZ")),at(1,1,1)),_=(w,k)=>w.clone().multiply(k);function y(w,k,$,E,it,ut){let Y=w.length>2?new Cs(w,!1,"centripetal"):null,ht=at(),Nt=at(.2,.9,.3),Ut=at(),ft=at(),Dt=0,ie=at(),me=Math.max(1,Math.round(6.283*k/.42));for(let ye=0;ye<=it;ye++){let De=ye/it;Y?(Y.getPoint(De,ft),Y.getTangent(De,ht)):(ft.lerpVectors(w[0],w[1],De),ht.subVectors(w[1],w[0]).normalize()),ye&&(Dt+=ie.distanceTo(ft)),ie.copy(ft),Nt.addScaledVector(ht,-Nt.dot(ht)).normalize(),Ut.crossVectors(ht,Nt);let he=(Math.sin(Dt*5.3+E*40)+.6*Math.sin(Dt*11.7+E*70))*($<2?Math.min(k*.35,.01):$===4?Math.min(k*.05,.004):0)*Math.min(1,ye,it-ye),sn=k*(1+($<2?.05*Math.sin(Dt*17+E*30)+.05*Math.sin(Dt*3.1+E*9):$===4?.018*Math.sin(Dt*4.7+E*20)+.012*Math.sin(Dt*13+E*5):0));ft.addScaledVector(Nt,he).addScaledVector(Ut,he*.7);for(let rn=0;rn<=ut;rn++){let fn=rn/ut*6.28319,b=Math.cos(fn),O=Math.sin(fn),et=Nt.x*b+Ut.x*O,rt=Nt.y*b+Ut.y*O,J=Nt.z*b+Ut.z*O;u(p,ft.x+et*sn,ft.y+rt*sn,ft.z+J*sn,et,rt,J,rn/ut*me*.42+E*3,Dt,0,$,E)}ft.copy(ie)}R(it+1,ut+1,!1)}let N=(w,k,$,E,it,ut=i?18:12)=>{let Y=Math.min(.006,$*.3);for(let[ht,Nt,Ut,ft]of[[0,k,$-Y,k],[$-Y,k,$,k-Y],[$,k-Y,$,0]]){let Dt=Ut-ht,ie=ft-Nt,me=Math.hypot(Dt,ie);for(let[ye,De]of[[ht,Nt],[Ut,ft]])for(let he=0;he<=ut;he++){let sn=he/ut*6.28319,rn=Math.cos(sn),fn=Math.sin(sn);u(w,rn*De,fn*De,ye,rn*Dt/me,fn*Dt/me,-ie/me,rn*De+it*4,fn*De,ye,E,it)}R(2,ut+1,!1)}},q=5.6,Z=-8.6,X=(w,k,$,E,it,ut)=>{let Y=at().crossVectors(k,$).normalize();for(let ht=0;ht<=it;ht++)for(let Nt=0;Nt<=E;Nt++){let Ut=w.clone().addScaledVector(k,Nt/E).addScaledVector($,ht/it);u(p,Ut.x,Ut.y,Ut.z,Y.x,Y.y,Y.z,Nt/E*k.length(),ht/it*$.length(),0,ut,ut*.07)}R(it+1,E+1,!1)};X(at(-q,tn,0),at(2*q,0,0),at(0,0,Z),8,8,10),X(at(-q,Ln,Z),at(2*q,0,0),at(0,0,-Z),8,8,13),X(at(-q,tn,Z),at(2*q,0,0),at(0,Ln-tn,0),8,4,3),X(at(-q,tn,0),at(0,0,Z),at(0,Ln-tn,0),8,4,3),X(at(q,tn,Z),at(0,0,-Z),at(0,Ln-tn,0),8,4,3);for(let w=0;w<6;w++)for(let k of[-1,1])P(L(k*(q-.06),(tn+Ln)/2,-.5-w*1.6),.08,(Ln-tn)/2,.09,4,n());for(let w=0;w<5;w++)P(L(0,Ln-.07,-.8-w*1.8),q,.09,.06,4,n());let lt=(w,k,$,E,it=0,ut=0)=>{let Y=L(w,k,$,ut,it);N(Y,E*1.75,.022,4,n());for(let ht=0;ht<6;ht++)N(_(Y,L(Math.cos(ht*1.047)*E*1.48,Math.sin(ht*1.047)*E*1.48,.02)),.014,.016,4,n(),6)};for(let[w,k,$,E,it]of[[-4.35,1.62,.15,-7.7,1],[-3.95,1.72,.08,-8.2,0],[4.3,1.6,.17,-7.5,1],[3.85,1.74,.07,-8.1,0]]){let ut=Math.sign(w),Y=ut*(q-.2-(it?0:.42)),ht=.3+$,Nt=n();y([at(w,k,0),at(w,k,E+ht),at(w+ut*.02,k,E+ht*.45),at(w+ut*ht*.4,k,E+.03),at(un(w,Y,.6),k,E),at(Y-ut*.1,k-.02,E),at(Y,k-.14,E),at(Y,k-.6,E),at(Y,tn,E)],$,4,Nt,i?64:34,i?22:12),lt(w,k,-.005,$,0,Math.PI),lt(Y,tn+.005,E,$,-Math.PI/2);for(let Ut=-1.1-n()*.5;Ut>E+ht+.3;Ut-=1.5+n()*.5)y([at(w,k,Ut+.03),at(w,k,Ut-.03)],$+.012,4,n(),1,i?22:12),y([at(w,k+$,Ut),at(w,Ln,Ut)],.012,4,n(),1,6);for(let Ut of[-2.3-n(),-5.2-n()*.6])y([at(w,k,Ut),at(w,k,Ut-.05)],$*1.42,4,n(),1,i?22:12),y([at(w,k,Ut-.055),at(w,k,Ut-.105)],$*1.42,4,n(),1,i?22:12);if(it){let ft=k-$-.2;y([at(w,k-$*.6,-3.9),at(w,ft,-3.9)],.028,4,n(),2,10);let Dt=[];for(let ie=0;ie<=20;ie++)Dt.push(at(w+Math.cos(ie*.31416)*.125,ft,-3.9+Math.sin(ie*.31416)*.125));y(Dt,.014,8,.95,i?40:20,8);for(let ie=0;ie<4;ie++)y([at(w,ft,-3.9),at(w+Math.cos(ie*1.5708)*.12,ft,-3.9+Math.sin(ie*1.5708)*.12)],.009,8,.95,1,6)}}let H=at(0,0,-2.1),ot=5,j=[],Tt={p:[],u:[],i:[],n:[],r:[]},It=0,Vt=[{p:"pancho",u:0,y:-1,sw:1.14,A:1.778,st:1},{p:"medusa",u:-2.27,y:.26,sw:.8,A:1.778,st:3},{p:"delirio",u:2.27,y:-1,sw:.79,A:1.4556,st:2},{p:"outer",u:2.27,y:.36,sw:.84,A:2.382,st:4},{p:"bkw",u:-.665,y:.64,sw:.575,A:1.778,st:5},{p:"cliff",u:-2.27,y:-1,sw:.82,A:1.85,st:0},{p:"viaje",u:3.9,y:-.66,sw:.61,A:1.778},{p:"iniciados",u:.665,y:.64,sw:.555,A:2.389},{p:"nafnaf",u:-.86,y:-1.655,sw:.375,A:1.778},{p:"dux",u:.86,y:-1.655,sw:.375,A:1.778},{p:"virginia",u:0,y:-1.655,sw:.375,A:1.778},{c:0,u:-3.9,y:-.66,sw:.6,A:1.778},{c:1,u:-2.27,y:-1.655,sw:.4,A:1.778},{c:2,u:2.27,y:-1.655,sw:.4,A:1.778}],qt={p:[],u:[],i:[]};Vt.forEach((w,k)=>{let $=n(),E=w.st??-1,it=E>=0,ut=!0,Y=w.sw,ht=Y/w.A,Nt=it?[.05,.085,.036,.05,.05,.036][E]:.024,Ut=it?[.17,.16,.125,.125,.125,.115][E]:.082,ft=Y+Nt,Dt=(ht*2+Nt+Ut)/2,ie=0,me=(Ut-Nt)/2,ye=!it&&n()<.4?.008+n()*.015:0,De=E===0?.07:0,he=-Dt+Ut*.5,sn=w.u/ot+(it?0:s(.006)),rn=w.y+.028+Dt+ye+De,fn=rn>.3?.07:rn<-1?-.07:0,b=ot+(it?-.1:s(.08)),O=L(H.x+Math.sin(sn)*b,rn,H.z-Math.cos(sn)*b,-sn+s(it?.02:.06),fn,s(it?.003:.01)),et=Math.min(ft*1.1,.8);if(ye)for(let yt of[-.55,.5])P(_(O,L(yt*ft,-Dt-ye*.5,-.1-n()*.06,s(.5))),.055,ye*.5+.002,.1,14,n(),.003);a={a:.0022*Math.min(ft,.8),f:1,s:n()*60,d:[]};for(let yt=0;yt<3;yt++){let Ft=n()<.5?-1:1,ge=n()<.65?1:-1;a.d.push([Ft*ft*(.85+n()*.15),ge*Dt*(.9+n()*.1),-.12-n()*.25,-Ft*(.4+n()*.6),-ge*(.4+n()*.6),-n()*.5,.006+n()*.014,.07+n()*.07])}let[rt,J,wt,Pt]=it?[[6,.88,.03,44],[17,.3,.13,34],[19,.2,.022,60],[12,.4,.016,60],[16,.5,.036,50],[19,.3,.018,60]][E]:[6,$,.026,40],zt=.016;D(O,[[-et*1.05,0,0,0],[-et*1.05,ft*.42,Dt*.46,.05],[-et*.62,ft*(it&&E!==1?.92:.6),Dt*(it&&E!==1?.92:.64),.05],[-et*.46,ft*.97,Dt*.97,Math.max(.03,wt)],[-.03,ft,Dt,wt],[0,ft-.016,Dt-.016,Math.max(.01,wt-.006)],[0,Y+.012,ht+.012,zt,ie,me]],rt,J),D(O,[[0,Y+.012,ht+.012,zt,ie,me],[-.012,Y+.003,ht+.003,zt-.004,ie,me],[-.03,Y,ht,zt-.006,ie,me]],7,$),a=null;let Rt=(yt,Ft,ge,mn,Je=8,Xn=n())=>{N(_(O,L(yt,Ft,.002)),ge,mn,Je,Xn),N(_(O,L(yt,Ft,.002+mn)),ge*.35,.003,7,Xn)},Kt=(yt,Ft,ge)=>P(_(O,L(yt,Ft,.006)),.0065,.0065,.004,9,ge,.002);if(E===0){for(let yt of[-1,1]){P(_(O,L(yt*ft*.7,he,.002)),ft*.255,Ut*.34,.006,15,.4,.004);for(let Ft=-5;Ft<=5;Ft++)P(_(O,L(yt*ft*.7+Ft*ft*.046,he,.009)),.0045,Ut*.34,.004,6,.86,.002)}Rt(ft*.36,he,.044,.04,18,.3),Rt(ft*.36,he,.024,.065,8,.1),Rt(ft*.265,he,.02,.04,18,.6),P(_(O,L(0,he+Ut*.43,.002)),ft*.95,.004,.005,18,.5,.002);for(let yt of[-1,1])for(let Ft of[-.1,-et*.8])y([at(yt*(ft-.16),-Dt,Ft).applyMatrix4(O),at(yt*(ft-.11),-Dt-De,Ft+(Ft>-.2?.02:-.02)).applyMatrix4(O)],.022,6,.88,1,10)}else if(E===1){let yt=ft*.74;N(_(O,L(yt,he,.001)),.066,.012,18,.3,i?28:16),Rt(yt,he,.044,.026,7,.1),Rt(yt,he,.014,.042,18,.4);for(let Ft=0;Ft<12;Ft++){let ge=Ft*.5236;P(_(O,L(yt+Math.cos(ge)*.055,he+Math.sin(ge)*.055,.0145,0,0,ge)),.006,.002,.0015,14,.8,.001)}Rt(ft*.54,he,.026,.038,17,.5),Rt(ft*.43,he,.026,.038,17,.6);for(let Ft=0;Ft<4;Ft++)P(_(O,L(ft*.12,he+.036-Ft*.024,.002)),ft*.17,.0055,.004,7,$,.002);P(_(O,L(0,me-ht-.022,.003)),Y*.98,.0035,.005,18,.4,.002)}else if(E===2){P(_(O,L(ft*.3,he,.002)),ft*.62,Ut*.3,.005,12,.5,.003);for(let yt=0;yt<10;yt++)P(_(O,L(ft*(-.1+yt*.062),he,.009)),.017,.014,.007,yt===3?9:8,yt===3?.2:.1,.002);Rt(ft*.66,he,.022,.026,8,.1),Rt(ft*.78,he,.022,.026,8,.1),Kt(ft*.87,he,.9)}else if(E===3){for(let yt of[-1,1]){P(_(O,L(yt*(ft+.026),0,-.02)),.028,Dt*.97,.009,12,.45,.003);for(let Ft of[-.84,-.28,.28,.84])N(_(O,L(yt*(ft+.03),Ft*Dt,-.011)),.01,.01,4,n(),6)}for(let yt=0;yt<10;yt++)P(_(O,L(ft*(-.02+yt*.062),he,.006)),.018,.013,.008,yt===2||yt===6?9:8,yt===2?.2:yt===6?.6:.1,.002);for(let yt=0;yt<4;yt++)Rt(ft*(.66+yt*.085),he,.017,.024,8,.1);P(_(O,L(0,Dt-Nt*.5,.004)),.06,.008,.007,9,.9,.002)}else if(E===4){for(let yt of[-1,1])for(let Ft of[-1,1])P(_(O,L(yt*(ft-.028),Ft*(Dt-.028),-.055)),.04,.04,.07,4,n(),.008);P(_(O,L(0,Dt+.004,.04)),Y+.03,.006,.065,16,.5,.002),Rt(ft*.3,he,.03,.035,8,.1),Rt(ft*.42,he,.021,.032,8,.1),Rt(ft*.52,he,.021,.032,8,.95);for(let yt=0;yt<4;yt++){let Ft=ft*(.64+yt*.058);N(_(O,L(Ft,he,.002)),.009,.01,4,.2),y([at(Ft,he,.012),at(Ft,he+.013,.04)].map(ge=>ge.applyMatrix4(O)),.0042,4,.2,1,6)}Kt(ft*.885,he,.1)}else if(E===5){for(let yt of[me-ht-.022,me+ht+.02])P(_(O,L(0,yt,.003)),Y+.012,.0045,.005,19,.9,.002);for(let yt=0;yt<12;yt++)P(_(O,L(ft*(.1+yt*.032),he,.002)),.0042,Ut*.26,.004,7,.2,.001);Rt(ft*.62,he,.024,.032,19,.9),Rt(ft*.76,he,.024,.032,8,.1),Kt(ft*.88,he,.9)}else{for(let yt=0;yt<3;yt++)Rt(ft*(.58+yt*.12),he,.015,.022,8,n());for(let yt=0;yt<4;yt++)P(_(O,L(ft*(.22+yt*.075),he,.004)),.011,.009,.006,yt===1?9:8,n(),.002);Kt(ft*.93,he,n())}if(E<1||E>1)for(let[yt,Ft]of[[-1,1],[1,1],[-1,-1],[1,-1]])E!==4&&n()<.85&&N(_(O,L(yt*(ft-Nt*.45),Ft*(Dt-Nt*.45),-.002,0,0,n()*3)),Math.min(.009,Nt*.3),.006,4,n(),8);for(let yt=0;yt<9;yt++)P(_(O,L(-ft*.5+yt*ft*.125,Dt*.985,-.24)),ft*.018,.006,.11,7,$,.002);let re=i?18:10,Qt=i?14:8,Me=.006,Ie=at(0,0,1).transformDirection(O),Xe=at(1,0,0).transformDirection(O),$e=at(ie,me,0).applyMatrix4(O);for(let yt=0;yt<=Qt;yt++)for(let Ft=0;Ft<=re;Ft++){let ge=Ft/re*2-1,mn=yt/Qt*2-1,Je=-.026+Me*(1-.55*ge*ge-.45*mn*mn);l.set(ie+ge*Y,me+mn*ht,Je).applyMatrix4(O),Tt.p.push(l.x,l.y,l.z),Tt.u.push(ge,mn,k,Y/ht),Tt.r.push(Pt),h.set(ge*.9*Me/Y,mn*.75*Me/ht,1).normalize().transformDirection(O),Tt.n.push(h.x,h.y,h.z)}for(let yt=0;yt<Qt;yt++)for(let Ft=0;Ft<re;Ft++){let ge=It+yt*(re+1)+Ft;Tt.i.push(ge,ge+1,ge+re+1,ge+re+1,ge+1,ge+re+2)}It+=(re+1)*(Qt+1);let Oe=w.p?t.findIndex(yt=>yt.k===w.p):-1,Zt=w.p?{pr:Oe}:{cam:w.c};if(Oe>=0){let yt=Math.min(Ut*.4,.052),Ft=yt/.15*(it?1:.94),ge=-ft+Nt+Ft*(E===0?1.62:1)+(E===0?0:.01),mn=_(O,L(E===0?-ft*.21:ge,he,E===0?.017:.011,0,0,s(.022))),Je=qt.p.length/3;for(let[Xn,ze]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.set(Xn*Ft,ze*yt,0).applyMatrix4(mn),qt.p.push(l.x,l.y,l.z),qt.u.push(Xn*.5+.5,(Oe+.5-ze*.5)/t.length);qt.i.push(Je,Je+1,Je+2,Je,Je+2,Je+3)}w.k=it?0:1,j.push({c:$e,n:Ie,x:Xe,y:at().crossVectors(Ie,Xe),hw:Y,hh:ht,id:Zt,a:sn,M:O,w:ft,h:Dt,d:et,k:w.k,B:ut})});let Jt=(w,k,$)=>at(H.x+Math.sin(w)*k,$,H.z-Math.cos(w)*k),Se=Math.PI/180,ve=(w,k,$)=>{let E=Math.max(1,Math.round((k-w)/.5));for(let it of[ot-.02,ot+.58])for(let ut=0;ut<E;ut++){let Y=ht=>Jt(un(w,k,ht/E)/ot,it,$-.012*Math.sin(ht/E*3.14)+0);y([Y(ut),Y(ut+1)],.026,4,.52+w*.01,2,i?10:6)}for(let it=1;it<E*2;it++){let ut=un(w,k,it/(E*2))/ot;y([Jt(ut,ot-.02,$),Jt(ut,ot+.58,$)],.012,4,n(),1,6)}},tt=[-4.58,-3.25,-1.315,1.315,3.25,4.58];for(let w of tt)for(let k of[ot-.02,ot+.6]){y([Jt(w/ot,k,tn),Jt(w/ot,k,k>ot?Ln:1.5)],.03,4,n(),6,i?10:6);for(let $=tn+.25;$<1.45;$+=.22)N(L(Jt(w/ot,k,0).x,$,Jt(w/ot,k,0).z,-w/ot),.009,.034,7,.2,6)}for(let w=0;w<tt.length-1;w++){let k=[...new Set(Vt.filter($=>$.u>tt[w]&&$.u<tt[w+1]).map($=>$.y))];for(let $ of k)ve(tt[w],tt[w+1],$);y([Jt(tt[w]/ot,ot+.6,tn+.3),Jt(tt[w+1]/ot,ot+.6,1.2)],.012,4,n(),3,6)}let Q=1.64,Lt=-.8,jt=ot+.4,mt=H.z-Math.sqrt(jt*jt-Lt*Lt),pe=Math.asin(Lt/jt);for(let w of[-.27,.27])P(L(Lt+w,Q+.035,(mt-.35)/2,0,0,s(.02)),.01,.05,Math.abs(mt+.35)/2,4,n(),.004);for(let w=-.45;w>mt+.1;w-=.34)y([at(Lt-.27,Q+s(.004),w+s(.02)),at(Lt+.27,Q+s(.004),w+s(.02))],.011,4,n(),1,6);{let w=[[],[]];for(let k=-56;k<=56;k+=6)[-.22,.22].forEach(($,E)=>w[E].push(Jt(k*Se,jt+$,Q+.03)));for(let k of w)for(let $=0;$<k.length-1;$++)y([k[$],k[$+1]],.016,4,.37,1,6);for(let k=-60;k<=60;k+=3.6)y([Jt(k*Se,jt-.22,Q),Jt(k*Se,jt+.22,Q)],.01,4,n(),1,6)}for(let w=-1;w>mt;w-=1.55)for(let k of[-.27,.27])y([at(Lt+k,Q+.05,w),at(Lt+k+s(.02),Ln,w)],.008,4,n(),1,6);for(let w=-52;w<=52;w+=17.3)for(let k of[-.22,.22])y([Jt(w*Se,jt+k,Q),Jt(w*Se,jt+k,Ln)],.008,4,n(),1,6);j.forEach((w,k)=>{let $=i?3:2;for(let E=0;E<$;E++){let it=E===0?.03+n()*.026:.012+n()*n()*.02,ut=E===0&&n()<.4?1:0,Y=s(.42),ht=it+n()*.085,Nt=1.571+(n()-.3)*1.9,Ut=1.1+n()*.1,ft=at(Math.cos(Nt)*Ut,Math.sin(Nt)*Ut,-.02),Dt=at(s(.35)*w.w,(n()-.3)*.4*w.h,-w.d*1.03).applyMatrix4(w.M),ie=n()<.16,me=[at(ft.x*.92,ft.y*.92,.5),ft,at(un(ft.x,Lt+Y,.45),un(ft.y,Q,.6)+.1,-.22),at(Lt+Y*.95,Q+ht,-.62)];for(let b=-1.35;b>mt+.9;b-=.8)me.push(at(Lt+Y+s(.05),Q+ht+(ie&&n()<.4?-.16-n()*.12:s(.012)),b));let ye=w.a+s(.07),De=Math.sign(ye-pe)||1,he=jt+Y*.8;me.push(at(Lt+Y*.7+De*.04,Q+ht,mt+.42));let sn=.17;for(let b=pe+De*.1;De*(ye-b)>.05;b+=De*sn)me.push(Jt(b,he+s(.03),Q+ht+s(.012)));let rn=Jt(ye,jt+.3,Q+.05+ht*.5);me.push(rn,at(un(rn.x,Dt.x,.35)+s(.05),un(Q,Dt.y,.5),un(rn.z,Dt.z,.3)-.1),at(Dt.x,Dt.y-.02,Dt.z).addScaledVector(w.n,-.16),Dt.clone().addScaledVector(w.n,-.06)),y(me,it,ut,n(),i?Math.min(130,me.length*9):me.length*4,i?10:6);let fn=new Ve().lookAt(at(),w.n,at(0,1,0)).setPosition(Dt.clone().addScaledVector(w.n,-.075));N(_(fn,L(0,0,-.085)),it*1.45+.006,.085,8,.2,10)}});for(let w=-1;w>mt+.4;w-=.95+n()*.4){let k=.2+n()*.05,$=Lt+s(.08);y([at($-k,Q+.012,w),at($-k*.9,Q+.13,w+.01),at($,Q+.175,w),at($+k*.9,Q+.13,w-.01),at($+k,Q+.012,w),at($,Q-.012,w),at($-k,Q+.012,w)],.0065,8,n()<.3?.95:.2,24,5)}let ue=at(q-.1,.28,-3.3);{let w=L(ue.x,ue.y,ue.z,-Math.PI/2);a={a:.003,f:1.2,s:8,d:[[.25,.3,.06,-.5,-.5,-.6,.02,.1]]},P(w,.3,.44,.085,12,.31,.012),a=null,P(_(w,L(0,.02,.088)),.255,.375,.01,4,.52,.008),N(_(w,L(.2,-.05,.095)),.026,.035,8,.2);for(let k=0;k<4;k++)P(_(w,L(-.15+k*.06,.31,.099)),.012,.012,.006,9,[.2,.6,.6,.1][k],.003);for(let k of[-.28,.28])for(let $ of[-.262,.262])N(_(w,L($,k,.09)),.012,.022,4,n(),6)}let U=(w,k=.019)=>{let $=[];w.forEach((it,ut)=>{if(ut===0||ut===w.length-1){$.push(it);return}let Y=w[ut-1].clone().sub(it).normalize(),ht=w[ut+1].clone().sub(it).normalize();$.push(it.clone().addScaledVector(Y,.09),it.clone().addScaledVector(Y,.035).addScaledVector(ht,.035),it.clone().addScaledVector(ht,.09))});let E=$.length;for(let it=0;it<E-1;it++)if($[it].distanceTo($[it+1])>.14){y([$[it],$[it+1]],k,4,.61,Math.max(1,Math.round($[it].distanceTo($[it+1])*3)),i?10:6);let ut=Math.floor($[it].distanceTo($[it+1])/.9);for(let Y=1;Y<=ut;Y++){let ht=at().lerpVectors($[it],$[it+1],Y/(ut+1)),Nt=at().subVectors($[it+1],$[it]).normalize().multiplyScalar(.012);y([ht.clone().sub(Nt),ht.clone().add(Nt)],k+.007,4,n(),1,8)}}for(let it=1;it<w.length-1;it++)y($.slice(1+(it-1)*3,4+(it-1)*3),k+.004,4,.44,8,i?10:6)},xe=[[-1.95,-3.1,.07],[1.95,-3.5,-.06],[.62,-5.7,1.53]],se=Ln-.045;U([at(ue.x+.02,ue.y+.44,ue.z),at(ue.x+.02,se,ue.z),at(xe[1][0],se,xe[1][1]+.2),at(xe[1][0],Ln-.16,xe[1][1]+.2)]),U([at(ue.x+.02,ue.y+.44,ue.z-.07),at(ue.x+.02,se-.01,ue.z-.07),at(xe[0][0],se-.01,ue.z-.07),at(xe[0][0],Ln-.16,ue.z-.07)]),U([at(ue.x+.02,ue.y+.44,ue.z+.07),at(ue.x+.02,se-.02,ue.z+.07),at(3.1,se-.02,ue.z+.07),at(3.1,se-.02,xe[2][1]),at(xe[2][0]+.7,se-.02,xe[2][1]),at(xe[2][0]+.7,Ln-.16,xe[2][1])]),U([at(xe[0][0]-.2,Ln-.2,-3),at(xe[0][0]-.5,se,-3),at(-q+.06,se,-3),at(-q+.06,1.25,-3),at(-q+.06,1.25,-2.76)],.016);let oe=[-.66,-.02,.62].map((w,k)=>{let $=Jt(w,ot-.55,tn+.075),E=L($.x,$.y,$.z,-w+s(.5));a={a:.002,f:2,s:k*9,d:[]},P(E,.21,.072,.1,k===1?6:12,[.2,.5,.9][k],.012),a=null;for(let it=0;it<5;it++)N(_(E,L(-.15+it*.075,.004,.098)),.023,.012,7,.2,10);return P(_(E,L(.16,.073,.05)),.018,.006,.012,9,.8,.003),{q:$,M:E,a:w}}),Gt=(w,k,$,E)=>{let it=w.map((ut,Y)=>Y<1||Y>w.length-2?ut:at(ut.x,tn+k*.98,ut.z));y(it,k,$,E,i?it.length*10:it.length*5,i?10:6)};{let w=at(ue.x+.02,ue.y-.44,ue.z);U([w,at(ue.x+.02,tn+.14,ue.z),at(ue.x-.12,tn+.14,ue.z)],.026);let k=at(ue.x-.12,tn+.14,ue.z),$=oe.slice().reverse(),E=k;$.forEach((it,ut)=>{let Y=at(.205,-.01,.02).applyMatrix4(it.M),ht=at(.36,0,.05).applyMatrix4(it.M);Gt([E,at(un(E.x,ht.x,.12),0,un(E.z,ht.z,.1)+.12),at(un(E.x,ht.x,.45)+s(.2),0,un(E.z,ht.z,.5)+.28+s(.2)),ht,Y],.026,0,.08+ut*.01),E=at(-.205,-.01,0).applyMatrix4(it.M)})}for(let w=0;w<(i?11:7);w++){let k=oe[w%3],$=-1.571+(w/(i?10:6)-.5)*1.9+s(.12),E=at(Math.cos($)*1.14,Math.sin($)*1.14,-.02),it=.017+n()*.02,ut=w%5,Y=at(-.15+ut*.075,.004,.11).applyMatrix4(k.M),ht=at(-.15+ut*.075+s(.04),0,.34+n()*.1).applyMatrix4(k.M),Nt=E.x*1.35+s(.3),Ut=s(1.3);Gt([at(E.x*.9,E.y*.9,.5),E,at(E.x*1.12,0,-.42),at(Nt,0,-1),at(un(Nt,ht.x,.3)+Ut*.6,0,un(-1,ht.z,.33)),at(un(Nt,ht.x,.62)+Ut,0,un(-1,ht.z,.62)+s(.3)),at(un(Nt,ht.x,.88)+Ut*.25,0,un(-1,ht.z,.88)),ht,Y],it,w%4===2?1:0,n())}oe.forEach((w,k)=>{for(let $=0;$<(i?5:3);$++){let E=w.a+($-2)*.115+s(.04),it=at(-.15+$*.075,.072,-.02).applyMatrix4(w.M),ut=Jt(E,ot+.3,tn+.02),Y=Jt(E+s(.06),ot+.7,tn+.45);y([it,at(it.x,it.y+.07,it.z),at(un(it.x,ut.x,.4),tn+.07,un(it.z,ut.z,.4)),at(ut.x,tn+.012,ut.z),Y,Jt(E,ot+.74,-.9)],.01,0,.3,i?34:18,6)}});{let w=Jt(.2,ot-.66,tn),k=[];for(let E=0;E<=24;E++)k.push(at(w.x+Math.cos(E*.2618)*.052,w.y+.022,w.z+Math.sin(E*.2618)*.052));for(let[E,it]of[[0,.018],[.014,.016],[-.008,.018]])y(k.map(ut=>at(ut.x,ut.y+E,ut.z)),it,14,.8,i?40:24,8);let $=at(w.x-.22,tn+.013,w.z+.06);y([$,at($.x+.13,$.y,$.z+.05)],.012,8,.1,1,10),y([at($.x+.13,$.y,$.z+.05),at($.x+.17,$.y,$.z+.066)],.0135,8,.95,1,10);for(let E=0;E<(i?46:20);E++){let it=s(7),ut=-.8-n()*5.2,Y=tn;n()<.6?N(L(it,Y,ut,n()*6,-Math.PI/2+s(.3)),.01+n()*.008,.01+n()*.02,4,n(),6):P(L(it,Y+.003,ut,n()*6),.012+n()*.03,.0015,.008+n()*.02,14,n(),.001)}}for(let[w,k,$]of[[1.1,.1,-.04],[1.26,.035,-.02]]){let E=[];for(let it=0;it<=48;it++)E.push(at(Math.cos(it/48*6.28319)*w,Math.sin(it/48*6.28319)*w,$));y(E,k,4,n(),i?72:40,12)}{let w=L(-5.5,1.25,-2.6,Math.PI/2);N(w,.15,.07,4,.4),N(_(w,L(0,0,.07)),.085,.16,11,.9);for(let k=0;k<4;k++)y([at(.12*Math.cos(k*1.571),.12*Math.sin(k*1.571),.06).applyMatrix4(w),at(.11*Math.cos(k*1.571),.11*Math.sin(k*1.571),.22).applyMatrix4(w),at(0,0,.27).applyMatrix4(w)],.007,4,.3,8,6)}let kt=[];xe.forEach(([w,k,$],E)=>{let it=L(w,Ln-.2,k,$,0,s(.03));a={a:.004,f:1.1,s:E*7,d:[[.2,0,.6,-.4,.5,0,.025,.12]]},P(it,.26,.05,.86,12,n()),a=null;for(let ut of[-.6,.6])for(let Y of[-.2,.2])y([at(Y,.04,ut).applyMatrix4(it),at(Y,.205,ut).applyMatrix4(it)],.007,4,.4,1,6);P(_(it,L(0,-.045,0)),.22,.012,.8,7,n(),.004);for(let ut of[-.1,.1]){let Y=[at(ut,-.085,-.76).applyMatrix4(it),at(ut,-.085,.76).applyMatrix4(it)];y(Y,.03,11,E*.1,2,10)}for(let ut=-6;ut<=6;ut++)y([at(-.24,-.145,ut*.125).applyMatrix4(it),at(.24,-.145,ut*.125).applyMatrix4(it)],.005,4,.3,1,5);for(let ut of[-.24,-.08,.08,.24])y([at(ut,-.145,-.8).applyMatrix4(it),at(ut,-.145,.8).applyMatrix4(it)],.005,4,.3,1,5);for(let ut of[-.45,.45])kt.push({p:at(0,-.12,ut).applyMatrix4(it),i:E,w:E===2?.42:.72})});let Bt=kt.map(w=>{let k=new Ue(w.p.x,w.p.y,w.p.z,w.w);return k.day=!0,k}),de=j.map(()=>at()),qe=[1,1,1],K={uT:{value:0},uRL:{value:kt.map(w=>new Ue(w.p.x,w.p.y,w.p.z,w.w))},uLz:{value:new W(1,1,1)},uSp:{value:j.map(w=>w.c)},uSn:{value:j.map(w=>w.n)},uSx:{value:j.map(w=>new Ue(w.x.x,w.x.y,w.x.z,w.hw))},uSh:{value:j.map(w=>w.hh)},uSc:{value:de},uMa:{value:null},uMn:{value:null},uCa:{value:null},uCn:{value:null},uHl:Pi.uHl,uLp:{value:at()},uDir:{value:at(0,0,-1)},uOr:{value:at()},uAt:{value:null},uFe:{value:null},uTa:{value:null},uFoc:{value:-1},uHov:{value:-1},uFk:{value:0},uRj:{value:new Ue(-4.9,1.25,-2.6,2.6)},uCh:{value:j.map(()=>0)},uKi:{value:j.map(w=>w.id.cam!=null?-1-w.id.cam:Math.max(0,w.id.pr))},uVl:{value:j.map(w=>w.id.pr>=0?t[w.id.pr].v??-1:-1)},uVr:{value:[[0,0,2],[896,0,2],[1792,0,2],[0,504,2],[896,504,2],[1792,504,1],[2240,504,1],[1792,756,1],[2240,756,1],[0,1008,1],[448,1008,1],[896,1008,1],[1344,1008,1]].map(([w,k,$])=>new Ue(w/2688,k/1260,448*$/2688,252*$/1260))},uVp:{value:new Ce(1.5/2688,1.5/1260)},uVi:{value:null},uHd:{value:null},uHf:{value:0},uSel:{value:-1},uSk:{value:0},uAn:{value:-1},uAk:{value:0},uDi:{value:0},uHi:{value:-1}},v=`layout(location=0) out highp vec4 gA;layout(location=1) out highp vec4 gB;
`,m=ri,F=`uniform vec4 uRL[6];uniform vec3 uLz;uniform vec3 uSp[${ri}],uSn[${ri}],uSc[${ri}];uniform vec4 uSx[${ri}];uniform float uSh[${ri}];const vec3 FL=vec3(.66,1.,.90);
 float ggx(vec3 N,vec3 V,vec3 L,float a){vec3 H=normalize(L+V);float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.04),a2=a*a,d=nh*nh*(a2-1.)+1.,k=a*.5+.06;return a2/(3.1416*d*d)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
 // reflejo de las pantallas en una superficie: rayo contra cada rectangulo, borde mas blando mientras mas rugoso y lejos
 vec3 espejo(vec3 P,vec3 r,float ro){vec3 o=vec3(0.);for(int i=0;i<${ri};i++){float dn=dot(r,uSn[i]);if(dn>-.02)continue;vec3 q=uSp[i]-P;float t=dot(q,uSn[i])/dn;if(t<.02)continue;vec3 h=r*t-q,sx=uSx[i].xyz,sy=cross(uSn[i],sx);float b=.02+ro*t*.75,hw=uSx[i].w,hh=uSh[i];
   float m=smoothstep(hw+b,hw-b,abs(dot(h,sx)))*smoothstep(hh+b,hh-b,abs(dot(h,sy)));o+=uSc[i]*m*min(1.,hw/(hw+b*.8));}return o;}
`,z=new Ze({glslVersion:Qn,uniforms:K,side:Mn,vertexShader:"attribute vec3 aO;attribute vec2 aT;attribute float aE;varying float vE;varying vec3 vP,vN,vO,vW;varying vec2 vT;void main(){vE=aE;vP=position;vN=normal;vO=aO;vT=aT;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying float vE;varying vec3 vP,vN,vO,vW;varying vec2 vT;uniform float uT,uFk;uniform sampler2D uMa,uMn,uCa,uCn;uniform vec3 uHl,uLp,uDir,uOr;uniform vec4 uRj;${Tn}${F}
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
  for(int i=0;i<${ri};i++){vec3 q=uSp[i]-vP;float d2=dot(q,q);vec3 l=q/sqrt(d2);float c=max(-dot(l,uSn[i]),0.);if(c<=0.)continue;float ar=uSx[i].w*uSh[i]*4.;amb+=uSc[i]*al*max(dot(N,l)*.85+.15,0.)*c*ar/(.25+d2)*.75;}
  {vec3 l=uRj.xyz-vP;float d2=dot(l,l);l/=sqrt(d2);float p=uRj.w/(.25+d2*.8);dir+=vec3(1.,.10,.035)*p*(al*(max(dot(N,l),0.)*6.)+(f0+.03)*ggx(N,V,l,max(a,.04))*5.);amb+=vec3(1.,.10,.035)*al*uRj.w*.30/(1.+d2*.5);}
  if(ro<.5||ty>9.5&&ty<10.5){vec3 r=reflect(-V,N);amb+=espejo(vP+N*.01,r,ro)*(ty>9.5&&ty<10.5?fr*5.5+.05*(1.-ro):fr*1.5)*mix(1.,.25,ro);}
  vec3 hl=uLp-vW;float hd=length(hl);hl/=hd;dir+=uHl*smoothstep(.55,.99,dot(-hl,uDir))/(1.+hd*hd*.25)*al*max(dot(N,hl),0.)*.28;
  vec3 qa=amb*ao+em,qb=dir*mix(ao,1.,.35);if(!(dot(qa,vec3(1.))<1e4))qa=vec3(0.);if(!(dot(qb,vec3(1.))<1e4))qb=vec3(0.);qb*=min(1.,5./max(max(qb.r,qb.g),max(qb.b,1e-3)));gA=vec4(qa,1.);gB=vec4(qb,1.);}`}),st=new gn;st.setAttribute("position",new we(r.p,3)),st.setAttribute("normal",new we(r.n,3)),st.setAttribute("aO",new we(r.o,3)),st.setAttribute("aE",new we(r.e,1)),st.setAttribute("aT",new we(r.t,2)),st.setIndex(r.i);let G=new kn,pt=new Be(st,z);pt.frustumCulled=!1,G.add(pt);let ct=new gn;ct.setAttribute("position",new we(Tt.p,3)),ct.setAttribute("normal",new we(Tt.n,3)),ct.setAttribute("aU",new we(Tt.u,4)),ct.setAttribute("aR",new we(Tt.r,1)),ct.setIndex(Tt.i);let bt=new Ze({glslVersion:Qn,uniforms:K,vertexShader:"attribute vec4 aU;attribute float aR;varying float vR;varying vec4 vU;varying vec3 vP,vN,vW;void main(){vR=aR;vU=aU;vP=position;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying float vR;varying vec4 vU;varying vec3 vP,vN,vW;uniform sampler2D uAt,uFe,uVi,uHd;uniform float uHf,uVl[${ri}];uniform float uT,uFoc,uHov;uniform float uCh[${ri}],uKi[${ri}];${Tn}${F}
 // la imagen se entrega tal cual: sin lineas, sin ruido, sin recorte. gB.a=0 le avisa a la camara que no la toque
 uniform vec4 uVr[13];uniform vec2 uVp;uniform float uSel,uHi;
 vec3 senal(vec2 u,float ki,int id){float vl=uVl[id];u=clamp(u,0.,1.);
  if(vl>=0.){vec4 r=uVr[int(vl+.5)];vec2 q=r.xy+r.zw*clamp(vec2(u.x,1.-u.y),uVp/r.zw,1.-uVp/r.zw);vec3 v=texture2D(uVi,vec2(q.x,1.-q.y)).rgb;float g=uHi==float(id)?uHf:0.;return g>0.?mix(v,texture2D(uHd,u).rgb,g):v;}
  if(ki<0.){float c=-1.-ki;vec3 v=texture2D(uFe,vec2((c+mix(.004,.996,u.x))/3.,u.y)).rgb;float l=dot(v,vec3(.35,.5,.15));return mix(vec3(l)*vec3(.88,.98,1.02),v,.18);}
  vec2 c=vec2(mod(ki,5.),floor(ki/5.));return texture2D(uAt,vec2((c.x+mix(.004,.996,u.x))/5.,1.-(c.y+1.-u.y)/4.)).rgb;}
 uniform float uSk,uAn,uAk,uDi;
 void main(){int id=int(vU.z+.5);vec2 p=vU.xy;float rr=pow(pow(abs(p.x),vR)+pow(abs(p.y),vR),1./vR);if(rr>1.)discard;
  // tv: 1 = televisor encendido en la pared, 0 = el plano limpio. Se va suave mientras la camara se acerca
  float fo=uSel==float(id)?uSk:uAn==float(id)?uAk:0.,tv=1.-fo,ki=uKi[id],s=fract(float(id)*.618);vec2 u=p*.5+.5;
  vec2 m=p*vec2(uSx[id].w,uSh[id]);float fy=max(fwidth(m.y),1e-6),fx=max(fwidth(m.x),1e-6);
  if(tv>.002){float t=uT+s*37.,ev=step(.86,h31(vec3(floor(t*.4),s*9.,1.)))*smoothstep(.10,0.,abs(fract(t*.4)-.12));u.x+=tv*((h31(vec3(floor(m.y*70.),floor(uT*40.),s))-.5)*(.0010+.018*ev)+sin(m.y*9.+t*2.)*.0006);}
  vec3 c;if(tv>.002){float ca=.0011*tv;c=vec3(senal(u+vec2(ca,0.),ki,id).r,senal(u,ki,id).g,senal(u-vec2(ca,0.),ki,id).b);
   vec3 k=c;float li=.5+.5*cos(m.y/.0152*6.2832),al=smoothstep(.50,.12,fy/.0152);k*=1.+al*(.17-.40*li);
   float q=m.x/.0114*3.,am=smoothstep(.21,.07,fx/.0114);vec3 ms=.5+.5*cos((q+vec3(0.,1.,2.))*2.0944);k*=mix(vec3(1.),.80+.42*ms,am);
   k+=(h31(vec3(floor(m*260.),floor(uT*24.)+s*50.))-.5)*.075;k*=1.+.07*smoothstep(.18,0.,abs(fract(u.y*.8-uT*.09-s)-.5));
   k=k*.93+vec3(.022,.032,.036);k*=1.-.34*pow(max(abs(p.x),abs(p.y)),6.)-.10*dot(p,p)*.5;c=mix(c,k,tv);}
  else c=senal(u,ki,id);
  c=pow(max(c,0.),vec3(2.2));float I=uHov==float(id)?1.18:1.;I*=mix(1.,.22,uDi*(1.-fo));c*=I;
  vec3 N=normalize(vN+vec3(uSx[id].xyz)*p.x*.10*tv),V=normalize(cameraPosition-vW);float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.);vec3 rf=reflect(-V,N),sp=vec3(0.);for(int i=0;i<6;i++){vec3 l=normalize(uRL[i].xyz-vP);sp+=FL*uLz[i/2]*uRL[i].w*pow(max(dot(rf,l),0.),320.);}
  c+=(sp*fr*3.2+vec3(.0016,.0022,.0025))*tv;gA=vec4(c,1.);gB=vec4(0.);}`}),At=new Be(ct,bt);At.frustumCulled=!1,G.add(At);let gt=new gn;gt.setAttribute("position",new we(qt.p,3)),gt.setAttribute("uv",new we(qt.u,2)),gt.setIndex(qt.i);let Ct=new Ze({glslVersion:Qn,uniforms:K,side:Mn,vertexShader:"varying vec2 vU;varying vec3 vP,vW;void main(){vU=uv;vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying vec2 vU;varying vec3 vP,vW;uniform sampler2D uTa,uCn;${Tn}${F}void main(){vec4 t=texture2D(uTa,vU);if(t.a<.5)discard;vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),V=cameraPosition-vW;if(dot(N,V)<0.)N=-N;vec3 al=t.rgb*t.rgb*(.8+.3*texture2D(uCn,vU*vec2(3.,9.)).b),o=al*.06;
  for(int i=0;i<6;i++){vec3 l=uRL[i].xyz-vP;float d2=dot(l,l);o+=FL*uRL[i].w*uLz[i/2]*al*(max(dot(N,normalize(l)),0.)*2.2+.35)/(.5+d2);}for(int i=0;i<${ri};i++){vec3 q=uSp[i]-vP;float d2=dot(q,q);o+=uSc[i]*al*.05/(.15+d2);}gA=vec4(o,1.);gB=vec4(0.,0.,0.,1.);}`}),ne=new Be(gt,Ct);ne.frustumCulled=!1,G.add(ne);{let w=[],k=[],$=[],E=0;xe.forEach(([Y,ht,Nt],Ut)=>{let ft=L(Y,Ln-.34,ht,Nt),Dt=i?9:5;for(let ie=0;ie<Dt;ie++){let me=(ie/(Dt-1)-.5)*2;for(let[ye,De]of[[-1,0],[1,0],[1,1],[-1,1]]){let he=1+De*.75;l.set(me*.2*he+me*De*.25,-De*2.9,ye*.8*he).applyMatrix4(ft),w.push(l.x,l.y,l.z),k.push(ye,De,Ut,ie*.37+Ut)}$.push(E,E+1,E+2,E,E+2,E+3),E+=4}});let it=new gn;it.setAttribute("position",new we(w,3)),it.setAttribute("aU",new we(k,4)),it.setIndex($);let ut=new Be(it,new Ze({glslVersion:Qn,uniforms:K,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Mn,blending:Yi,blendSrc:yi,blendDst:yi,vertexShader:"attribute vec4 aU;varying vec4 vU;varying vec3 vP,vW;void main(){vU=aU;vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:v+`varying vec4 vU;varying vec3 vP,vW;uniform float uT;uniform vec3 uLz;${Tn}void main(){vec3 V=cameraPosition-vW;float D=length(V);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));float f=abs(dot(n,V/D));float e=smoothstep(1.,.55,abs(vU.x))*exp(-vU.y*3.6)*smoothstep(1.,.6,vU.y)*smoothstep(0.,.05,vU.y);float g=.45+.9*fbm(vec3(vP.x*1.3,vP.y*.9-uT*.04,vP.z*1.3+uT*.05)+vU.w);gA=vec4(0.);gB=vec4(vec3(.42,1.,.84)*e*g*smoothstep(.03,.55,f)*smoothstep(.3,1.6,D)*uLz[int(vU.z+.5)]*${i?".030":".050"},0.);}`}));ut.frustumCulled=!1,ut.renderOrder=6,G.add(ut)}let Wt=(w,k)=>{let $=document.createElement("canvas");return $.width=w,$.height=k,[$,$.getContext("2d")]},Et=w=>{let k=new Xr(w);return k.colorSpace=In,k.generateMipmaps=!0,k.minFilter=Nn,k.anisotropy=i?8:2,k},$t=i?640:320,B=$t*.5625,[vt,dt]=Wt($t*5,B*4),[Xt,_t]=Wt(1024,t.length*96);K.uAt.value=Et(vt),K.uTa.value=Et(Xt),K.uTa.value.flipY=!1;function xt(w){let k=$t/640;dt.fillStyle="#000",dt.fillRect(0,0,vt.width,vt.height),t.forEach((it,ut)=>{if(it.v!=null)return;let Y=ut%5*$t,ht=Math.floor(ut/5)*B,Nt=ye=>Array.isArray(ye)?ye[w?1:0]:ye;dt.save(),dt.beginPath(),dt.rect(Y,ht,$t,B),dt.clip(),dt.translate(Y,ht),dt.scale(k,k);let Ut=dt.createRadialGradient(320,170,20,320,180,420);Ut.addColorStop(0,"#101314"),Ut.addColorStop(1,"#040505"),dt.fillStyle=Ut,dt.fillRect(0,0,640,360),dt.textAlign="center",dt.textBaseline="alphabetic",dt.fillStyle="#ece7db";let ft=it.t.split(" "),Dt=96,ie;do{Dt-=4,dt.font=`${Dt}px Mano,"Segoe Print",cursive`,ie=[""];for(let ye of ft){let De=(ie[ie.length-1]+" "+ye).trim();dt.measureText(De).width>540&&ie[ie.length-1]?ie.push(ye):ie[ie.length-1]=De}}while(ie.length>2&&Dt>40);let me=178-(ie.length-1)*Dt*.4;ie.forEach((ye,De)=>dt.fillText(ye,320,me+De*Dt*.8)),dt.fillStyle="#9fa6a5",dt.font="500 23px Archivo,Arial,sans-serif",dt.fillText(Nt(it.r),320,262,580),dt.font="400 20px Archivo,Arial,sans-serif",dt.fillText(Nt(it.s),320,292,580),dt.restore()}),K.uAt.value.needsUpdate=!0,_t.clearRect(0,0,1024,Xt.height);let $=5,E=()=>($=$*16807%2147483647)/2147483647;t.forEach((it,ut)=>{let Y=ut*96;_t.fillStyle=["#e8dfc6","#dfe0da","#e6d6a4"][ut%3],_t.beginPath(),_t.moveTo(8+E()*8,Y+7);for(let Nt=0;Nt<=8;Nt++)_t.lineTo(1002+E()*16,Y+7+Nt*10);_t.lineTo(1006,Y+89);for(let Nt=8;Nt>=0;Nt--)_t.lineTo(4+E()*16,Y+7+Nt*10);_t.fill(),_t.fillStyle="#15161a",_t.textAlign="center",_t.textBaseline="middle";let ht=92;do _t.font=`${ht}px Mano,"Segoe Print",cursive`,ht-=3;while(_t.measureText(it.t).width>940&&ht>30);_t.fillText(it.t,512,Y+50)}),K.uTa.value.needsUpdate=!0}let Mt=Array.from({length:15},()=>[.25,.28,.3]);function _e(w,k,$,E){K.uT.value=w,K.uFoc.value=$,K.uHov.value=E;let it=Math.sin(w*1.7)+Math.sin(w*2.9+1)+Math.sin(w*.83);qe[0]=1,qe[1]=it>2.1?.35+.65*Math.abs(Math.sin(w*43)):1,qe[2]=.95,K.uLz.value.set(...qe),j.forEach((ut,Y)=>{let ht=Y*.618%1,Nt=K.uVl.value[Y],Ut=Nt>=0?Mt[Nt]:null;if(Ut){let Dt=(.94+.06*Math.sin(w*(3+ht*5)+ht*30))*($>=0?$===Y?1.15:.45:1)*(E===Y?1.3:1);de[Y].set(Ut[0],Ut[1],Ut[2]).multiplyScalar(Dt);return}let ft=(ut.id.cam!=null?.42:.24)*(.93+.07*Math.sin(w*(3+ht*5)+ht*30))*($>=0?$===Y?1:.45:1)*(E===Y?1.3:1);de[Y].set(.74,.93,1).multiplyScalar(ft)}),Bt.forEach((ut,Y)=>{ut.w=kt[Y].w*qe[kt[Y].i]*k*.8})}return{group:G,U:K,L:Bt,mons:j,medida:Mt,update:_e,rotular:xt,tris:r.i.length/3,mats:[K.uAt,K.uTa]}}var Qh=`const S=1/1.34,EX=-3.494,EY=-28.437,EZ=-9.80;let P,n;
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
`;async function ol(i,t,e){let n=await fetch(i);if(!n.ok)throw Error(i+" "+n.status);let s=n.body.getReader(),r=[],a=0;for(;;){let{done:H,value:ot}=await s.read();if(H)break;r.push(ot),a+=ot.length,t&&t(a)}let o=await new Blob(r).arrayBuffer(),c=new Worker(URL.createObjectURL(new Blob([Qh],{type:"text/javascript"}))),l=await new Promise((H,ot)=>{c.onmessage=j=>j.data.err?ot(Error(j.data.err)):H(j.data),c.onerror=ot,c.postMessage({b:o},[o])}),{A:h,B:f,W:p,H:d,n:x,z:S}=l,g=new Ei(h,p,d,Rn,Kn),u=new Ei(f,p,d,yr,fi);u.internalFormat="RGBA32UI";for(let H of[g,u])H.minFilter=H.magFilter=Cn,H.needsUpdate=!0;if(e){let H=e.getContext(),ot=40;for(let[j,Tt,It,Vt]of[[g,h,H.RGBA,H.FLOAT],[u,f,H.RGBA_INTEGER,H.UNSIGNED_INT]]){j.source.dataReady=!1,e.initTexture(j);let qt=e.properties.get(j).__webglTexture;for(let Jt=0;Jt<d;Jt+=ot){let Se=Math.min(ot,d-Jt);e.state.activeTexture(H.TEXTURE0),e.state.bindTexture(H.TEXTURE_2D,qt),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,!1),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),H.pixelStorei(H.UNPACK_ALIGNMENT,4),H.texSubImage2D(H.TEXTURE_2D,0,0,Jt,p,Se,It,Vt,Tt,Jt*p*4),e.state.unbindTexture(),await new Promise(ve=>requestAnimationFrame(ve))}}}let R=new cs;R.setAttribute("position",new we([-2,-2,0,2,-2,0,2,2,0,-2,2,0],3)),R.setIndex([0,1,2,0,2,3]);let A=new Wi(new Uint32Array(x),1);A.gpuType=vr,A.setUsage(uc),R.setAttribute("aI",A),R.instanceCount=0;let T={tA:{value:g},tB:{value:u},uView:{value:new Ce},uF:{value:1},uIn:{value:0},uG:{value:null},uD:{value:null}},I=new Ze({uniforms:T,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:yi,blendDst:rs,vertexShader:`precision highp usampler2D;uniform sampler2D tA;uniform usampler2D tB;uniform vec2 uView;uniform float uF,uIn;uniform vec4 uG[3];uniform vec3 uD[3];attribute uint aI;varying vec2 vP;varying vec4 vC;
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
   vC=vec4(k.rgb*mix(.0,1.,smoothstep(-21.,-13.,a.y)),k.a*al*smoothstep(.12,.5,d));}`,fragmentShader:"varying vec2 vP;varying vec4 vC;void main(){float r=dot(vP,vP);if(r>4.)discard;float a=vC.a*exp(-r);if(a<.002)discard;gl_FragColor=vec4(vC.rgb*a,a);}"}),D=new Be(R,I);D.frustumCulled=!1,D.renderOrder=3;let P=!1,L=new W,_=new W,y,N=new Promise(H=>y=H);c.onmessage=H=>{H.data.o&&(A.array.set(H.data.o),A.needsUpdate=!0,R.instanceCount=x,P=!1,y())};let q=new Ve;function Z(H){q.copy(H.matrixWorldInverse).multiply(D.matrixWorld);let ot=q.elements;_.set(-ot[2],-ot[6],-ot[10]).normalize(),!(P||_.dot(L)>.99992)&&(L.copy(_),P=!0,c.postMessage({f:[_.x,_.y,_.z]}))}let X=(H,ot)=>{let j=Math.round((H-S.x0)/S.G),Tt=Math.round((ot-S.y0)/S.G);return j<0||Tt<0||j>=S.gx||Tt>=S.gy?-99:S.d[Tt*S.gx+j]};function lt(H,ot){let j=(2.5-H.z)/ot.z;for(let Tt=0;Tt<200;Tt++,j+=.09/-ot.z){let It=H.x+ot.x*j,Vt=H.y+ot.y*j,qt=H.z+ot.z*j;if(qt<-13)return null;let Jt=X(It,Vt);if(Jt>-50&&qt<=Jt+.05)return new W(It,Vt,Jt)}return null}return{mesh:D,U:T,sort:Z,busy:()=>P,first:N,pick:lt,n:x,dispose(){c.terminate(),R.dispose(),I.dispose(),g.dispose(),u.dispose()}}}var tf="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";var hn=i=>document.getElementById(i),hs=document.documentElement,yn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ce=(i,t,e)=>(e=yn((e-i)/(t-i)),e*e*(3-2*e)),ai=(i,t,e)=>i+(t-i)*e,Ji=matchMedia("(prefers-reduced-motion:reduce)").matches,Hn=window.__TEST,ll=/des\b/.test(location.hash)||/[?&]des\b/.test(location.search),Li=ee+6.6,cl=1.46,ef=[2.66,-1.9],la=.185,ca=.235,Ag=.965,Bc=1.7;function Cg(i,t){let e=Math.log(t/Bc),n=1.3;if(i<=la)return .26-t*Math.exp(-e*Math.pow(Math.max(i,0)/la,n));let s=Bc*e*n/la,r=.26-Bc,a=ca-la,o=(Xh-r-s*a/2)/(a/2+Ag-ca),c=Math.min(1,(i-la)/a),l=r+s*a*c+(o-s)*a*(c*c*c-c*c*c*c/2);if(i<=1)return i<ca?l:l+o*(i-ca);let h=l+o*(1-ca),f=Li-zs.z-h,p=.24,d=o*p/f;return h+f*(1-Math.pow(1-Math.min(1,(i-1)/p),d))}async function Rg(){let i=hn("lienzo"),t=matchMedia("(pointer:coarse)").matches||Math.min(screen.width,screen.height)<700,e=!t,n=matchMedia("(pointer:coarse)").matches||!!Hn&&t,s=new el({canvas:i,antialias:e&&(devicePixelRatio||1)<1.4,powerPreference:"high-performance",preserveDrawingBuffer:!!Hn}),r="";try{let M=s.getContext(),C=M.getExtension("WEBGL_debug_renderer_info");r=String(M.getParameter(C?C.UNMASKED_RENDERER_WEBGL:M.RENDERER))}catch{}if(/swiftshader|llvmpipe|software|basic render/i.test(r)&&!Hn&&!ll)throw s.dispose(),Error("sin aceleracion: "+r);let a=/intel|iris|uhd graphics|radeon\(tm\) graphics|vega \d|mali|powervr/i.test(r)&&!/arc/i.test(r);s.setClearColor(328707,1),s.outputColorSpace=Vi,s.toneMapping=Mi;let o=new wi,c=new An(26,1,.02,160),l=new kn;o.add(l);let h=Hh(e);h.root.remove(h.b),l.add(h.root),h.U.uL.value.set(-.3,.3,.9).normalize();let f=null,p=0,d=$h(e),x=new wi,S=Gh(e,Pi);x.add(d.group);let g=globalThis.PROY||[],u=Kh(e,g);{for(let C of["uMa","uMn","uCa","uCn","uLp"])u.U[C]=d.TX[C];u.U.uDir=d.U.uDir,u.group.traverse(C=>{if(C.material)for(let V of["uMa","uMn","uCa","uCn","uLp","uDir"])C.material.uniforms[V]=u.U[V]});let M=Ii(ee);u.group.position.copy(M[0]),u.group.position.z-=Li-ee,u.group.updateMatrixWorld(!0);for(let C of u.L)C.x+=u.group.position.x,C.y+=u.group.position.y,C.z+=u.group.position.z;x.add(u.group),d.dk.visible=!1}let R=hn("viaje"),A=hn("marco"),T=[...hn("pie").children],I=hn("ficha"),D=hn("salto"),P=hn("hueco"),L=hn("hoja"),_=hn("barra"),y=hn("notas"),N=hn("saltar"),q=hn("carga"),Z=1,X=1,lt=Math.min(devicePixelRatio||1,e?2:1.75),H=lt,ot=0,j=!1,Tt=Hn?1e9:e?a?1e6:33e5:a?7e5:125e4,It=()=>Math.min(lt,Math.sqrt(Tt/Math.max(1,Z*X))),Vt={depthBuffer:!0,generateMipmaps:!0,minFilter:Nn},qt=new _n(4,4,{...Vt,samples:e?4:0}),Jt=new _n(4,4,Vt),Se=new _n(4,4,Vt),ve=new wi,tt=new Gi,Q={tE:{value:qt.texture},tS:{value:Jt.texture},uM:{value:new Ve},uK:{value:0},uAll:{value:0},uPx:{value:1},uAsp:{value:1},uZ:{value:0},uB:{value:0},uPu:{value:.165},uW:{value:0},uWp:{value:0},uC:{value:new Ce},uH:{value:1},uLs:{value:0},uT:{value:0},uQ:{value:1}};{let M=new Be(new ui(2,2),new Ze({uniforms:Q,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tE,tS;uniform mat4 uM;uniform float uK,uAll,uPx,uAsp,uZ,uT,uB,uPu,uH,uW,uWp,uLs,uQ;uniform vec2 uC;float L=0.;${Tn}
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
  c/=N;float g=h2(gl_FragCoord.xy*.83+fract(uT*7.3)*113.)+h2(gl_FragCoord.xy*1.31+fract(uT*5.1)*71.)-1.;c+=g*.030*k*(.35+c.g)*(1.-smoothstep(.6,1.,uAll)*(1.-uZ));gl_FragColor=vec4(c,1.);}`}));M.frustumCulled=!1,ve.add(M)}let Lt=M=>{M<=ot||(ot=M,qt.samples&&(qt.samples=0,qt.dispose()),S.nivel(M),Q.uQ.value=M>1?.5:1)},jt=()=>{Z=A.clientWidth,X=A.clientHeight;let M=n&&Z<X;M!==j&&(j=M,hs.classList.toggle("vert",M),E.f>=0&&he()),H=Math.min(H,It()),s.setPixelRatio(H),s.setSize(Z,X,!1);for(let C of[qt,Jt])C.setSize(Math.max(4,Math.round(Z*H)),Math.max(4,Math.round(X*H)));Se.setSize(Math.max(4,Math.round(Z*H/2)),Math.max(4,Math.round(X*H/2))),S.size(Z*H,X*H)},mt={x:0,y:0,gx:0,gy:0,fx:0,fy:0,seen:!1};addEventListener("pointermove",M=>{z>1.05&&(M.pointerType!=="mouse"||Y.on)||(mt.x=M.clientX/innerWidth*2-1,mt.y=1-M.clientY/innerHeight*2,mt.seen=!0)},{passive:!0});let pe=[0,1,2].map(()=>({g:new Ue(0,0,0,2.4),d:new W,v:new W,to:new W,on:!1})),ue={value:pe.map(M=>M.g)},U={value:pe.map(M=>M.d)},xe=new hr,se=new Ve,oe=new li,Gt=new W,kt=new W,Bt=null,de=null,qe=0,K=0,v=0,m=0,F=0,z=0,st=M=>{let C=i.getBoundingClientRect();return kt.set((M.clientX-C.left)/C.width*2-1,1-(M.clientY-C.top)/C.height*2,.5).unproject(c),xe.origin.copy(c.position),xe.direction.copy(kt).sub(c.position).normalize(),se.copy(l.matrixWorld).invert(),xe.applyMatrix4(se),xe},G=M=>{if(!f||z>.03)return null;let C=st(M);return f.pick(C.origin,C.direction)};i.addEventListener("pointerdown",M=>{if(z>.03||!f||M.button>0)return;let C=G(M);if(C){let V=pe[F++%3];V.g.set(C.x,C.y,C.z,2.3),V.d.set(0,0,0),V.v.set(0,0,0),V.to.set(0,0,0),V.on=!0,Bt=V,oe.setFromNormalAndCoplanarPoint(new W(0,0,1),C);try{navigator.vibrate&&navigator.vibrate(8)}catch{}}else if(M.pointerType==="mouse")de=[M.clientX,M.clientY];else return;pt=C&&Math.abs(C.y)<1.3&&(Math.abs(C.x)<1.9||Math.abs(C.x-5.365)<1.9)?[M.clientX,M.clientY]:null,i.setPointerCapture(M.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",M=>{if(Bt){if(st(M).intersectPlane(oe,Gt)){Bt.to.set(Gt.x-Bt.g.x,Gt.y-Bt.g.y,0);let V=Bt.to.length();Bt.to.multiplyScalar(11*Math.tanh(V/11)/(V||1)),Bt.to.z=.3*Bt.to.length()}}else if(de)m+=(M.clientX-de[0])*.012,v+=(M.clientY-de[1])*.008,de=[M.clientX,M.clientY];else if(M.pointerType==="mouse"){let C=G(M);i.style.cursor=C?Math.abs(C.y)<1.1&&(Math.abs(C.x)<1.7||Math.abs(C.x-5.365)<1.7)?"pointer":"grab":"default"}});let pt=null,ct=M=>{pt&&M&&M.type==="pointerup"&&Math.hypot(M.clientX-pt[0],M.clientY-pt[1])<(M.pointerType==="mouse"?6:12)&&hn("entrar").click(),pt=null,Bt&&(Bt.on=!1,of(Bt.d.length())),Bt=null,de=null,i.style.cursor=""};i.addEventListener("pointerup",ct),i.addEventListener("pointercancel",ct);function bt(M){let C=Math.max(1,Math.ceil(M/.006)),V=M/C;for(let nt=0;nt<C;nt++){for(let St of pe)St.on?(kt.copy(St.to).sub(St.d),St.v.addScaledVector(kt,900*V).multiplyScalar(Math.exp(-42*V))):St.v.addScaledVector(St.d,-310*V).multiplyScalar(Math.exp(-6.2*V)),St.d.addScaledVector(St.v,V),!St.on&&St.d.lengthSq()<1e-5&&St.v.lengthSq()<.001&&(St.d.set(0,0,0),St.v.set(0,0,0));v*=Math.exp(-5*V),m*=Math.exp(-5*V),qe+=v*V*6,K+=m*V*6,de||(qe*=Math.exp(-1.6*V),K*=Math.exp(-1.6*V)),qe=yn(qe,-.22,.22),K=yn(K,-.5,.5)}}let At=hn("trazos"),gt=At.getContext("2d"),Ct=hn("entrar"),ne=hn("jala"),Wt=Array.from({length:9001},(M,C)=>{let V=Math.sin(C*127.1+3.7)*43758.5453;return V-Math.floor(V)}),Et=new W,$t=new W;function B(M,C,V){Et.set(M,C,V),$t.set(0,0,0);for(let nt of pe){if(nt.d.lengthSq()<1e-7)continue;let Ot=M-nt.g.x,Yt=C-nt.g.y,te=(V-nt.g.z)*.55;$t.addScaledVector(nt.d,Math.exp(-(Ot*Ot+Yt*Yt+te*te)/(2*nt.g.w*nt.g.w)))}return Et.add($t).applyMatrix4(l.matrixWorld).project(c),[(Et.x*.5+.5)*Z,(.5-Et.y*.5)*X]}let vt=Array.from({length:90},(M,C)=>{let V=C/89,nt=-2.5-V*11.2,St=1+.06*Math.sin(V*9)-.05*V;return[.12+1.95*St*Math.cos(nt)+.16*Math.sin(V*5),-.02-1.42*St*Math.sin(nt)*-1+.12*Math.cos(V*7),1.35]});function dt(M,C,V,nt,St){C=Math.ceil(C*2.4);for(let Ot=0;Ot<C;Ot++){let Yt=Ot/(C-1),[te,fe]=M(Yt),be=Wt[(Ot*3+St)%9001],He=Wt[(Ot*7+St+9)%9001],ae=Wt[(Ot+St*5)%9001];gt.globalAlpha=nt*(.4+.45*be),gt.beginPath(),gt.arc(te+(He-.5)*V*.34,fe+(ae-.5)*V*.34,V*(.34+.2*be),0,6.3),gt.fill()}}let Xt=(M,C,V)=>nt=>{let St=1-nt;return[St*St*M[0]+2*St*nt*C[0]+nt*nt*V[0],St*St*M[1]+2*St*nt*C[1]+nt*nt*V[1]]};function _t(M,C,V,nt,St,Ot,Yt){let te=C[0]-M[0],fe=C[1]-M[1],be=Math.hypot(te,fe)||1,He=[(M[0]+C[0])/2-fe*V,(M[1]+C[1])/2+te*V],ae=Xt(M,He,C);if(dt(je=>ae(je*Math.min(1,nt/.75)),Math.ceil(be*.75*Math.min(1,nt/.75)),St,Ot,Yt),nt>.75){let je=Math.atan2(C[1]-He[1],C[0]-He[0]),en=Math.max(16,St*7),Yn=(nt-.75)/.25;for(let Zn of[.62,-.55]){let Ne=C[0]-Math.cos(je+Zn)*en*Yn,on=C[1]-Math.sin(je+Zn)*en*Yn*1.05;dt(Xt(C,[(C[0]+Ne)/2+Zn*3,(C[1]+on)/2],[Ne,on]),Math.ceil(en),St,Ot,Yt+50)}}}function xt(M,C){let V=Math.min(devicePixelRatio||1,2);if((At.width!==Math.round(Z*V)||At.height!==Math.round(X*V))&&(At.width=Math.round(Z*V),At.height=Math.round(X*V)),gt.setTransform(V,0,0,V,0,0),gt.clearRect(0,0,Z,X),M<.01||!f)return;let nt=Z/X<1.06,St=B(0,0,1.2),Ot=B(5.365,0,1.2),Yt=Math.hypot(Ot[0]-St[0],Ot[1]-St[1])/5.365,te=X/27.4,fe=nt?yn(Math.min(Z*.125,X*.075),38,84):yn(Math.min(X*.098,Z*.068),34,104);y.style.setProperty("--f",fe+"px");let be=Ji||Hn?9:C-p,He=yn((be-.9)/.9),ae=yn((be-1.7)/.5),je=yn((be-2.5)/.5),en=Math.max(2.6,fe*.052);gt.fillStyle="#f3efe6";let Yn=B(2.7,8.4,-6),Zn=B(9.35,-4.75,-5.2),Ne=[Ct.offsetWidth,Ct.offsetHeight],on=[ne.offsetWidth,ne.offsetHeight],dn=Math.max(Z*.04,18),Te,ke,an,vn;if(nt)Te=[dn,Math.max(56,Yn[1]-Ne[1]*.55)],an=[Te[0]+Ne[0]*.75,Te[1]+Ne[1]+fe*.06],ke=[Z-on[0]-dn,B(9,-10.2,-6)[1]],vn=[ke[0]+on[0]*.62,ke[1]-fe*.12];else{let bi=Z/2;Te=[Math.max(dn,bi-14.6*te-Ne[0]*.35),X*.265],an=[Te[0]+Ne[0]+fe*.34,Te[1]+fe*.44],ke=[Math.min(Z-on[0]-dn,bi+12.2*te),X*.585],vn=[ke[0]-fe*.16,ke[1]+fe*.42]}if(Ct.style.transform=`translate(${Te[0]}px,${Te[1]}px)`,ne.style.transform=`translate(${ke[0]}px,${ke[1]}px)`,Ct.style.opacity=yn((be-.5)/.35),ne.style.opacity=yn((be-2.2)/.35),He>0){let bi=vt.length-1;dt(Ge=>{let ps=Ge*He*bi,ms=Math.min(bi-1,Math.floor(ps)),Ir=ps-ms,ln=B(...vt[ms]),Ti=B(...vt[ms+1]);return[ln[0]+(Ti[0]-ln[0])*Ir,ln[1]+(Ti[1]-ln[1])*Ir]},Math.ceil(17*Yt*He*1.5),en,M,11)}let wn=B(nt?-.9:-2.35,nt?1.75:.75,1.2);ae>0&&_t(an,wn,nt?-.16:-.13,ae,en,M,300),je>0&&_t(vn,Zn,nt?.2:.16,je,en,M,700),gt.globalAlpha=1}let Mt={s:null,e:0,v:0,en:0,ph:0,b:0,o:null};function _e(M,C){Mt.s===null&&(Mt.s=M);let V=M-Mt.s;if(Mt.s=M,Ji){Bs.set(Mt.ph+=C*.5,.02,0,0);return}if(Mt.o!=null)Mt.ph=Mt.o[0],Mt.e=Mt.o[1],Mt.en=Math.abs(Mt.e);else{let nt=Math.max(-45,Math.min(45,V/Math.max(C,.004))),St=M>0?nt/(Math.abs(nt)+6):0;for(let Yt=0,te=C/4;Yt<4;Yt++)Mt.v+=((St-Mt.e)*30-Mt.v*4.2)*te,Mt.e+=Mt.v*te;let Ot=Math.abs(St);Mt.en+=(Ot-Mt.en)*(1-Math.exp(-C*(Ot>Mt.en?7:1.1))),Mt.ph=(Mt.ph+C*(.85+.9*Mt.en)+Math.max(-1.5,Math.min(1.5,V))*.3)%6.28318}Mt.b=Math.sin(Mt.ph),Bs.set(Mt.ph,.0255+.108*Mt.en,Mt.e,Mt.en)}let w={d:null,v:0,p:0,o:null,w:0};function k(M,C){w.d===null&&(w.d=M);let V=Math.log(Math.max(w.d,.3)/Math.max(M,.3))/Math.max(C,.004);w.d=M;let nt=(1-ce(13,29,M))*ce(1.2,3.6,M);if(w.o!=null)w.v=w.o[0],w.p=w.o[1];else{let St=Math.max(-1.6,Math.min(1.6,V));w.v+=(St-w.v)*(1-Math.exp(-C*(Math.abs(St)>Math.abs(w.v)?6:2.2))),w.p=(w.p+C*(.35+2.3*w.v))%400}w.w=Ji?0:nt*(.14+.86*Math.min(1,Math.abs(w.v)/1.05)),Q.uW.value=w.w,Q.uWp.value=w.p}let $=Ii(ee),E={f:-1,u:0,k:0,h:-1,yaw:0,pit:0,n:0,tr:1,an:-1,dx:0,ju:0},it=new W,ut=new Wn,Y={y:0,p:0,vy:0,vp:0,on:null},ht=new Wn,Nt=new Wn,Ut=new Ve,ft=new W,Dt=new $n(0,0,0,"YXZ"),ie=!1;function me(M,C,V,nt){let St=Z/X,Ot=u.group.position,Yt=ce(Li-1.2,Li-zs.z,M),te=Hn?1:1-Math.exp(-nt*3.2),fe=n?0:.4*ce(1.17,1.27,C)-.8*ce(1.27,1.41,C),be=n?0:.34,He=St<1?.8:.62,ae=St<1?.17:.2,je=(Ne,on)=>{let dn=Math.abs(Ne);return dn<=on?Ne:Math.sign(Ne)*(on+.11*Math.tanh((dn-on)/.28))};if(!Y.on){Y.y+=Y.vy*nt,Y.p+=Y.vp*nt,Y.vy*=Math.exp(-nt*3),Y.vp*=Math.exp(-nt*5);let Ne=1-Math.exp(-nt*8),on=Y.y-yn(Y.y,-He,He),dn=Y.p-yn(Y.p,-ae,ae);on&&(Y.y-=on*Ne,Y.vy*=1-Ne),dn&&(Y.p-=dn*Ne,Y.vp*=1-Ne)}E.yaw+=((-mt.fx*be+fe)*Yt-E.yaw)*te,E.pit+=(((n?0:mt.fy*.2)+(St<1?-.035:.02))*Yt-E.pit)*te;let en=je(Y.y,He)*Yt,Yn=je(Y.p,ae)*Yt;c.position.y+=zs.y*Yt+.012*Math.sin(V*.9)*Yt,c.position.x+=((n?0:mt.fx*.14)+.01*Math.sin(V*.6))*Yt-en*.34,Dt.set(E.pit+Yn,E.yaw+en,Mt.e*.01),ht.setFromEuler(Dt),c.quaternion.slerp(ht,Yt),E.f>=0&&(E.u=E.f);let Zn=E.f>=0?1:0;if(E.k+=(Zn-E.k)*(Hn?1:1-Math.exp(-nt*3.4)),Math.abs(Zn-E.k)<.001&&(E.k=Zn),E.k>0){let Ne=u.mons[E.u],on=Math.tan(c.fov*Math.PI/360),dn=1-P.offsetHeight/X,Te=Math.max(Ne.h/((1-dn)*.965*on),Ne.w/.975/(on*St)),ke=Te*on*dn+(Ne.h*2-Ne.hh*2-(Ne.w-Ne.hw)*2)*.5,an=ce(0,1,E.k);if(ft.copy(Ne.c).add(Ot).addScaledVector(Ne.n,Te),ft.addScaledVector(Ne.y,-ke),Ut.lookAt(ft,kt.copy(Ne.c).add(Ot).addScaledVector(Ne.y,-ke),Ne.y),Nt.setFromRotationMatrix(Ut),E.tr<1){E.tr=Hn?1:Math.min(1,E.tr+nt/.8);let wn=ce(0,1,E.tr);ft.lerpVectors(it,ft,wn).addScaledVector(Ne.n,Math.sin(wn*3.1416)*Te*.16),Nt.slerpQuaternions(ut,Nt,wn)}c.position.lerp(ft,an),c.quaternion.slerp(Nt,an);let vn=I.scrollTop;E.ju+=(E.dx-E.ju)*(1-Math.exp(-nt*(E.dx?30:9))),Math.abs(E.ju)<.3&&!E.dx&&(E.ju=0),(vn>0||E.ju)&&E.k>.5&&c.setViewOffset(Z,X,-E.ju*an,vn*an,Z,X)}}let ye=(M,C,V=0)=>{if(z<1.08)return-1;let nt=A.getBoundingClientRect(),St=c.position,Ot=new W((M-nt.left)/Z*2-1,1-(C-nt.top)/X*2,.5).unproject(c).sub(St).normalize(),Yt=-1,te=1e9;return u.mons.forEach((fe,be)=>{let He=kt.copy(fe.c).add(u.group.position).sub(St),ae=Ot.dot(fe.n);if(ae>-.05)return;let je=He.dot(fe.n)/ae;if(je<0||je>te)return;let en=Ot.clone().multiplyScalar(je).sub(He);Math.abs(en.dot(fe.x))<fe.hw*1.06+V&&Math.abs(en.dot(fe.y))<fe.hh*1.06+V&&(Yt=be,te=je)}),Yt<0&&!V&&n?ye(M,C,.16):Yt},De=()=>hs.lang==="es",he=()=>{let M=u.mons[E.f];if(!M)return;let C=De()?1:0,V=ke=>Array.isArray(ke)?ke[C]:ke,nt=(ke,an,vn)=>{let wn=document.createElement(ke);return an&&(wn.className=an),vn!=null&&(wn.textContent=vn),wn};L.textContent="";let St=(ke,an,vn)=>{let wn=nt("button",an,ke);return wn.type="button",wn.onclick=vn,wn},Ot=()=>St(C?"volver a las pantallas":"back to the screens","vol",Ie),Yt=nt("div","tira");if(L.append(Yt),M.id.cam!=null){Yt.append(nt("span","",C?"En vivo, la c\xE1mara que te vio entrar":"Live, the camera that watched you come in"),Ot()),L.classList.add("corta");return}L.classList.remove("corta");let te=g[M.id.pr],fe=(globalThis.FICHAS||{})[te.k]||{},be=nt("div","cuerpo"),He=()=>I.scrollTo({top:P.offsetHeight+(j?L.firstChild.offsetHeight-52:0),behavior:Ji?"auto":"smooth"});j?(Yt.remove(),L.append(fn(M,te,V,C,nt,St,He))):Yt.append(nt("span","",V(te.r)),St(C?"ver el proyecto":"see the project","baja",He),Ot()),L.append(be),j||be.append(nt("h2","",te.t));let ae=nt("dl"),je=(ke,an)=>{an&&ae.append(nt("dt","",ke),nt("dd","",an))};je(C?"Rol":"Role",V(te.r)),je(C?"Producci\xF3n":"Production",V(te.s)),je(C?"Direcci\xF3n":"Directed by",te.d),je(C?"Herramientas":"Tools",fe.h),je(C?"Premios":"Awards",fe.a&&V(fe.a));let en=nt("div","texto");for(let ke of fe[C?"es":"en"]||[C?"Todav\xEDa no hay planos para mostrar.":"No shots to show yet."])en.append(nt("p","",ke));let Yn=nt("div","dos");Yn.append(en,ae),be.append(Yn);for(let[ke,an,vn,wn]of fe.tomas||[]){let bi=nt("figure"),Ge=document.createElement("video");Object.assign(Ge,{muted:!0,playsInline:!0,preload:"none"}),Ge.setAttribute("muted",""),Ge.setAttribute("playsinline",""),Ge._t=[ke,ke+an],Ge.dataset.src="clips/"+te.k+".mp4",Ge.style.aspectRatio=String(M.hw/M.hh),Ge.style.opacity=0,Ge.onseeked=()=>{Math.abs(Ge.currentTime-Ge._t[0])<1&&(Ge.style.opacity=1)},Ge.ontimeupdate=()=>{(Ge.currentTime>=Ge._t[1]-.06||Ge.currentTime<Ge._t[0]-.3)&&(Ge.currentTime=Ge._t[0]+.02)},Ge.onended=()=>{Ge.currentTime=Ge._t[0]+.02,Ge.play().catch(()=>{})},Ge.onclick=()=>Ge.paused?Ge.play().catch(()=>{}):Ge.pause(),bi.append(Ge,nt("figcaption","",C?wn:vn)),be.append(bi),b.observe(Ge)}for(let ke of fe.fotos||[]){let an=nt("figure"),vn=new Image;vn.loading="lazy",vn.alt="",vn.src="img/"+ke+".jpg",an.append(vn,nt("figcaption","",C?"Detr\xE1s de c\xE1maras":"Behind the scenes")),be.append(an)}let Zn=rn(1),Ne=nt("div","sigue"),on=nt("div","otros");Ne.append(St((C?"sigue: ":"next: ")+g[u.mons[Zn].id.pr].t,"sig",()=>et(Zn)));let dn="https://jeansebastianrubio.com/#"+te.h,Te=St(C?"copiar enlace":"copy link","",async()=>{try{n&&navigator.share?await navigator.share({title:te.t+", Jean Sebastian Rubio",url:dn}):(await navigator.clipboard.writeText(dn),Te.textContent=C?"copiado":"copied",setTimeout(()=>Te.textContent=C?"copiar enlace":"copy link",1800))}catch(ke){ke.name!=="AbortError"&&(Te.textContent=dn)}});on.append(Ot(),Te),Ne.append(on),be.append(Ne)},sn=u.mons.map((M,C)=>C).filter(M=>u.mons[M].id.pr>=0),rn=M=>sn[(sn.indexOf(E.f)+M+sn.length)%sn.length];function fn(M,C,V,nt,St,Ot,Yt){let te=St("div","mando"),fe=St("div","fila2"),be=St("div","puntos");be.setAttribute("aria-hidden","true");for(let He of sn)be.append(St("i",He===E.f?"on":""));return fe.append(Ot(nt?"volver a las pantallas":"back to the screens","vol",Ie),Ot(nt?"siguiente":"next","",()=>et(rn(1)))),te.append(be,St("h2","",C.t),St("p","",V(C.r)),Ot(nt?"ver el proyecto":"see the project","ver",Yt),fe),te}let b=new IntersectionObserver(M=>{for(let C of M){let V=C.target;C.isIntersecting?(V.src||(V.src=V.dataset.src+"#t="+V._t[0],V.onloadedmetadata=()=>{V.currentTime=V._t[0]+.02}),V.play().catch(()=>{})):V.pause()}},{root:I,rootMargin:"120px 0px",threshold:.15}),O=-1;function et(M,C){if(M===E.f)return;let V=E.f;if(M>=0&&V>=0&&E.k>.3?(it.copy(c.position),ut.copy(c.quaternion),E.tr=0,E.an=V):(E.tr=1,E.an=-1),E.f=M,E.dx=0,M>=0){let nt=u.mons[M].c;Y.y=yn(Math.atan2(-(nt.x-zs.x),-(nt.z-zs.z)),-.8,.8)*(j?1:.55),Y.p=0,Y.vy=Y.vp=0}for(let nt of L.querySelectorAll("video"))b.unobserve(nt),nt.pause();M>=0&&V>=0&&di>.02?(Vs=0,O=M):(O=-1,qc(M)),M>=0?(he(),I.scrollTop=0,Qe=null,I.focus({preventScroll:!0})):I.scrollTo({top:0,behavior:Ji?"auto":"smooth"}),E.h=-1,i.style.cursor="",C||re(M)}let rt=location.pathname+location.search,J=M=>u.mons.findIndex(C=>C.id.pr>=0&&g[C.id.pr].h===M),wt=()=>history.state&&history.state.p||0,Pt=()=>R.getBoundingClientRect().top+scrollY+(R.offsetHeight-innerHeight)*1.2/cl,zt=M=>{scrollTo({top:M,behavior:"instant"}),Rt=1},Rt=0,Kt=-1;function re(M){if(Hn||M<0)return;let C=u.mons[M],V=C.id.pr>=0?"#"+g[C.id.pr].h:rt;try{if(wt())history.replaceState({p:1,w:history.state.w},"",V);else if(history.state&&history.state.m)history.pushState({p:1,w:1},"",V);else{let nt=Kt<0&&!Qt;history.replaceState(Kt>=0?{y:Kt,cv:1}:{y:j?0:scrollY},""),Kt=-1,history.pushState({p:1,w:nt},"",V)}Qt=0}catch{}}let Qt=0,Me=0;function Ie(){if(!(E.f<0)){if(wt()&&history.state.w&&!Hn){history.back();return}if(et(-1,!0),!Hn)try{history.replaceState(n?{m:1}:{y:scrollY},"",rt)}catch{}}}let Xe=M=>{Me=M,hs.classList.toggle("cuarto",!!M)};function $e(){Xe(1);let M=history.state;if(!(M&&(M.m||M.p||M.l)))try{history.replaceState({y:0},""),history.pushState({m:1},"",rt)}catch{}}function Oe(M,C){if(!(M<0)){if(Zt.open&&Zt.close(),Qe=null,Kt=scrollY>Pt()+X?scrollY:-1,Math.abs(scrollY-Pt())>X*.35&&(zt(Pt()),E.k=0,Qt=1),n&&Xe(1),z=1.2,M===E.f){C||re(M);return}et(M,C)}}addEventListener("popstate",M=>{let C=location.hash.slice(1),V=J(C),nt=M.state;if(Zt.open&&!(nt&&nt.l)&&Zt.close(),nt&&nt.l){Zt.open||Zt.showModal();return}if(V>=0){try{nt||history.replaceState({p:1},"")}catch{}Oe(V,!0)}else nt&&nt.m?(et(-1,!0),Math.abs(scrollY-Pt())>X*.35&&zt(Pt()),Xe(1)):nt&&nt.cv||Me&&!C?(Xe(0),et(-1,!0),zt(nt&&nt.y||0)):E.f>=0&&et(-1,!0)});try{history.scrollRestoration="manual"}catch{}document.addEventListener("click",M=>{let C=M.target.closest&&M.target.closest('a[href^="#"]');if(!C)return;let V=C.getAttribute("href").slice(1),nt=J(V);nt>=0?(M.preventDefault(),Oe(nt)):(Qe=null,Xe(0),E.f>=0&&et(-1,!0),E.k=0,Rt=1)});let Zt=hn("lista");function yt(){let M=De()?1:0,C=nt=>Array.isArray(nt)?nt[M]:nt,V=hn("rejilla");V.textContent="";for(let nt of sn){let St=u.mons[nt],Ot=g[St.id.pr],Yt=document.createElement("button"),te=document.createElement("b"),fe=document.createElement("span"),be=document.createElement("i");if(Yt.type="button",be.style.aspectRatio=String(St.hw/St.hh),Ot.v!=null){let ae=u.U.uVr.value[Ot.v];be.style.cssText+=`;background:#000 url(clips/pared.jpg) ${ae.x/(1-ae.z)*100}% ${ae.y/(1-ae.w)*100}%/${100/ae.z}% ${100/ae.w}%`}else be.className="sin",be.textContent=Ot.t;let He=document.createElement("u");He.append(be),te.textContent=Ot.t,fe.textContent=C(Ot.r),Yt.append(He,te,fe),Yt.onclick=()=>{if(Zt.close(),history.state&&history.state.l)try{history.replaceState({p:1},"",rt)}catch{}Oe(nt)},V.append(Yt)}if(!Zt.open){try{Hn||history.pushState({l:1},"")}catch{}Zt.showModal(),Zt.scrollTop=0}}let Ft=()=>{Zt.close();try{history.state&&history.state.l&&history.back()}catch{}};hn("cerrar").onclick=Ft,Zt.addEventListener("cancel",M=>{M.preventDefault(),Ft()}),Zt.addEventListener("click",M=>{M.target.closest("a")&&Zt.close()}),hn("todos").onclick=yt;let ge=null,mn=0;I.addEventListener("pointerdown",M=>{ge=j&&M.pointerType!=="mouse"&&I.scrollTop<X*.4?[M.clientX,M.clientY]:null}),I.addEventListener("pointermove",M=>{ge&&(E.dx=(M.clientX-ge[0])*.55)});let Je=null;I.addEventListener("touchstart",M=>{Je=j&&I.scrollTop<=0&&M.touches.length===1?[M.touches[0].clientX,M.touches[0].clientY]:null},{passive:!0}),I.addEventListener("touchend",M=>{if(!Je)return;let C=M.changedTouches[0],V=C.clientX-Je[0],nt=C.clientY-Je[1];Je=null,nt>70&&nt>Math.abs(V)*1.4&&I.scrollTop<=0&&(mn=performance.now(),Ie())},{passive:!0});let Xn=M=>{if(!ge)return;let C=M.clientX-ge[0],V=M.clientY-ge[1];ge=null,E.dx=0,M.type==="pointerup"&&Math.abs(C)>36&&Math.abs(C)>Math.abs(V)&&(mn=performance.now(),et(rn(C<0?1:-1)))};I.addEventListener("pointerup",Xn),I.addEventListener("pointercancel",Xn);let ze=null;i.addEventListener("pointerdown",M=>{if(!(z<1.05||M.button>0||!M.isPrimary)&&(ze=[M.clientX,M.clientY],!(E.f>=0))){Y.on=[M.clientX,M.clientY,M.timeStamp],Y.vy=Y.vp=0,E.h=-1;try{i.setPointerCapture(M.pointerId)}catch{}}});let Gn=M=>{if(Y.on){if(M.timeStamp-Y.on[2]>90&&(Y.vy=Y.vp=0),Y.on=null,M.pointerType==="mouse"){let C=M.clientX/innerWidth*2-1;Y.y+=(C-mt.fx)*.34,E.yaw-=(C-mt.fx)*.34,mt.x=mt.gx=mt.fx=C}i.style.cursor=""}};i.addEventListener("pointerup",M=>{if(Gn(M),!ze||Math.hypot(M.clientX-ze[0],M.clientY-ze[1])>(M.pointerType==="mouse"?6:12)){ze=null;return}if(ze=null,E.f>=0){Ie();return}let C=ye(M.clientX,M.clientY);C>=0&&et(C)}),i.addEventListener("pointercancel",M=>{ze=null,Gn(M)}),i.addEventListener("pointermove",M=>{if(!(z<1.05)){if(Y.on){let C=2*Math.tan(c.fov*Math.PI/360)/X,V=(M.clientX-Y.on[0])*C,nt=(M.clientY-Y.on[1])*C,St=Math.max(.004,(M.timeStamp-Y.on[2])/1e3);Y.y+=V,Y.p+=nt,Y.vy=ai(Y.vy,yn(V/St,-4,4),.45),Y.vp=ai(Y.vp,yn(nt/St,-2,2),.45),Y.on=[M.clientX,M.clientY,M.timeStamp],i.style.cursor="grabbing",Y.l=(Y.l||0)+Math.abs(V),Y.l>.12&&(Fn=1);return}M.pointerType!=="mouse"||E.f>=0||(E.h=ye(M.clientX,M.clientY),i.style.cursor=E.h>=0?"pointer":"grab")}});let Fn=0;I.addEventListener("scroll",()=>{let M=I.scrollTop>P.offsetHeight*.6;L.classList.toggle("abajo",M),A.classList.toggle("leyendo",M)},{passive:!0}),P.onclick=M=>{if(performance.now()-mn<400)return;let C=ye(M.clientX,M.clientY);j?C===E.f?L.querySelector(".ver").click():Ie():C!==E.f&&Ie()},addEventListener("keydown",M=>{if(!(z<1.08||M.target.matches("input"))&&!Zt.open){if(M.key==="Escape")E.f>=0&&Ie();else if(M.key==="ArrowRight"||M.key==="ArrowLeft"){let C=u.mons.map((nt,St)=>St),V=C.indexOf(E.f);et(C[(V+(M.key==="ArrowRight"?1:-1)+C.length+(V<0&&M.key==="ArrowLeft"?1:0))%C.length]),M.preventDefault()}}}),addEventListener("idioma",()=>{u.rotular(De()),E.f>=0&&he()});let Pe=document.createElement("video"),Ae=document.createElement("video");for(let M of[Pe,Ae])M.muted=M.loop=M.playsInline=!0,M.setAttribute("muted",""),M.setAttribute("playsinline",""),M.preload="auto";let ks=M=>{let C=new qr(M);return C.colorSpace=In,C.minFilter=C.magFilter=pn,C.generateMipmaps=!1,C},ti=null,ul=null,di=0,Vs=0,ua=Uint8Array.from(atob(tf.trim()),M=>M.charCodeAt(0)),zc=ua.length/39,kc=ua.length?Array.from({length:256},(M,C)=>(C/255)**2.2*1.5+.02):0,Vc=M=>{let C=M*6%zc,V=Math.floor(C),nt=C-V,St=(V+1)%zc;for(let Ot=0;Ot<13;Ot++)for(let Yt=0;Yt<3;Yt++)u.medida[Ot][Yt]=ai(kc[ua[V*39+Ot*3+Yt]],kc[ua[St*39+Ot*3+Yt]],nt)};Vc(0);let Hc=new Promise(M=>new qi().load("clips/pared.jpg",C=>{C.colorSpace=In,C.generateMipmaps=!0,C.minFilter=Nn,ti||(u.U.uVi.value=C),M()},void 0,M));Pe.addEventListener("playing",()=>{ti||(ti=ks(Pe),u.U.uVi.value=ti)});function nf(M,C,V){if(M>ee-24&&z<cl-.01&&!Hn?(Pe.src||(Pe.src=e&&!a&&ot<2?"clips/pared.mp4":"clips/pared-m.mp4"),Wc(),Pe.paused&&!Pe._p&&!pi&&(Pe._p=1,Pe.play().catch(()=>{}).finally(()=>setTimeout(()=>Pe._p=0,1500))),ti&&Vc(Pe.currentTime)):Pe.paused||Pe.pause(),(Vs&&Ae._ok&&(di>.01||Ae.readyState>1)?1:0)?(Ae._t||(Ae._t=performance.now()),di=Math.max(di,ce(0,.45,(performance.now()-Ae._t)/1e3))):(Ae._t=0,di*=Math.exp(-V*5)),!Vs&&di<.01&&!Ae.paused&&(di=0,Ae.pause()),O>=0&&di<.03){let Ot=O;O=-1,qc(Ot)}u.U.uHf.value=di,u.U.uSel.value=E.u,u.U.uSk.value=ce(.22,.96,E.k)*ce(.15,.95,E.tr),u.U.uAn.value=E.tr<1?E.an:-1,u.U.uAk.value=1-ce(0,.8,E.tr),u.U.uDi.value=ce(.22,.96,E.k)}let sf={medusa:[[0,3.5],[4,12.12],[8,20.12]],outer:[[0,0],[4,4],[7.1,-.02],[11.1,3.98]],pancho:[[0,.88],[4.5,13],[8.5,18.54]],bkw:[[0,0],[5,0],[10,0]],delirio:[[0,0],[1.8,1.79],[3,-.04],[4.8,1.75],[6,-.08],[7.8,1.71],[9,-.12],[10.8,1.66]],viaje:[[0,0],[4.5,7.84],[9,12.84]],nafnaf:[[0,1],[3,15.5],[8,5]],dux:[[0,1]],iniciados:[[0,4]],virginia:[[0,0],[6.8,11.54],[9.9,7.88]]},Gc=(M,C)=>{let V=sf[M];if(!V)return 0;let nt=V[0];for(let St of V)C>=St[0]&&(nt=St);return Math.min(Math.max(0,nt[1]+C-nt[0]),Math.max(0,(Ae.duration||99)-.1))},pi=null,hl=(M,C)=>{pi={k:M,w:C,ok:0},Ae.pause(),Ae.currentTime=Gc(M,C)},Wc=()=>{if(!pi||!pi.ok||!Vs)return;let M=(Pe.currentTime-pi.w+18)%12-6;Pe.paused||Math.abs(M)<.06||M>=0&&M<.12?(Ae._ok=1,Ae.play().catch(()=>{}),Pe.play().catch(()=>{}),pi=null):M>0?(Pe.pause(),hl(pi.k,Pe.currentTime)):M<-1&&hl(pi.k,(Pe.currentTime+.3)%12)};Ae.onseeked=()=>{pi&&(pi.ok=1,Wc())};function qc(M){let C=M>=0?u.mons[M]:null,V=C&&C.id.pr>=0&&g[C.id.pr].v!=null?g[C.id.pr].k:null;Vs=V?1:0,pi=null,V&&(u.U.uHi.value=M,di=0,u.U.uHf.value=0,Ae._ok=0,Ae.src="clips/"+V+".mp4",ul||(ul=ks(Ae),u.U.uHd.value=ul),location.hash==="#des"&&(globalThis.__des=()=>[+Ae.currentTime.toFixed(2),+Gc(V,Pe.currentTime).toFixed(2),Ae._ok,+di.toFixed(2)]),Ae.onloadeddata=()=>{Ae.onloadeddata=null,hl(V,(Pe.currentTime+.3)%12)},Ae.load())}let fs=e?512:256,Hs=e?288:144,Er=new _n(fs*3,Hs,{depthBuffer:!1}),ha=new An(26,fs/Hs,.1,160);u.U.uFe.value=Er.texture;let fl=0,Xc=0,Yc=null,Zc=-9;function Jc(M,C){let V=Yc||f,nt=l.rotation.x,St=l.rotation.y,Ot=l.position.clone(),Yt=l.visible,te=h.a.visible,fe=f.mesh.visible;l.rotation.set(-.03*mt.fy,[.1*mt.fx+.05*Math.sin(C*.4),.03*Math.sin(C*.5),.52+.06*Math.sin(C*.3)][M],0),kt.set(2.68,-6,-8.8),Gt.copy(kt).applyEuler(l.rotation),l.position.copy(kt).sub(Gt),l.updateMatrixWorld(!0),ha.position.set(...[[2.68,-2.6,50],[.35,-.25,12.5],[4.2,-3.2,36]][M]),ha.updateMatrixWorld(),V.sort(ha);let be=Hn||!V.busy()||Xc++>20;return be&&(Xc=0,l.visible=!0,h.a.visible=!1,f.mesh.visible=!1,V.mesh.visible=!0,V.U.uF.value=Hs/2/Math.tan(13*Math.PI/180),V.U.uView.value.set(fs,Hs),Er.viewport.set(M*fs,0,fs,Hs),Er.scissor.set(M*fs,0,fs,Hs),Er.scissorTest=!0,s.setRenderTarget(Er),s.render(o,ha),s.setRenderTarget(null),V.mesh.visible=!1),l.rotation.set(nt,St,0),l.position.copy(Ot),l.updateMatrixWorld(!0),l.visible=Yt,h.a.visible=te,f.mesh.visible=fe,be}function rf(M){if(Hn){for(let V=0;V<3;V++)Jc(V,M);return}let C=u.mons[E.f];E.k>.9&&!(C&&C.id.cam!=null)||M-Zc<(E.n<4?.05:ot>1||a?.6:.11)||Jc(fl,M)&&(Zc=M,E.n++,fl=(fl+1)%3)}let fa=1;function jc(M,C,V){let nt=Z/X,St=nt<1.06,Ot=1-Math.exp(-V*6),Yt=1-Math.exp(-V*2.2),te=mt.seen?mt.x:Math.sin(C*.31)*.45,fe=mt.seen?mt.y:.18*Math.sin(C*.23+1);mt.gx+=(te-mt.gx)*Ot,mt.gy+=(fe-mt.gy)*Ot,mt.fx+=(te-mt.fx)*Yt,mt.fy+=(fe-mt.fy)*Yt;let be=ce(.03,.22,M),He=1-be,ae=0,je=f?ce(0,1.4,C-p):0;bt(V);let en=0,Yn=0;for(let ln of pe)en+=ln.d.y,Yn+=ln.d.x;let Zn=(mt.fx*.1+K+Yn*.012)*He,Ne=(-mt.fy*.045+qe-en*.01)*He;l.rotation.set(Ne,Zn,0),kt.set(2.68,-6,-8.8),Gt.copy(kt).applyEuler(l.rotation),l.position.copy(kt).sub(Gt);let on=Math.tan(13*Math.PI/180),dn=Math.max((St?37:27.5)/2/on,(St?21.5:24)/2/on/nt);ae=Cg(M,dn);let Te=.26-ae;_e(ae,V),k(Te,V);let ke=ce(3,9,ae)*(1-ce(ee-14,ee-6,ae));if(ae<0){let ln=Te/dn,Ti=Math.pow(ln,1.5)*ce(2,9,Te),On=ce(dn*.12,dn*.9,Te);c.position.set(ef[0]*Ti,ef[1]*Ti+(St?-4.6:0)*Ti,1.1-ae),c.up.set(0,1,0),c.rotation.set(0,0,0),c.setViewOffset(Z,X,0,(St?0:X*-.015)*On,Z,X)}else{let ln=Ii(ae),Ti=Ii(Math.min(ae+2.6,ee+4));ae>ee+3.5&&ln[0].copy($[0]).addScaledVector($[1],ae-ee);let On=ce(4,8,ae)*(1-ce(ee-9,ee-3,ae));c.position.copy(ln[0]).addScaledVector(ln[2],mt.fx*.16*On+.05*Math.sin(C*.6)*On).addScaledVector(ln[3],mt.fy*.12*On+.04*Math.sin(C*.83)*On);let qs=Ti[0].clone().addScaledVector(ln[2],mt.fx*.32*On).addScaledVector(ln[3],mt.fy*.22*On);ae>ee&&qs.copy(ln[0]).addScaledVector(ln[1],3),c.up.copy(ln[3]).applyAxisAngle(ln[1],Math.sin(ae*.16)*.32*ce(4,10,ae)*(1-ce(ee-14,ee-4,ae))+Mt.e*.027*ke),c.lookAt(qs),c.clearViewOffset(),ae>ee+2?me(ae,M,C,V):(E.f=-1,E.k=0)}c.aspect=nt,c.fov=ai(26,St?ai(78,ai(51,66,ce(0,1,E.k)),ce(Li-1,Li+2.2,ae)):ai(66,60,ce(Li-1,Li+2.2,ae)),ce(-1.2,6,-Te))+(Mt.e*4+Mt.b*(.18+.66*Mt.en))*ke,c.updateProjectionMatrix(),c.updateMatrixWorld(),l.updateMatrixWorld();let an=1-ce(1.9,9,Te);Q.uK.value=an,Q.uAll.value=1-ce(1.2,2.2,Te),h.U.uT.value=C,h.U.uPupil.value=ai(.165,.46,1-ce(.45,4.5,Te)),h.a.position.y=-.035*ce(1.2,3.5,Te),d.U.uDim.value=1-ce(.5,8.5,Te),h.U.uNear.value=1-ce(.35,2.2,Te),h.U.uFade.value=0,h.U.uLight.value=1,l.visible=Te>-.12&&!!f,d.group.visible=Te<8.6&&ae<Li+.4,u.group.visible=ae>ee-26;let vn=ce(ee+3.2,Li+1.5,ae);(Mt.o==null||!ie)&&jh(ce(ee-11,ee+3,ae)),u.group.visible&&(nf(ae,C,V),u.update(C,vn,E.f,E.h));let wn=ae>ee+3.2?u.L:d.L;f&&(f.U.uF.value=X*H/2/Math.tan(c.fov*Math.PI/360),f.U.uView.value.set(Z*H,X*H),f.mesh.visible=Te>1.15,f.mesh.visible&&f.sort(c));let bi=new W(mt.fx*.8,mt.fy*.7,.5).unproject(c).sub(c.position).normalize();d.U.uDir.value.copy(bi),d.U.uHead.value=ce(-1.6,1.6,-Te)*ai(1,.5,ce(.88,.95,M))*(1+2.3*ce(.74,.83,M)),d.update(Math.max(ae,0),C,Ji||Te>-2),f&&ae>ee-6&&rf(C);let Ge=(d.group.visible||u.group.visible)&&d.U.uDim.value>.002,ps=S.U;if(ps.uT.value=C,ps.uZ.value=d.U.uZ.value,ps.uDim.value=d.U.uDim.value,ps.uMb.value=Ji?0:Math.min(.022,Math.abs(Mt.e)*.022)*ke+.002,d.lp.copy(c.position).addScaledVector(kt.set(1,0,0).applyQuaternion(c.quaternion),.42).addScaledVector(kt.set(0,1,0).applyQuaternion(c.quaternion),.5),f&&Te<31&&Te>-5){let ln=f.mesh.visible;f.mesh.visible=!1,h.a.visible=!0;let Ti=Math.tan(c.fov*Math.PI/360);kt.set(0,0,1.1).applyMatrix4(l.matrixWorld).project(c);let On=null;if(Te>1.3){let vl=h.U.uPupil.value*1.35/Ti/Te+.06,iu=vl/nt;On=[(kt.x-iu)*.5+.5,(kt.y-vl)*.5+.5,(kt.x+iu)*.5+.5,(kt.y+vl)*.5+.5].map(df=>yn(df)),(On[2]-On[0])*(On[3]-On[1])>.85&&(On=null)}Ge&&(S.render(s,x,c,qt,wn,ae,On),s.autoClear=!1,s.clearDepth()),s.setRenderTarget(qt),s.render(o,c),s.autoClear=!0,h.a.visible=!1,f.mesh.visible=ln;let qs=Te<8.5,nu=qs?Se:Jt;Q.tS.value=nu.texture,Q.uLs.value=qs?1:0,ln&&(qs&&(f.U.uF.value*=.5,f.U.uView.value.multiplyScalar(.5)),s.setRenderTarget(nu),s.render(o,c)),s.setRenderTarget(null),se.copy(l.matrixWorld).invert().multiply(c.matrixWorld).multiply(c.projectionMatrixInverse),Q.uM.value.copy(se),Q.uPx.value=1/Math.tan(c.fov*Math.PI/360)/Math.max(Te,.2),Q.uAsp.value=nt,Q.uZ.value=(1-ce(.4,2.6,Te))*(1-ce(.1,2.6,-Te))*.38,Q.uB.value=(1-ce(4.5,19,Te))*ce(.15,.75,Te),Q.uPu.value=h.U.uPupil.value,Q.uH.value=X*H,Q.uT.value=C,kt.set(0,0,1.1).applyMatrix4(l.matrixWorld).project(c),Q.uC.value.set(kt.x,kt.y),s.render(ve,tt)}else Ge?S.render(s,x,c,null,wn,ae):(h.a.visible=an>0,s.render(o,c));i.style.opacity=f?je:0;let ms=1-ce(.012,.07,M);y.style.opacity=ms,y.style.visibility=ms<.02?"hidden":"visible",xt(ms,C);let Ir=ce(.06,.1,M);N.style.opacity=Ir,N.style.visibility=Ir>.02?"visible":"hidden",D.hidden=!(Qe&&Qe.fijo)||M>1.12||M<.05,T[0].style.opacity=ce(.43,.47,M)*(1-ce(.56,.6,M)),T[1].style.opacity=ce(.64,.68,M)*(1-ce(.78,.82,M)),(Fn||E.f>=0)&&(fa=Math.max(0,fa-V*1.6)),T[2].style.opacity=ce(1.13,1.19,M)*(1-ce(1.36,1.41,M))*(1-E.k)*(n?fa:1),I.style.opacity=ce(.55,1,E.k),_.style.opacity=j?1:1-ce(.3,.8,E.k),_.style.visibility=!j&&E.k>.8?"hidden":"visible",I.style.visibility=E.k>.5?"visible":"hidden",I.style.pointerEvents=E.f>=0?"auto":"none",af(M)}let Le=null,Si,Ar,Cr,da,mi=hn("son"),$c=hn("vol");function af(M){if(!Le)return;let C=ce(.2,.45,M),V=1-ce(1.41,1.46,M),nt=Le.currentTime;Ar.frequency.setTargetAtTime(ai(90,420,C)+520*w.w+ce(.8,.95,M)*(1-ce(1,1.12,M))*700+C*Mt.en*220*(.7-.2*Mt.b),nt,.12),Cr.gain.setTargetAtTime(.03*C*V,nt,.2),da.gain.setTargetAtTime((.012*C+.05*ce(.82,.95,M)*(1-.8*ce(1,1.12,M))+.014*C*Mt.en*(.6-.25*Mt.b)+.055*w.w)*V,nt,.12),Si.gain.setTargetAtTime(mi.getAttribute("aria-pressed")==="true"?$c.value/100*.8*(.35+.65*V):0,nt,.15)}mi.onclick=()=>{let M=mi.getAttribute("aria-pressed")!=="true";if(mi.setAttribute("aria-pressed",M),$c.hidden=!M,mi.dataset.on=M?1:0,Kc(),M&&!Le)try{Le=new(window.AudioContext||window.webkitAudioContext),Si=Le.createGain(),Si.gain.value=0,Si.connect(Le.destination);let C=Le.createBuffer(1,Le.sampleRate*4,Le.sampleRate),V=C.getChannelData(0),nt=0;for(let te=0;te<V.length;te++)nt=.98*nt+.02*(Math.random()*2-1),V[te]=nt*6;let St=te=>{let fe=Le.createBufferSource();return fe.buffer=C,fe.loop=!0,fe.playbackRate.value=te,fe.start(),fe};Ar=Le.createBiquadFilter(),Ar.type="lowpass",Ar.frequency.value=90;let Ot=Le.createGain();Ot.gain.value=.3,St(.6).connect(Ar).connect(Ot).connect(Si);let Yt=Le.createBiquadFilter();Yt.type="highpass",Yt.frequency.value=2600,da=Le.createGain(),da.gain.value=0,St(3).connect(Yt).connect(da).connect(Si),Cr=Le.createGain(),Cr.gain.value=0,[60,120,180.5].forEach((te,fe)=>{let be=Le.createOscillator(),He=Le.createGain();be.frequency.value=te,He.gain.value=[1,.5,.2][fe],be.connect(He).connect(Cr),be.start()}),Cr.connect(Si)}catch{Le=null}else Le&&Le.resume()},d.ev.on=(M,C)=>{if(!Le||mi.getAttribute("aria-pressed")!=="true")return;let V=Le.currentTime+.01,nt=.55/(1+M*.45),St=Le.createOscillator(),Ot=Le.createGain(),Yt=Le.createBufferSource(),te=Le.createBiquadFilter(),fe=Le.createGain(),be=Le.createGain(),He=Le.createBuffer(1,Le.sampleRate*.6|0,Le.sampleRate),ae=He.getChannelData(0);for(let je=0,en=0;je<ae.length;je++)Math.random()<.02&&(en=Math.random()*2-1),en*=.93,ae[je]=en+(Math.random()*2-1)*.25;Yt.buffer=He,te.type="bandpass",te.frequency.value=3200,te.Q.value=.6,St.type="sawtooth",St.frequency.value=118,be.gain.value=.16,Ot.gain.setValueAtTime(0,V);for(let[je,en,Yn]of C)Ot.gain.setTargetAtTime(nt*Yn,V+je,.004),Ot.gain.setTargetAtTime(nt*.05,V+je+en,.03);Ot.gain.setTargetAtTime(0,V+.5,.05),Yt.connect(te).connect(fe).connect(Ot),St.connect(be).connect(Ot),Ot.connect(Si),Yt.start(V),St.start(V),Yt.stop(V+.6),St.stop(V+.6)};function of(M){if(!Le||mi.getAttribute("aria-pressed")!=="true"||M<.6)return;let C=Le.currentTime,V=Le.createOscillator(),nt=Le.createGain(),St=Le.createOscillator(),Ot=Le.createGain();V.type="triangle",V.frequency.setValueAtTime(210,C),V.frequency.exponentialRampToValueAtTime(95,C+.5),St.frequency.value=13,Ot.gain.setValueAtTime(34,C),Ot.gain.linearRampToValueAtTime(0,C+.55),St.connect(Ot).connect(V.frequency),nt.gain.setValueAtTime(1e-4,C),nt.gain.linearRampToValueAtTime(Math.min(.5,M*.07),C+.02),nt.gain.exponentialRampToValueAtTime(5e-4,C+.6),V.connect(nt).connect(Si),V.start(),St.start(),V.stop(C+.65),St.stop(C+.65)}let Kc=()=>{mi.textContent=mi.dataset[(mi.dataset.on==="1"?"off":"on")+hs.lang]||mi.textContent};addEventListener("idioma",Kc);let Qe=null;["wheel","touchstart","keydown"].forEach(M=>addEventListener(M,()=>{Qe&&!(Qe.fijo&&M==="touchstart")&&(Qe=null)},{passive:!0})),R.addEventListener("touchmove",M=>{Qe&&Qe.fijo&&M.cancelable&&M.preventDefault()},{passive:!1}),D.onclick=()=>{if(Qe){let M=Qe.to;Qe=null,zt(M)}},hn("entrar").onclick=()=>{let M=R.offsetHeight-innerHeight,V=R.getBoundingClientRect().top+scrollY+M*1.2/cl;if(Ji){scrollTo(0,V);return}Qe={t:0,from:scrollY,to:V,p:z,fijo:n,d:n?9:21}},jt(),new ResizeObserver(jt).observe(A);let dl=0,Gs=0,Ig=0,pl=M=>{M.U.uG=ue,M.U.uD=U,M.mesh.material.uniforms.uG=ue,M.mesh.material.uniforms.uD=U,l.add(M.mesh);let C=f;f=M,C&&(C.mesh.visible=!1,Yc=C)},lf={lo:7588437,hi:20860888},cf=M=>C=>{q.firstElementChild.style.width=yn(C/lf[M])*100+"%"},pa=()=>new Promise(M=>requestAnimationFrame(M));async function Qc(){try{let M=new wi,C=new ui(2,2);for(let Yt of S.mats)M.add(new Be(C,Yt));c.updateMatrixWorld(),await Promise.all([s.compileAsync(x,c),s.compileAsync(o,c),s.compileAsync(M,tt),s.compileAsync(ve,tt),d.tx.ok,Hc]);for(let Yt of d.tx.t)s.initTexture(Yt),await pa();let V=new An(66,Z/X,.02,160),nt=Ii(1.2);V.position.copy(nt[0]),V.up.copy(nt[3]),V.lookAt(Ii(4)[0]),V.updateProjectionMatrix(),V.updateMatrixWorld(),d.update(1.2,0,!0),d.U.uDim.value=1,S.render(s,x,V,qt,d.L,1.2),await pa(),u.group.visible=!0,d.group.visible=!1,u.update(0,1,-1,-1),V.position.copy(u.group.position).add(zs),V.rotation.set(0,0,0),V.updateMatrixWorld(),S.render(s,x,V,qt,u.L,99),d.group.visible=!0,s.setRenderTarget(null),await pa();let St=h.a.visible;h.a.visible=!0,c.position.set(0,0,6),c.updateMatrixWorld(),s.setRenderTarget(qt),s.render(o,c),h.a.visible=St,await pa();let Ot=new _n(16,16);for(let Yt of[Jt,Se])s.setRenderTarget(Yt),s.clear(),Q.tS.value=Yt.texture,s.setRenderTarget(Ot),s.render(ve,tt);s.setRenderTarget(null),Ot.dispose(),C.dispose()}catch(M){console.error(M),s.setRenderTarget(null)}}if(Hn){window.__warm=Qc,window.__tx=()=>d.tx.n,window.__load=async M=>{await document.fonts.load("60px Mano"),await document.fonts.load("600 24px Archivo"),u.rotular(De()),await Hc;let C=await ol("head_"+M+".png",()=>{});return pl(C),c.position.set(0,0,60),c.updateMatrixWorld(),l.updateMatrixWorld(!0),C.sort(c),await C.first,p=-99,C.n},window.__draw=(M,C,V={})=>{if(z=M,V.pull){let nt=pe[0];nt.g.set(...V.pull[0],2.3),nt.d.set(...V.pull[1]),nt.to.copy(nt.d),nt.v.set(0,0,0),nt.on=!0}else pe[0].d.set(0,0,0);return V.yaw!=null&&(K=V.yaw),V.look!=null&&(Oc(V.look),ie=!0),E.f=V.f??-1,E.f>=0&&he(),Mt.o=V.br||[0,0],d.ev.f=V.z,w.o=V.w||[0,0],V.v&&(Y.y=V.v[0],Y.p=V.v[1]||0),V.m&&(mt.seen=!0,mt.x=mt.fx=mt.gx=V.m[0],mt.y=mt.fy=mt.gy=V.m[1]),jc(M,C,1e-4),{tris:s.info.render.triangles}},hs.classList.add("listo");return}let ml=performance.now(),Ui=0,ds=[],ma=0,ga=0,va=1,Ws=null,gl=0,Rr=0,tu=0,uf=ll&&/llvmpipe|swiftshader/i.test(r);document.addEventListener("visibilitychange",()=>{gl=1});function eu(M){requestAnimationFrame(eu);let C=(M-ml)/1e3;ml=M;let V=Math.min(C,.05);if(R.getBoundingClientRect().bottom<=0){Le&&Si.gain.setTargetAtTime(0,Le.currentTime,.2);return}dl+=V;let nt=-1;if(Qe){Qe.t+=Math.min(C,.2)/Qe.d;let te=yn(Qe.t),fe=ai(te,ce(0,1,te),.22);if(Qe.fijo){if(nt=ai(Qe.p,1.2,fe),te>=1){let be=Pt();Qe=null,scrollTo({top:be,behavior:"instant"})}}else scrollTo(0,ai(Qe.from,Qe.to,fe)),te>=1&&(Qe=null)}let St=R.getBoundingClientRect();if(z=nt>=0?nt:yn(-St.top/Math.max(1,St.height-innerHeight))*cl,Rt&&(Rt=0,Ui=z,E.f<0&&(E.k=0,E.tr=1),Mt.s=null,w.d=null),Ui+=(z-Ui)*(1-Math.exp(-V*(Ji?60:8))),n&&!Qe&&!Zt.open&&(!Me&&z>1.16&&z<1.3&&$e(),Me&&Math.abs(z-1.2)>.004)){let te=Pt();Math.abs(scrollY-te)>2&&scrollTo({top:te,behavior:"instant"})}if(Math.abs(z-Ui)<1e-5&&(Ui=z),E.k>.99&&I.scrollTop>X*1.05){Pe.paused||Pe.pause(),Ae.paused||Ae.pause();return}if(Vs&&Ae._ok&&Ae.paused&&E.f>=0&&Ae.play().catch(()=>{}),jc(Ui,dl,V),gl||C>.8&&!uf){gl=0,ds.length=0,ma=0;return}if(ds.push(C),ma+=C,ds.length<45&&!(ma>.8&&ds.length>3))return;let Ot=ds.sort((te,fe)=>te-fe)[ds.length>>1];ds.length=0,ma=0;let Yt=Math.min(It(),e?E.k>.99?.8:.5:.9);if(va>0){va--;return}if(Ot>.0235){if(Rr=0,ga++,ga<2&&Ot<.045)return;if(Ws&&Math.abs(Ot-.0333)<.0025&&Math.abs(Ws.md-.0333)<.0025){H=Ws.dpr,Ws=null,va=20,jt();return}Ws={md:Ot,dpr:H},Gs=1,(Ot>.028||H<=Yt)&&Lt(Ot>.06||ot&&H<=Yt*1.15?2:1),H>Yt&&(H=Math.max(Yt,H*yn(Math.sqrt(.0155/Ot),.55,.9)),jt()),ga=0,va=1}else ga=0,Ws=null,Ot<.0185?Rr++:Rr=0,Gs&&Rr>5&&tu<3&&(tu++,Rr=0,Gs=0,ot>1&&(ot=1,S.U.uQ.value=Q.uQ.value=1)),E.k>.99&&H<Yt?(H=Yt,jt()):Ot<.0175&&H<It()&&!Gs&&(H=Math.min(It(),H*1.12),jt())}let hf=document.fonts?Promise.all([document.fonts.load("60px Mano"),document.fonts.load("600 24px Archivo")]).catch(()=>{}):0;Promise.resolve(hf).then(()=>u.rotular(De()));let ff=Qc();try{let M=await ol("head_lo.png",cf("lo"));await Promise.race([ff,new Promise(C=>setTimeout(C,7e3))]),pl(M)}catch(M){console.error(M),hs.classList.add("no3d");return}ll&&(globalThis.__cal=()=>({movio:Fn,pista:fa,mv:Y.y,fp:E.f,gpu:r,deb:a,niv:ot,dpr:+H.toFixed(2),lim:+It().toFixed(2),px:[i.width,i.height],lento:Gs})),requestAnimationFrame(M=>{ml=M,eu(M)}),await f.first,p=dl,q.hidden=!0,hs.classList.add("listo");{let M=J(location.hash.slice(1));if(M>=0){try{history.replaceState({y:0},"",rt)}catch{}Oe(M)}else if(location.hash&&!ll){let C=document.getElementById(location.hash.slice(1));C&&C.scrollIntoView({behavior:"instant"})}}if(e&&!(navigator.connection&&navigator.connection.saveData))try{if(await new Promise(C=>setTimeout(C,1600)),a||Gs)return;let M=await ol("head_hi.png",null,s);for(;Ui>.02&&Ui<.26||Qe&&Ui<.26;)await new Promise(C=>setTimeout(C,200));M.mesh.visible=!1,M.mesh.material.uniforms.uG=ue,M.mesh.material.uniforms.uD=U,l.add(M.mesh),l.updateMatrixWorld(!0),M.sort(c),await M.first,M.mesh.visible=!0,pl(M)}catch(M){console.error(M)}}Rg().catch(i=>{console.error(i),hs.classList.add("no3d","listo")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
