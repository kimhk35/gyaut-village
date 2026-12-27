var VILLAGE=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,ee=35840,L=35841,te=35842,ne=35843,re=36196,ie=37492,ae=37496,R=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,z=2300,Ae=2301,je=2302,Me=2303,B=2400,Ne=2401,V=2402,Pe=3200,Fe=`srgb`,Ie=`srgb-linear`,Le=`linear`,Re=`srgb`,ze=7680,Be=35044,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,H(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=Math.PI/180,tt=180/Math.PI;function nt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function rt(e,t,n){return Math.max(t,Math.min(n,e))}function it(e,t){return(e%t+t)%t}function at(e,t,n){return(1-n)*e+n*t}function ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function st(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var W=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ut.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ut.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lt.copy(this).projectOnVector(e),this.sub(lt)}reflect(e){return this.sub(lt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lt=new G,ut=new ct,dt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ye(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ft.makeScale(e,t)),this}rotate(e){return Ye(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ft.makeRotation(-e)),this}translate(e,t){return Ye(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ft=new dt,pt=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mt=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ht(){let e={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_t(e.r),e.g=_t(e.g),e.b=_t(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Le:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Ye(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Ye(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ie]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var gt=ht();function _t(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yt,bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yt===void 0&&(yt=We(`canvas`)),yt.width=e.width,yt.height=e.height;let t=yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_t(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_t(t[e]/255)*255):t[e]=_t(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xt=0,St=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xt++}),this.uuid=nt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ct(r[t].image)):e.push(Ct(r[t]))}else e=Ct(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ct(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var wt=0,Tt=new G,Et=class e extends Qe{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=nt(),this.name=``,this.source=new St(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Tt).x}get height(){return this.source.getSize(Tt).y}get depth(){return this.source.getSize(Tt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null,Et.DEFAULT_MAPPING=300,Et.DEFAULT_ANISOTROPY=1;var Dt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ot=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let r=new Et({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new St(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},kt=class extends Ot{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},At=class extends Et{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jt=class extends Et{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Mt=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Nt.setFromMatrixColumn(e,0).length(),i=1/Nt.setFromMatrixColumn(e,1).length(),a=1/Nt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ft,e,It)}lookAt(e,t,n){let r=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Lt.crossVectors(n,zt),Lt.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Lt.crossVectors(n,zt)),Lt.normalize(),Rt.crossVectors(zt,Lt),r[0]=Lt.x,r[4]=Rt.x,r[8]=zt.x,r[1]=Lt.y,r[5]=Rt.y,r[9]=zt.y,r[2]=Lt.z,r[6]=Rt.z,r[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Nt.set(r[0],r[1],r[2]).length(),o=Nt.set(r[4],r[5],r[6]).length(),s=Nt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Pt.copy(this);let c=1/a,l=1/o,u=1/s;return Pt.elements[0]*=c,Pt.elements[1]*=c,Pt.elements[2]*=c,Pt.elements[4]*=l,Pt.elements[5]*=l,Pt.elements[6]*=l,Pt.elements[8]*=u,Pt.elements[9]*=u,Pt.elements[10]*=u,t.setFromRotationMatrix(Pt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nt=new G,Pt=new Mt,Ft=new G(0,0,0),It=new G(1,1,1),Lt=new G,Rt=new G,zt=new G,Bt=new Mt,Vt=new ct,Ht=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vt.setFromEuler(this),this.setFromQuaternion(Vt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER=`XYZ`;var Ut=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Wt=0,Gt=new G,Kt=new ct,qt=new Mt,Jt=new G,Yt=new G,Xt=new G,Zt=new ct,Qt=new G(1,0,0),$t=new G(0,1,0),en=new G(0,0,1),tn={type:`added`},nn={type:`removed`},rn={type:`childadded`,child:null},an={type:`childremoved`,child:null},on=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=nt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Ht,r=new ct,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mt},normalMatrix:{value:new dt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ut,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kt.setFromAxisAngle(e,t),this.quaternion.multiply(Kt),this}rotateOnWorldAxis(e,t){return Kt.setFromAxisAngle(e,t),this.quaternion.premultiply(Kt),this}rotateX(e){return this.rotateOnAxis(Qt,e)}rotateY(e){return this.rotateOnAxis($t,e)}rotateZ(e){return this.rotateOnAxis(en,e)}translateOnAxis(e,t){return Gt.copy(e).applyQuaternion(this.quaternion),this.position.add(Gt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qt,e)}translateY(e){return this.translateOnAxis($t,e)}translateZ(e){return this.translateOnAxis(en,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jt.copy(e):Jt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Yt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qt.lookAt(Yt,Jt,this.up):qt.lookAt(Jt,Yt,this.up),this.quaternion.setFromRotationMatrix(qt),r&&(qt.extractRotation(r.matrixWorld),Kt.setFromRotationMatrix(qt),this.quaternion.premultiply(Kt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nn),an.child=e,this.dispatchEvent(an),an.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qt.multiply(e.parent.matrixWorld)),e.applyMatrix4(qt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yt,e,Xt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yt,Zt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};on.DEFAULT_UP=new G(0,1,0),on.DEFAULT_MATRIX_AUTO_UPDATE=!0,on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=class extends on{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cn={type:`move`},ln=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},un={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},fn={h:0,s:0,l:0};function pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=it(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pn(i,r,e+1/3),this.g=pn(i,r,e),this.b=pn(i,r,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=un[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_t(e.r),this.g=_t(e.g),this.b=_t(e.b),this}copyLinearToSRGB(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return gt.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,i=mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Fe){gt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(fn);let n=at(dn.h,fn.h,t),r=at(dn.s,fn.s,t),i=at(dn.l,fn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new K;K.NAMES=un;var hn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gn=class extends on{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new G,vn=new G,yn=new G,bn=new G,xn=new G,Sn=new G,Cn=new G,wn=new G,Tn=new G,En=new G,Dn=new Dt,On=new Dt,kn=new Dt,An=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_n.subVectors(e,t),r.cross(_n);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_n.subVectors(r,t),vn.subVectors(n,t),yn.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(vn),s=_n.dot(yn),c=vn.dot(vn),l=vn.dot(yn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bn)!==null&&bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bn.x),s.addScaledVector(a,bn.y),s.addScaledVector(o,bn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Dn.setScalar(0),On.setScalar(0),kn.setScalar(0),Dn.fromBufferAttribute(e,t),On.fromBufferAttribute(e,n),kn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Dn,i.x),a.addScaledVector(On,i.y),a.addScaledVector(kn,i.z),a}static isFrontFacing(e,t,n,r){return _n.subVectors(n,t),vn.subVectors(e,t),_n.cross(vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),_n.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xn.subVectors(r,n),Sn.subVectors(i,n),wn.subVectors(e,n);let s=xn.dot(wn),c=Sn.dot(wn);if(s<=0&&c<=0)return t.copy(n);Tn.subVectors(e,r);let l=xn.dot(Tn),u=Sn.dot(Tn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(xn,a);En.subVectors(e,i);let f=xn.dot(En),p=Sn.dot(En);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xn,a).addScaledVector(Sn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Nn):Nn.fromBufferAttribute(r,t),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Pn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Pn.copy(e.boundingBox)),Pn.applyMatrix4(e.matrixWorld),this.union(Pn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vn),Hn.subVectors(this.max,Vn),Fn.subVectors(e.a,Vn),In.subVectors(e.b,Vn),Ln.subVectors(e.c,Vn),Rn.subVectors(In,Fn),zn.subVectors(Ln,In),Bn.subVectors(Fn,Ln);let t=[0,-Rn.z,Rn.y,0,-zn.z,zn.y,0,-Bn.z,Bn.y,Rn.z,0,-Rn.x,zn.z,0,-zn.x,Bn.z,0,-Bn.x,-Rn.y,Rn.x,0,-zn.y,zn.x,0,-Bn.y,Bn.x,0];return!Gn(t,Fn,In,Ln,Hn)||(t=[1,0,0,0,1,0,0,0,1],!Gn(t,Fn,In,Ln,Hn))?!1:(Un.crossVectors(Rn,zn),t=[Un.x,Un.y,Un.z],Gn(t,Fn,In,Ln,Hn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new G,new G,new G,new G,new G,new G,new G,new G],Nn=new G,Pn=new jn,Fn=new G,In=new G,Ln=new G,Rn=new G,zn=new G,Bn=new G,Vn=new G,Hn=new G,Un=new G,Wn=new G;function Gn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Wn.fromArray(e,a);let o=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),s=t.dot(Wn),c=n.dot(Wn),l=r.dot(Wn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Kn=new G,qn=new W,Jn=0,Yn=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Be,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXY(t,qn.x,qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ot(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ot(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ot(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ot(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ot(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Xn=class extends Yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zn=class extends Yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Qn=class extends Yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$n=new jn,er=new G,tr=new G,nr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?$n.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(er,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(tr)),this.expandByPoint(er.copy(e.center).sub(tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rr=0,ir=new Mt,ar=new on,or=new G,sr=new jn,cr=new jn,lr=new G,ur=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=nt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?Zn:Xn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new dt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ir.makeRotationFromQuaternion(e),this.applyMatrix4(ir),this}rotateX(e){return ir.makeRotationX(e),this.applyMatrix4(ir),this}rotateY(e){return ir.makeRotationY(e),this.applyMatrix4(ir),this}rotateZ(e){return ir.makeRotationZ(e),this.applyMatrix4(ir),this}translate(e,t,n){return ir.makeTranslation(e,t,n),this.applyMatrix4(ir),this}scale(e,t,n){return ir.makeScale(e,t,n),this.applyMatrix4(ir),this}lookAt(e){return ar.lookAt(e),ar.updateMatrix(),this.applyMatrix4(ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Qn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sr.setFromBufferAttribute(n),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,sr.min),this.boundingBox.expandByPoint(lr),lr.addVectors(this.boundingBox.max,sr.max),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(sr.min),this.boundingBox.expandByPoint(sr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(sr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cr.setFromBufferAttribute(n),this.morphTargetsRelative?(lr.addVectors(sr.min,cr.min),sr.expandByPoint(lr),lr.addVectors(sr.max,cr.max),sr.expandByPoint(lr)):(sr.expandByPoint(cr.min),sr.expandByPoint(cr.max))}sr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lr.fromBufferAttribute(a,t),o&&(or.fromBufferAttribute(e,t),lr.add(or)),r=Math.max(r,n.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let c=new G,l=new G,u=new G,d=new W,f=new W,p=new W,m=new G,h=new G;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new G,y=new G,b=new G,x=new G;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Yn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lr.fromBufferAttribute(e,t),lr.normalize(),e.setXYZ(t,lr.x,lr.y,lr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Yn(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Be,this.updateRanges=[],this.version=0,this.uuid=nt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},fr=new G,pr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix4(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyNormalMatrix(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.transformDirection(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ot(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ot(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ot(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ot(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ot(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mr=new G,hr=new G,gr=new dt,_r=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mr.subVectors(n,t).cross(hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gr.getNormalMatrix(e),r=this.coplanarPoint(mr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vr=0,yr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=nt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},br=class extends yr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr,Sr=new G,Cr=new G,wr=new G,Tr=new W,Er=new W,Dr=new Mt,Or=new G,kr=new G,Ar=new G,jr=new W,Mr=new W,Nr=new W,Pr=class extends on{constructor(e=new br){if(super(),this.isSprite=!0,this.type=`Sprite`,xr===void 0){xr=new ur;let e=new dr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute(`position`,new pr(e,3,0,!1)),xr.setAttribute(`uv`,new pr(e,2,3,!1))}this.geometry=xr,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Cr.setFromMatrixScale(this.matrixWorld),Dr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-wr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Fr(Or.set(-.5,-.5,0),wr,a,Cr,r,i),Fr(kr.set(.5,-.5,0),wr,a,Cr,r,i),Fr(Ar.set(.5,.5,0),wr,a,Cr,r,i),jr.set(0,0),Mr.set(1,0),Nr.set(1,1);let o=e.ray.intersectTriangle(Or,kr,Ar,!1,Sr);if(o===null&&(Fr(kr.set(-.5,.5,0),wr,a,Cr,r,i),Mr.set(0,1),o=e.ray.intersectTriangle(Or,Ar,kr,!1,Sr),o===null))return;let s=e.ray.origin.distanceTo(Sr);s<e.near||s>e.far||t.push({distance:s,point:Sr.clone(),uv:An.getInterpolation(Sr,Or,kr,Ar,jr,Mr,Nr,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fr(e,t,n,r,i,a){Tr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Er.copy(Tr):(Er.x=a*Tr.x-i*Tr.y,Er.y=i*Tr.x+a*Tr.y),e.copy(t),e.x+=Er.x,e.y+=Er.y,e.applyMatrix4(Dr)}var Ir=new G,Lr=new G,Rr=new G,zr=new G,Br=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Lr.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(Lr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=zr.dot(this.direction),s=-zr.dot(Rr),c=zr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Lr).addScaledVector(Rr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),r=Ir.dot(Ir)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,ae=re*ne-ie*te,R=ee*ie-L*re,oe=te*L-ne*ee;if(r){if(ae<0||R<0||oe<0)return null}else if((ae<0||R<0||oe<0)&&(ae>0||R>0||oe>0))return null;let se=ae+R+oe;if(se===0)return null;let ce=I*(ae*D+R*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hr=new Mt,Ur=new Br,Wr=new nr,Gr=new G,Kr=new G,qr=new G,Jr=new G,Yr=new G,Xr=new G,Zr=new G,Qr=new G,$r=class extends on{constructor(e=new ur,t=new Vr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Yr.fromBufferAttribute(s,e),a?Xr.addScaledVector(Yr,r):Xr.addScaledVector(Yr.sub(t),r))}t.add(Xr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(i),Ur.copy(e.ray).recast(e.near),!(Wr.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Wr,Gr)===null||Ur.origin.distanceToSquared(Gr)>(e.far-e.near)**2))&&(Hr.copy(i).invert(),Ur.copy(e.ray).applyMatrix4(Hr),(n.boundingBox===null||Ur.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Qr.copy(s),Qr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Qr);return l<n.near||l>n.far?null:{distance:l,point:Qr.clone(),object:e}}function ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Kr),e.getVertexPosition(c,qr),e.getVertexPosition(l,Jr);let u=ei(e,t,n,r,Kr,qr,Jr,Zr);if(u){let e=new G;An.getBarycoord(Zr,Kr,qr,Jr,e),i&&(u.uv=An.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=An.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=An.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};An.getNormal(Kr,qr,Jr,t.normal),u.face=t,u.barycoord=e}return u}var ni=class extends Et{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class extends Yn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ii=new Mt,ai=new Mt,oi=[],si=new jn,ci=new Mt,li=new $r,ui=new nr,di=class extends $r{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),si.copy(e.boundingBox).applyMatrix4(ii),this.boundingBox.union(si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),ui.copy(e.boundingSphere).applyMatrix4(ii),this.boundingSphere.union(ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(li.geometry=this.geometry,li.material=this.material,li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),e.ray.intersectsSphere(ui)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ii),ai.multiplyMatrices(n,ii),li.matrixWorld=ai,li.raycast(e,oi);for(let e=0,n=oi.length;e<n;e++){let n=oi[e];n.instanceId=i,n.object=this,t.push(n)}oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fi=new nr,pi=new W(.5,.5),mi=new G,hi=class{constructor(e=new _r,t=new _r,n=new _r,r=new _r,i=new _r,a=new _r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476+pi.distanceTo(e.center),fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mi.x=r.normal.x>0?e.max.x:e.min.x,mi.y=r.normal.y>0?e.max.y:e.min.y,mi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gi=class extends yr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_i=new Mt,vi=new Br,yi=new nr,bi=new G,xi=class extends on{constructor(e=new ur,t=new gi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yi.copy(n.boundingSphere),yi.applyMatrix4(r),yi.radius+=i,e.ray.intersectsSphere(yi)===!1)return;_i.copy(r).invert(),vi.copy(e.ray).applyMatrix4(_i);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bi.fromBufferAttribute(l,n),Si(bi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bi.fromBufferAttribute(l,a),Si(bi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Si(e,t,n,r,i,a,o){let s=vi.distanceSqToPoint(e);if(s<n){let n=new G;vi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ci=class extends Et{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends Et{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class extends Et{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new St(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ei=class extends Ti{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Di=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class e extends ur{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Qn(c,3)),this.setAttribute(`normal`,new Qn(l,3)),this.setAttribute(`uv`,new Qn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ki=class e extends ur{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Qn(o,3)),this.setAttribute(`normal`,new Qn(s,3)),this.setAttribute(`uv`,new Qn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ai=class e extends ur{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Qn(a,3)),this.setAttribute(`normal`,new Qn(o,3)),this.setAttribute(`uv`,new Qn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ji=class e extends ur{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Qn(u,3)),this.setAttribute(`normal`,new Qn(d,3)),this.setAttribute(`uv`,new Qn(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mi=class e extends ji{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ni=class e extends ur{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Qn(i,3)),this.setAttribute(`normal`,new Qn(i.slice(),3)),this.setAttribute(`uv`,new Qn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Pi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new Mt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fi=class extends Pi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ii=class extends Fi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Li(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ri=new G,zi=new G,Bi=new Li,Vi=new Li,Hi=new Li,Ui=class extends Pi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(zi.subVectors(r[0],r[1]).add(r[0]),c=zi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ri.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ri),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Bi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Vi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Hi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Bi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Vi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Hi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Bi.calc(s),Vi.calc(s),Hi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Gi(e,t){let n=1-e;return n*n*t}function Ki(e,t){return 2*(1-e)*e*t}function qi(e,t){return e*e*t}function Ji(e,t,n,r){return Gi(e,t)+Ki(e,n)+qi(e,r)}function Yi(e,t){let n=1-e;return n*n*n*t}function Xi(e,t){let n=1-e;return 3*n*n*e*t}function Zi(e,t){return 3*(1-e)*e*e*t}function Qi(e,t){return e*e*e*t}function $i(e,t,n,r,i){return Yi(e,t)+Xi(e,n)+Zi(e,r)+Qi(e,i)}var ea=class extends Pi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set($i(e,r.x,i.x,a.x,o.x),$i(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Pi{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set($i(e,r.x,i.x,a.x,o.x),$i(e,r.y,i.y,a.y,o.y),$i(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends Pi{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Pi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Pi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ji(e,r.x,i.x,a.x),Ji(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Pi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ji(e,r.x,i.x,a.x),Ji(e,r.y,i.y,a.y),Ji(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Wi(o,s.x,c.x,l.x,u.x),Wi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},sa=Object.freeze({__proto__:null,ArcCurve:Ii,CatmullRomCurve3:Ui,CubicBezierCurve:ea,CubicBezierCurve3:ta,EllipseCurve:Fi,LineCurve:na,LineCurve3:ra,QuadraticBezierCurve:ia,QuadraticBezierCurve3:aa,SplineCurve:oa}),ca=class extends Pi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new sa[n.type]().fromJSON(n))}return this}},la=class extends ca{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ia(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ea(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new oa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Fi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ua=class extends la{constructor(e){super(e),this.uuid=nt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new la().fromJSON(n))}return this}};function da(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=fa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ya(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ma(a,o,n,s,c,l,0),o}function fa(e,t,n,r,i){let a;if(i===Ua(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ba(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ba(i/r|0,e[i],e[i+1],a);return a&&Ma(a,a.next)&&(Va(a),a=a.next),a}function pa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ma(n,n.next)||ja(n.prev,n,n.next)===0)){if(Va(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ma(e,t,n,r,i,a,o){if(!e)return;!o&&a&&wa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ga(e,r,i,a):ha(e))t.push(c.i,e.i,l.i),Va(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=_a(pa(e),t),ma(e,t,n,r,i,a,2)):o===2&&va(e,t,n,r,i,a):ma(pa(e),t,n,r,i,a,1);break}}}function ha(e){let t=e.prev,n=e,r=e.next;if(ja(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ka(i,s,a,c,o,l,m.x,m.y)&&ja(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ga(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ja(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ea(p,m,t,n,r),v=Ea(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ka(s,u,c,d,l,f,y.x,y.y)&&ja(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ka(s,u,c,d,l,f,b.x,b.y)&&ja(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ka(s,u,c,d,l,f,y.x,y.y)&&ja(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ka(s,u,c,d,l,f,b.x,b.y)&&ja(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _a(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ma(r,i)&&Na(r,n,n.next,i)&&La(r,i)&&La(i,r)&&(t.push(r.i,n.i,i.i),Va(n),Va(n.next),n=e=i),n=n.next}while(n!==e);return pa(n)}function va(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Aa(o,e)){let s=za(o,e);o=pa(o,o.next),s=pa(s,s.next),ma(o,t,n,r,i,a,0),ma(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ya(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=fa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Da(o))}i.sort(ba);for(let e=0;e<i.length;e++)n=xa(i[e],n);return n}function ba(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function xa(e,t){let n=Sa(e,t);if(!n)return t;let r=za(n,e);return pa(r,r.next),pa(n,n.next)}function Sa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ma(e,n))return n;do{if(Ma(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Oa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);La(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ca(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ca(e,t){return ja(e.prev,e,t.prev)<0&&ja(t.next,e,e.next)<0}function wa(e,t,n,r){let i=e;do i.z===0&&(i.z=Ea(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ta(i)}function Ta(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ea(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Da(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Oa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ka(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Oa(e,t,n,r,i,a,o,s)}function Aa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ia(e,t)&&(La(e,t)&&La(t,e)&&Ra(e,t)&&(ja(e.prev,e,t.prev)||ja(e,t.prev,t))||Ma(e,t)&&ja(e.prev,e,e.next)>0&&ja(t.prev,t,t.next)>0)}function ja(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ma(e,t){return e.x===t.x&&e.y===t.y}function Na(e,t,n,r){let i=Fa(ja(e,t,n)),a=Fa(ja(e,t,r)),o=Fa(ja(n,r,e)),s=Fa(ja(n,r,t));return!!(i!==a&&o!==s||i===0&&Pa(e,n,t)||a===0&&Pa(e,r,t)||o===0&&Pa(n,e,r)||s===0&&Pa(n,t,r))}function Pa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Fa(e){return e>0?1:e<0?-1:0}function Ia(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Na(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function La(e,t){return ja(e.prev,e,e.next)<0?ja(e,t,e.next)>=0&&ja(e,e.prev,t)>=0:ja(e,t,e.prev)<0||ja(e,e.next,t)<0}function Ra(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function za(e,t){let n=Ha(e.i,e.x,e.y),r=Ha(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ba(e,t,n,r){let i=Ha(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Va(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ha(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ua(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Wa=class{static triangulate(e,t,n=2){return da(e,t,n)}},Ga=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ka(e),qa(n,e);let a=e.length;t.forEach(Ka);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,qa(n,t[e]);let o=Wa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ka(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function qa(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ja=class e extends ur{constructor(e=new ua([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Qn(r,3)),this.setAttribute(`uv`,new Qn(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ya:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ga.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ga.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Ga.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Ga.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}L(),te();function L(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ae(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xa(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new sa[i.type]().fromJSON(i)),new e(r,t.options)}},Ya={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function Xa(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Za=class e extends Ni{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qa=class e extends ur{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Qn(a,3)),this.setAttribute(`uv`,new Qn(o,2)),this.setAttribute(`normal`,new Qn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},$a=class e extends ur{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Qn(p,3)),this.setAttribute(`normal`,new Qn(m,3)),this.setAttribute(`uv`,new Qn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},eo=class e extends ur{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Qn(s,3)),this.setAttribute(`normal`,new Qn(c,3)),this.setAttribute(`uv`,new Qn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},to=class e extends ur{constructor(e=new ua([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Qn(r,3)),this.setAttribute(`normal`,new Qn(i,3)),this.setAttribute(`uv`,new Qn(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ga.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ga.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ga.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return no(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function no(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ro=class e extends ur{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Qn(p,3)),this.setAttribute(`normal`,new Qn(m,3)),this.setAttribute(`uv`,new Qn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},io=class e extends ur{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Qn(c,3)),this.setAttribute(`normal`,new Qn(l,3)),this.setAttribute(`uv`,new Qn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ao=class e extends ur{constructor(e=new aa(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Qn(u,3)),this.setAttribute(`normal`,new Qn(d,3)),this.setAttribute(`uv`,new Qn(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function oo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(co(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(co(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function so(e){let t={};for(let n=0;n<e.length;n++){let r=oo(e[n]);for(let e in r)t[e]=r[e]}return t}function co(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function uo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gt.workingColorSpace}var fo={clone:oo,merge:so},po=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ho=class extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=po,this.fragmentShader=mo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=lo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Dt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new dt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Mt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},go=class extends ho{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_o=class extends yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vo=class extends _o{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yo=class extends yr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bo=class extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Co(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},To=class extends wo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:B,endingEnd:B}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case V:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case V:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Eo=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Do=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oo=class extends wo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=jo(n,t,g,y,r);i[p]=ko(x,o,_,b,m)}return i}};function ko(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ao(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function jo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ko(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ao(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Mo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Co(e.settings)&&(n.settings={inTangents:So(e.settings.inTangents,Array),outTangents:So(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case z:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case je:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return z;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return je;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Co(this.settings)&&(No(this.settings.inTangents,e),No(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===je,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Co(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function No(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Mo.prototype.ValueTypeName=``,Mo.prototype.TimeBufferType=Float32Array,Mo.prototype.ValueBufferType=Float32Array,Mo.prototype.DefaultInterpolation=Ae;var Po=class extends Mo{constructor(e,t,n){super(e,t,n)}};Po.prototype.ValueTypeName=`bool`,Po.prototype.ValueBufferType=Array,Po.prototype.DefaultInterpolation=z,Po.prototype.InterpolantFactoryMethodLinear=void 0,Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}};Fo.prototype.ValueTypeName=`color`;var Io=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}};Io.prototype.ValueTypeName=`number`;var Lo=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ro=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName=`quaternion`,Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Mo{constructor(e,t,n){super(e,t,n)}};zo.prototype.ValueTypeName=`string`,zo.prototype.ValueBufferType=Array,zo.prototype.DefaultInterpolation=z,zo.prototype.InterpolantFactoryMethodLinear=void 0,zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName=`vector`;var Vo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ho(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ho(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ho(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Uo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Wo=class{constructor(e){this.manager=e===void 0?Uo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Go=new WeakMap,Ko=class extends Wo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Vo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Go.get(a);e===void 0&&(e=[],Go.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=We(`img`);function s(){l(),t&&t(this);let n=Go.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Go.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Vo.remove(`image:${e}`);let n=Go.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Go.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vo.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},qo=class extends Wo{constructor(e){super(e)}load(e,t,n,r){let i=new Et,a=new Ko(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Jo=class extends on{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xo=new Mt,Zo=new G,Qo=new G,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},es=new G,ts=new ct,ns=new G,rs=class extends on{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(es,ts,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(es,ts,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new G,as=new W,os=new W,ss=class extends rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tt*2*Math.atan(Math.tan(et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,as,os),t.subVectors(os,as)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=class extends rs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ls=class extends $o{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new ls}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ds=-90,fs=1,ps=class extends on{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ss(ds,fs,e,t);r.layers=this.layers,this.add(r);let i=new ss(ds,fs,e,t);i.layers=this.layers,this.add(i);let a=new ss(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new ss(ds,fs,e,t);o.layers=this.layers,this.add(o);let s=new ss(ds,fs,e,t);s.layers=this.layers,this.add(s);let c=new ss(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ms=class extends ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},hs=`\\[\\]\\.:\\/`,gs=RegExp(`[\\[\\]\\.:\\/]`,`g`),_s=`[^\\[\\]\\.:\\/]`,vs=`[^`+hs.replace(`\\.`,``)+`]`,ys=`((?:WC+[\\/:])*)`.replace(`WC`,_s),bs=`(WCOD+)?`.replace(`WCOD`,vs),xs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_s),Ss=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_s),Cs=RegExp(`^`+ys+bs+xs+Ss+`$`),ws=[`material`,`materials`,`bones`,`map`],Ts=class{constructor(e,t,n){let r=n||Es.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Es=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gs,``)}static parseTrackName(e){let t=Cs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ws.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;U(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Es.Composite=Ts,Es.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Es.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Es.prototype.GetterByBindingType=[Es.prototype._getValue_direct,Es.prototype._getValue_array,Es.prototype._getValue_arrayElement,Es.prototype._getValue_toArray],Es.prototype.SetterByBindingTypeAndVersioning=[[Es.prototype._setValue_direct,Es.prototype._setValue_direct_setNeedsUpdate,Es.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Es.prototype._setValue_array,Es.prototype._setValue_array_setNeedsUpdate,Es.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Es.prototype._setValue_arrayElement,Es.prototype._setValue_arrayElement_setNeedsUpdate,Es.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Es.prototype._setValue_fromArray,Es.prototype._setValue_fromArray_setNeedsUpdate,Es.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ds=new Mt,Os=class{constructor(e,t,n=0,r=1/0){this.ray=new Br(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ut,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ds.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ds),this}intersectObject(e,t=!0,n=[]){return As(e,this,n,t),n.sort(ks),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)As(e[r],this,n,t);return n.sort(ks),n}};function ks(e,t){return e.distance-t.distance}function As(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)As(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function js(e,t,n,r){let i=Ms(r);switch(n){case C:return e*t;case O:return e*t/i.components*i.byteLength;case k:return e*t/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:return e*t*4/i.components*i.byteLength;case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ne:return Math.max(e,16)*Math.max(t,8)/4;case ee:case te:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case R:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ms(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Ns(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ps(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Fs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Is={basic:{uniforms:so([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Fs.meshbasic_vert,fragmentShader:Fs.meshbasic_frag},lambert:{uniforms:so([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Fs.meshlambert_vert,fragmentShader:Fs.meshlambert_frag},phong:{uniforms:so([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fs.meshphong_vert,fragmentShader:Fs.meshphong_frag},standard:{uniforms:so([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fs.meshphysical_vert,fragmentShader:Fs.meshphysical_frag},toon:{uniforms:so([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new K(0)}}]),vertexShader:Fs.meshtoon_vert,fragmentShader:Fs.meshtoon_frag},matcap:{uniforms:so([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Fs.meshmatcap_vert,fragmentShader:Fs.meshmatcap_frag},points:{uniforms:so([q.points,q.fog]),vertexShader:Fs.points_vert,fragmentShader:Fs.points_frag},dashed:{uniforms:so([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fs.linedashed_vert,fragmentShader:Fs.linedashed_frag},depth:{uniforms:so([q.common,q.displacementmap]),vertexShader:Fs.depth_vert,fragmentShader:Fs.depth_frag},normal:{uniforms:so([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Fs.meshnormal_vert,fragmentShader:Fs.meshnormal_frag},sprite:{uniforms:so([q.sprite,q.fog]),vertexShader:Fs.sprite_vert,fragmentShader:Fs.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fs.background_vert,fragmentShader:Fs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Fs.backgroundCube_vert,fragmentShader:Fs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fs.cube_vert,fragmentShader:Fs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fs.equirect_vert,fragmentShader:Fs.equirect_frag},distance:{uniforms:so([q.common,q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fs.distance_vert,fragmentShader:Fs.distance_frag},shadow:{uniforms:so([q.lights,q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Fs.shadow_vert,fragmentShader:Fs.shadow_frag}};Is.physical={uniforms:so([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Fs.meshphysical_vert,fragmentShader:Fs.meshphysical_frag};var Ls={r:0,b:0,g:0},Rs=new Mt,zs=new dt;zs.set(-1,0,0,0,1,0,0,0,1);function Bs(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new $r(new Oi(1,1,1),new ho({name:`BackgroundCubeMaterial`,uniforms:oo(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zs),l.material.toneMapped=gt.getTransfer(i.colorSpace)!==Re,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new $r(new $a(2,2),new ho({name:`BackgroundMaterial`,uniforms:oo(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gt.getTransfer(i.colorSpace)!==Re,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ls,uo(e)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Vs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Hs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Us(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ws(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _r,s=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Gs=4,Ks=6,qs=20,Js=256,Ys=new cs,Xs=new K,Zs=null,Qs=0,$s=0,ec=!1,tc=new G,nc=new G,rc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tc}=i;Zs=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zs,Qs,$s),this._renderer.xr.enabled=ec,e.scissorTest=!1,oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zs=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:Ie,depthBuffer:!1},r=ac(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ic(r)),this._blurMaterial=cc(r,e,t),this._ggxMaterial=sc(r,e,t)}return r}_compileMaterial(e){let t=new $r(new ur,e);this._renderer.compile(t,Ys)}_sceneToCubeUV(e,t,n,r,i){let a=new ss(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Xs),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $r(new Oi,new Vr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Xs),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;oc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;oc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ys)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Gs?n-d+Gs:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,oc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Ys),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,oc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Ys)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];oc(t,3*l*(r>this._lodMax-Gs?r-this._lodMax+Gs:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Ys)}};function ic(e){let t=[],n=[],r=e,i=e-Gs+1+Ks;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?nc.set(1,r,n):e===1?nc.set(-n,1,-r):e===2?nc.set(-n,r,1):e===3?nc.set(-1,r,-n):e===4?nc.set(-n,-1,r):nc.set(n,r,-1),nc.toArray(l,(e*6+t)*3)}}let u=new ur;u.setAttribute(`position`,new Yn(c,3)),u.setAttribute(`outputDirection`,new Yn(l,3)),n.push(new $r(u,null)),r>Gs&&r--}return{lodMeshes:n,sizeLods:t}}function ac(e,t,n){let r=new kt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function oc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function sc(e,t,n){return new ho({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cc(e,t,n){return new ho({name:`SphericalGaussianBlur`,defines:{SAMPLES:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:dc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function lc(){return new ho({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function uc(){return new ho({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var fc=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ci(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oi(5,5,5),i=new ho({name:`CubemapFromEquirect`,uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new $r(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function pc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new fc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new rc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new rc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function mc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Zn:Xn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function gc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function _c(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function vc(e,t,n){let r=new WeakMap,i=new Dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let _=new Float32Array(m*h*4*u),v=new At(_,m,h,u);v.type=g,v.needsUpdate=!0;let y=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new W(m,h)},r.set(o,d);function f(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function yc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var bc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xc(e,t,n,r,i,a){let o=new kt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ur;l.setAttribute(`position`,new Qn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Qn([0,2,0,0,2,0],2));let u=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new $r(l,u),f=new cs(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new kt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new kt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},gt.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=bc[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Sc=new Et,Cc=new Ti(1,1),wc=new At,Tc=new jt,Ec=new Ci,Dc=[],Oc=[],kc=new Float32Array(16),Ac=new Float32Array(9),jc=new Float32Array(4);function Mc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Dc[i];if(a===void 0&&(a=new Float32Array(i),Dc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Nc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Pc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Fc(e,t){let n=Oc[t];n===void 0&&(n=new Int32Array(t),Oc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Nc(n,t))return;e.uniform2fv(this.addr,t),Pc(n,t)}}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Nc(n,t))return;e.uniform3fv(this.addr,t),Pc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Nc(n,t))return;e.uniform4fv(this.addr,t),Pc(n,t)}}function Bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Nc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Pc(n,t)}else{if(Nc(n,r))return;jc.set(r),e.uniformMatrix2fv(this.addr,!1,jc),Pc(n,r)}}function Vc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Nc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Pc(n,t)}else{if(Nc(n,r))return;Ac.set(r),e.uniformMatrix3fv(this.addr,!1,Ac),Pc(n,r)}}function Hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Nc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Pc(n,t)}else{if(Nc(n,r))return;kc.set(r),e.uniformMatrix4fv(this.addr,!1,kc),Pc(n,r)}}function Uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Nc(n,t))return;e.uniform2iv(this.addr,t),Pc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Nc(n,t))return;e.uniform3iv(this.addr,t),Pc(n,t)}}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Nc(n,t))return;e.uniform4iv(this.addr,t),Pc(n,t)}}function qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Nc(n,t))return;e.uniform2uiv(this.addr,t),Pc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Nc(n,t))return;e.uniform3uiv(this.addr,t),Pc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Nc(n,t))return;e.uniform4uiv(this.addr,t),Pc(n,t)}}function Zc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Cc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Cc):a=Sc,n.setTexture2D(t||a,i)}function Qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tc,i)}function $c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ec,i)}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wc,i)}function tl(e){switch(e){case 5126:return Ic;case 35664:return Lc;case 35665:return Rc;case 35666:return zc;case 35674:return Bc;case 35675:return Vc;case 35676:return Hc;case 5124:case 35670:return Uc;case 35667:case 35671:return Wc;case 35668:case 35672:return Gc;case 35669:case 35673:return Kc;case 5125:return qc;case 36294:return Jc;case 36295:return Yc;case 36296:return Xc;case 35678:case 36198:case 36298:case 36306:case 35682:return Zc;case 35679:case 36299:case 36307:return Qc;case 35680:case 36300:case 36308:case 36293:return $c;case 36289:case 36303:case 36311:case 36292:return el}}function nl(e,t){e.uniform1fv(this.addr,t)}function rl(e,t){let n=Mc(t,this.size,2);e.uniform2fv(this.addr,n)}function il(e,t){let n=Mc(t,this.size,3);e.uniform3fv(this.addr,n)}function al(e,t){let n=Mc(t,this.size,4);e.uniform4fv(this.addr,n)}function ol(e,t){let n=Mc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sl(e,t){let n=Mc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cl(e,t){let n=Mc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ll(e,t){e.uniform1iv(this.addr,t)}function ul(e,t){e.uniform2iv(this.addr,t)}function dl(e,t){e.uniform3iv(this.addr,t)}function fl(e,t){e.uniform4iv(this.addr,t)}function pl(e,t){e.uniform1uiv(this.addr,t)}function ml(e,t){e.uniform2uiv(this.addr,t)}function hl(e,t){e.uniform3uiv(this.addr,t)}function gl(e,t){e.uniform4uiv(this.addr,t)}function _l(e,t,n){let r=this.cache,i=t.length,a=Fc(n,i);Nc(r,a)||(e.uniform1iv(this.addr,a),Pc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Cc:Sc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vl(e,t,n){let r=this.cache,i=t.length,a=Fc(n,i);Nc(r,a)||(e.uniform1iv(this.addr,a),Pc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tc,a[e])}function yl(e,t,n){let r=this.cache,i=t.length,a=Fc(n,i);Nc(r,a)||(e.uniform1iv(this.addr,a),Pc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ec,a[e])}function bl(e,t,n){let r=this.cache,i=t.length,a=Fc(n,i);Nc(r,a)||(e.uniform1iv(this.addr,a),Pc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wc,a[e])}function xl(e){switch(e){case 5126:return nl;case 35664:return rl;case 35665:return il;case 35666:return al;case 35674:return ol;case 35675:return sl;case 35676:return cl;case 5124:case 35670:return ll;case 35667:case 35671:return ul;case 35668:case 35672:return dl;case 35669:case 35673:return fl;case 5125:return pl;case 36294:return ml;case 36295:return hl;case 36296:return gl;case 35678:case 36198:case 36298:case 36306:case 35682:return _l;case 35679:case 36299:case 36307:return vl;case 35680:case 36300:case 36308:case 36293:return yl;case 36289:case 36303:case 36311:case 36292:return bl}}var Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tl(t.type)}},Cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xl(t.type)}},wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function El(e,t){e.seq.push(t),e.map[t.id]=t}function Dl(e,t,n){let r=e.name,i=r.length;for(Tl.lastIndex=0;;){let a=Tl.exec(r),o=Tl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){El(n,l===void 0?new Sl(s,e,t):new Cl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wl(s),El(n,e)),n=e}}}var Ol=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Dl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function kl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Al=37297,jl=0;function Ml(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Nl=new dt;function Pl(e){gt._getMatrix(Nl,gt.workingColorSpace,e);let t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(gt.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case Re:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ml(e.getShaderSource(t),r)}return i}function Il(e,t){let n=Pl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Ll={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Rl(e,t){let n=Ll[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zl=new G;function Bl(){return gt.getLuminanceCoefficients(zl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zl.x.toFixed(4)}, ${zl.y.toFixed(4)}, ${zl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wl).join(`
`)}function Hl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ul(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wl(e){return e!==``}function Gl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ql=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(e){return e.replace(ql,Xl)}var Yl=new Map;function Xl(e,t){let n=Fs[t];if(n===void 0){let e=Yl.get(t);if(e!==void 0)n=Fs[e],H(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Jl(n)}var Zl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(e){return e.replace(Zl,$l)}function $l(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function eu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var tu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function nu(e){return tu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ru={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function iu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:ru[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var au={302:`ENVMAP_MODE_REFRACTION`};function ou(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:au[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var su={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:su[e.combine]||`ENVMAP_BLENDING_NONE`}function lu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function uu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=nu(n),l=iu(n),u=ou(n),d=cu(n),f=lu(n),p=Vl(n),m=Hl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Wl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Wl).join(`
`),_.length>0&&(_+=`
`)):(g=[eu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wl).join(`
`),_=[eu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Fs.tonemapping_pars_fragment,n.toneMapping===0?``:Rl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Fs.colorspace_pars_fragment,Il(`linearToOutputTexel`,n.outputColorSpace),Bl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wl).join(`
`)),o=Jl(o),o=Gl(o,n),o=Kl(o,n),s=Jl(s),s=Gl(s,n),s=Kl(s,n),o=Ql(o),s=Ql(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=kl(i,i.VERTEX_SHADER,y),S=kl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Fl(i,x,`vertex`),n=Fl(i,S,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ol(i,h),T=Ul(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Al)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var du=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=du++,this.code=e,this.usedTimes=0}};function mu(e){return e===1030||e===37490||e===36285}function hu(e,t,n,r,i,a){let o=new Ut,s=new fu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Is[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,R=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,he=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,xe=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,z=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapCubeUVHeight:S,aoMap:L,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&mu(i.normalMap.format),metalnessMap:R,roughnessMap:oe,anisotropy:se,anisotropyMap:me,clearcoat:ce,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:z,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:L&&m(i.aoMap.channel),lightMapUv:te&&m(i.lightMap.channel),bumpMapUv:ne&&m(i.bumpMap.channel),normalMapUv:re&&m(i.normalMap.channel),displacementMapUv:ie&&m(i.displacementMap.channel),emissiveMapUv:ae&&m(i.emissiveMap.channel),metalnessMapUv:R&&m(i.metalnessMap.channel),roughnessMapUv:oe&&m(i.roughnessMap.channel),anisotropyMapUv:me&&m(i.anisotropyMap.channel),clearcoatMapUv:he&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&m(i.sheenRoughnessMap.channel),specularMapUv:Se&&m(i.specularMap.channel),specularColorMapUv:Ce&&m(i.specularColorMap.channel),specularIntensityMapUv:we&&m(i.specularIntensityMap.channel),transmissionMapUv:Te&&m(i.transmissionMap.channel),thicknessMapUv:Ee&&m(i.thicknessMap.channel),alphaMapUv:Oe&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(F||Oe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&gt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&gt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Is[t];n=fo.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new uu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function gu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function _u(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||_u),r.length>1&&r.sort(t||vu),i.length>1&&i.sort(t||vu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function bu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new yu,e.set(t,[i])):n>=r.length?(i=new yu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Su(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Cu=0;function wu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Tu(e){let t=new xu,n=Su(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Mt,o=new Mt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(wu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Cu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Eu(e){let t=new Tu(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Du(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Eu(e),t.set(n,[a])):r>=i.length?(a=new Eu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ou=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ku=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Au=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ju=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Mu=new Mt,Nu=new G,Pu=new G;function Fu(e,t,n){let r=new hi,a=new W,o=new W,c=new Dt,l=new bo,u=new xo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ho({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Ou,fragmentShader:ku}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new ur;y.setAttribute(`position`,new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $r(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new kt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ti(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new fc(a.x),p.map.depthTexture=new Ei(a.x,h)):(p.map=new kt(a.x,a.y),p.map.depthTexture=new Ti(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Nu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Nu),Pu.copy(e.position),Pu.add(Au[t]),e.up.copy(ju[t]),e.lookAt(Pu),e.updateMatrixWorld(),n.makeTranslation(-Nu.x,-Nu.y,-Nu.z),Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new kt(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Iu(e,t){function n(){let t=!1,n=new Dt,r=null,i=new Dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Dt().fromArray(L),re=new Dt().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),R(e.CULL_FACE),fe(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?oe(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ve(t){t?R(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function be(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function xe(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function z(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function B(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function Ne(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function V(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Pe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:z,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:V,uniformBlockBinding:Pe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:B,viewport:Ne,reset:Fe}}function Lu(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):We(`canvas`)}function T(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function O(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Le:gt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),F(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function P(e){let t=e.target;t.removeEventListener(`dispose`,P),ee(t)}function F(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&I(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function I(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ee(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let L=0;function te(){L=0}function ne(){return L}function re(e){L=e}function ie(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e}function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function R(t,n){let r=f.get(t);if(t.isVideoTexture&&z(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ge(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function se(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ce(t,n){let r=f.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let le={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,le[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,le[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,le[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ue[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ue[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,de[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=me(r.start,n.width,4),c=me(t.start,n.width,4);r.start<=i+1&&s===c&&me(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ge(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=pe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=gt.getPrimaries(gt.workingColorSpace),r=n.colorSpace===``?null:gt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=Ae(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=A(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);fe(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=j(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&he(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=js(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=js(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=je(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&O(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r){if(n.image.length!==6)return;let i=pe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=gt.getPrimaries(gt.workingColorSpace),s=n.colorSpace===``?null:gt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ae(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=A(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);fe(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=je(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&O(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ve(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=A(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Oe(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,(!a.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,N)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),fe(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else R(n.depthTexture,0);let o=a.__webglTexture,s=Oe(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)be(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?be(n.__webglFramebuffer[0],t,0):be(n.__webglFramebuffer,t,0)}}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ye(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){let i=f.get(t);n!==void 0&&ve(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&xe(t)}function Ce(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,P);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&ke(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=A(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),fe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ve(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ve(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&O(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),fe(s,i),ve(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&O(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),fe(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ve(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ve(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&O(a),d.unbindTexture()}t.depthBuffer&&xe(t)}function we(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let Te=[],Ee=[];function De(t){if(t.samples>0){if(ke(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Te.length=0,Ee.length=0,Te.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(Te.push(o),Ee.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function z(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ie,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=re,this.setTexture2D=R,this.setTexture2DArray=oe,this.setTexture3D=se,this.setTextureCube=ce,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ke,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Ru(e,t){function n(n,r=``){let i,a=gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var zu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bu=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Di(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ho({vertexShader:zu,fragmentShader:Bu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $r(new $a(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Vu,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new W,k=null,A=null,j=new ss;j.viewport=new Dt;let M=new ss;M.viewport=new Dt;let N=[j,M],P=new ms,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ln,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ln,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ln,C[e]=t),t.getHandSpace()};function ee(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new kt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Ti(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new kt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ne=new G,re=new G;function ie(e,t,n){ne.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=ne.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ae(P,i);for(let e=0;e<a.length;e++)ae(a[e],i);a.length===2?ie(P,j,M):P.projectionMatrix.copy(j.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),R(e,P,i)};function R(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new ss,o.layers.enable(n),o.viewport=new Dt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Di,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ce=new Ns;ce.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Uu=new Mt,Wu=new dt;Wu.set(-1,0,0,0,1,0,0,0,1);function Gu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,uo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Uu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Wu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ku(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return U(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var qu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ju=null;function Yu(){return Ju===null&&(Ju=new ni(qu,16,16,A,_),Ju.name=`DFG_LUT`,Ju.minFilter=s,Ju.magFilter=s,Ju.wrapS=n,Ju.wrapT=n,Ju.generateMipmaps=!1,Ju.needsUpdate=!0),Ju}var Xu=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D=new G,O=null,A=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=Fe;let ie=0,ae=0,R=null,oe=-1,se=null,ce=new Dt,le=new Dt,ue=null,de=new K(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Dt(0,0,pe,me),ye=new Dt(0,0,pe,me),be=!1,xe=new hi,Se=!1,Ce=!1,we=new Mt,Te=new G,Ee=new Dt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return R===null?he:1}let z=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,B,Ne,V,Pe,Ie,Le,Re,ze,Be,He,Ue,We,Ke,Je,Ye,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),z===null){let t=`webgl2`;if(z=Ae(t,e),z===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),U(`WebGLRenderer: `+e.message),e}function rt(){je=new mc(z),je.init(),et=new Ru(z,je),Me=new Us(z,je,e,et),B=new Iu(z,je),Me.reversedDepthBuffer&&m&&B.buffers.depth.setReversed(!0),te=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),Ne=new _c(z),V=new gu,Pe=new Lu(z,je,B,V,Me,et,Ne),Ie=new pc(I),Le=new Ps(z),tt=new Vs(z,Le),Re=new hc(z,Le,Ne,tt),ze=new yc(z,Re,Le,tt,Ne),Ze=new vc(z,Me,Pe),Ke=new Ws(V),Be=new hu(I,Ie,je,Me,tt,Ke),He=new Gu(I,V),Ue=new bu,We=new Du(je),Ye=new Bs(I,Ie,B,ze,x,s),Je=new Fu(I,ze,Me),nt=new Ku(z,Ne,Me,B),Qe=new Hs(z,je,Ne),$e=new gc(z,je,Ne),Ne.programs=Be.programs,I.capabilities=Me,I.extensions=je,I.properties=V,I.renderLists=Ue,I.shadowMap=Je,I.state=B,I.info=Ne}S!==1009&&(F=new xc(S,t.width,t.height,o,r,i));let it=new Hu(I,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){it.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(he).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(he).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=C.has(t)}if(e){let e=R.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ye.dispose(),Ue.dispose(),We.dispose(),V.dispose(),Ie.dispose(),ze.dispose(),tt.dispose(),nt.dispose(),Be.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,pt),it.removeEventListener(`sessionend`,mt),ht.stop()};function at(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),ee=!0}function ot(){qe(`WebGLRenderer: Context Restored.`),ee=!1;let e=Ne.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;rt(),Ne.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function st(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function W(e){let t=e.target;t.removeEventListener(`dispose`,W),ct(t)}function ct(e){lt(e),V.remove(e)}function lt(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Le.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ke()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Se===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),A=We.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),Ce=this.localClippingEnabled,Se=Ke.init(this.clippingPlanes,Ce),Se===!0&&Ke.setGlobalState(this.clippingPlanes,t),L!==null&&Je.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),A=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Ns;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,it.setAnimationLoop(e),e===null?ht.stop():ht.start()},it.addEventListener(`sessionstart`,pt),it.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;L!==null&&L.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=F!==null&&(R===null||n)&&F.begin(I,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,R),A=We.get(e,P.length),A.init(t),A.state.textureUnits=Pe.getTextureUnits(),P.push(A),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),xe.setFromProjectionMatrix(we,Ve,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ke.init(this.clippingPlanes,Ce),O=Ue.get(e,N.length),O.init(),N.push(O),it.enabled===!0&&it.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,I.sortObjects)}_t(e,t,0,I.sortObjects),O.finish(),L!==null&&L.updateLights(A.state.lightsArray),I.sortObjects===!0&&O.sort(ge,_e),Oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Oe&&Ye.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ke.beginShadows();let i=A.state.shadowsArray;if(Je.render(i,e,t),Se===!0&&Ke.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Oe&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(O,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Oe&&Ye.render(e),vt(O,e,t)}R!==null&&ae===0&&(Pe.updateMultisampleRenderTarget(R),Pe.updateRenderTargetMipmap(R)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),tt.resetDefaultState(),oe=-1,se=null,P.pop(),P.length>0?(A=P[P.length-1],Pe.setTextureUnits(A.state.textureUnits),Se===!0&&Ke.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,L!==null&&L.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)A.pushLightProbeGrid(e);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(xe)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ze.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(xe))){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Se===!0&&Ke.setGlobalState(I.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new kt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(de),fe=I.getClearAlpha(),fe<1&&I.setClearColor(16777215,.5),I.clear(),Oe&&Ye.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Se===!0&&Ke.setGlobalState(I.clippingPlanes,r),bt(e,n,r),Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(de,fe),p!==void 0&&(r.viewport=p),I.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function St(e,t,n){t.isScene!==!0&&(t=De);let r=V.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,W),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Be.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),wt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=A.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ol.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Et(e,t,n,r,i){t.isScene!==!0&&(t=De),Pe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?I.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=A.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===oe;Ke.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=A.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=St(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(B.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==oe&&(oe=r.id,C=!0),v.needsLights){let e=Tt(A.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(z,`projectionMatrix`,e.projectionMatrix),T.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(z,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&T.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Pe),y.state.directionalShadowMap.length>0&&T.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Pe),y.state.spotShadowMap.length>0&&T.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Pe),y.state.pointShadowMap.length>0&&T.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Pe)),i.isSkinnedMesh){T.setOptional(z,i,`bindMatrix`),T.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(z,`boneTexture`,e.boneTexture,Pe))}i.isBatchedMesh&&(T.setOptional(z,i,`batchingTexture`),T.setValue(z,`batchingTexture`,i._matricesTexture,Pe),T.setOptional(z,i,`batchingIdTexture`),T.setValue(z,`batchingIdTexture`,i._indirectTexture,Pe),T.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(z,`batchingColorTexture`,i._colorsTexture,Pe));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Ze.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Yu()),C){if(T.setValue(z,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Ot(E,w),a&&r.fog===!0&&He.refreshFogUniforms(E,a),He.refreshMaterialUniforms(E,r,he,me,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Ol.upload(z,Ct(v),E,Pe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ol.upload(z,Ct(v),E,Pe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(z,`center`,i.center),T.setValue(z,`modelViewMatrix`,i.modelViewMatrix),T.setValue(z,`normalMatrix`,i.normalMatrix),T.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,x),nt.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),oe=-1;return}if(o.__webglFramebuffer===void 0)Pe.setupRenderTarget(e);else if(o.__hasExternalTextures)Pe.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Pe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Pe.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=te),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function jt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=R===null?null:V.get(R).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=R===null?null:V.get(R).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Xe(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Pe.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Pe.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Pe.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Pe.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,ne),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&Pe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Pe.setTextureCube(e,0):e.isData3DTexture?Pe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Pe.setTexture2DArray(e,0):Pe.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,B.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}},Zu=new G;function Qu(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Zu.copy(t),Zu[r]=0,Zu.normalize();let l=.5*o/(o+s),u=1-Zu.angleTo(e)/c;return Math.sign(Zu[n])===1?u*l:s/(o+s)+l+l*(1-u)}var $u=class e extends Oi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Qu(m,c,`z`,`y`,i,n),f[a+1]=1-Qu(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Qu(m,c,`z`,`y`,i,n),f[a+1]=1-Qu(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Qu(m,c,`x`,`z`,i,e),f[a+1]=Qu(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Qu(m,c,`x`,`z`,i,e),f[a+1]=1-Qu(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Qu(m,c,`x`,`y`,i,e),f[a+1]=1-Qu(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Qu(m,c,`x`,`y`,i,e),f[a+1]=1-Qu(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},J={cream:`#fff3cf`,blue:`#8fb0cc`,steel:`#6f93b4`,ink:`#22343a`,orange:`#f59a3e`,cheek:`#f7a27c`,bag:`#b9743c`,gold:`#f2b632`,coral:`#ee7c62`,leaf:`#86bd62`,leaf2:`#5e9d57`,teal:`#2f7f92`,sky:`#9fd8ea`,roof:`#4c6377`,wall:`#fdf1da`,wood:`#b98352`,pink:`#f6b6b0`,violet:`#8d86c9`},ed=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),td=(e,t,n)=>e+(t-e)*n,nd=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},rd={},id=(e,t={})=>{let n=e+JSON.stringify(t);return rd[n]||(rd[n]=new vo({color:e,roughness:.72,sheen:.5,sheenRoughness:.6,sheenColor:new K(`#fff3dd`),...t}))},ad=(e,t,n=[0,0,0],r,i)=>{let a=new $r(e,typeof t==`string`?id(t,i):t);return a.position.set(...n),r&&(Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r)),a.castShadow=a.receiveShadow=!0,a},Y=(...e)=>{let t=new sn;return t.add(...e.flat().filter(Boolean)),t},od=new ro(1,40,28),sd=new ji(1,1,1,72),cd=new Za(1,5),X=(e,t,n,r)=>ad(od,e,t,n,r),Z=(e,t,n,r,i)=>ad(sd,e,t,[n,r,n],i),Q=(e,t,[n,r,i],a=.06,o)=>ad(new $u(n,r,i,4,Math.min(a,n/2.1,r/2.1,i/2.1)),e,t,void 0,o),ld=(e,t,n,r,i)=>ad(new ki(n,r,8,20),e,t,void 0,i),ud=(e,t,n,r)=>ad(new ao(new Ui(e.map(e=>new G(...e))),40,t,10),n,void 0,void 0,r);function dd(){let e=Y(ad(new Qa([[0,0],[.42,.02],[.6,.16],[.64,.4],[.56,.78],[.42,1.08],[.3,1.2],[0,1.24]].map(e=>new W(...e)).reduce((e,t,n,r)=>{if(!n)return[t];for(let i=1;i<=6;i++)e.push(r[n-1].clone().lerp(t,i/6));return e},[]),48),J.cream,[0,.62,0]));e.children[0].geometry=new Qa(new oa([[.001,0],[.4,.02],[.6,.17],[.63,.42],[.55,.8],[.41,1.08],[.28,1.2],[.001,1.24]].map(e=>new W(...e))).getPoints(40),48);let t=ad(new io(.62,.045,10,60),J.bag,[0,1.3,0],[1,1.02,.98]);t.rotation.set(0,0,0),t.rotation.x=Math.PI/2,t.rotation.y=.82,e.add(t);let n=Y(Q(J.bag,[0,0,0],[.52,.42,.22],.1),Q(`#a2622f`,[0,.1,.07],[.54,.25,.16],.08),Q(J.gold,[0,-.03,.16],[.09,.1,.04],.02));n.position.set(-.55,.86,.34),n.rotation.y=-.5,e.add(n);let r=Z(J.steel,[0,1.88,0],.17,.16);e.add(r);let i=new sn,a=[.98,.84,.86];i.position.y=1.94;let o=new sn;o.position.y=.72,i.add(o),o.add(X(J.cream,[0,0,0],a));let s=(e,t,n=1)=>{let r=Math.sqrt(Math.max(0,1-(e/a[0])**2-(t/a[1])**2))*a[2];return[e*n,t*n,r*n]},c=[-1,1].map(e=>{let t=Y(X(J.ink,[0,0,0],[.105,.15,.06],{roughness:.15}),X(`#ffffff`,[.03,.06,.052],.034,{emissive:`#ffffff`,emissiveIntensity:.6}));return t.position.set(...s(e*.34,-.02)),t.rotation.y=e*.36,o.add(t),t});[-1,1].forEach(e=>{let t=X(J.cheek,s(e*.54,-.27,.985),[.135,.1,.04]);t.rotation.y=e*.62,t.castShadow=!1,o.add(t)});let l=ad(new io(.12,.021,10,24,Math.PI),J.ink,s(0,-.2,1));l.rotation.z=Math.PI,l.rotation.x=.2,l.castShadow=!1;let u=Y(ad(new ro(1,28,20,0,Math.PI*2,Math.PI/2,Math.PI/2),`#7a2f2b`,[0,0,0],[.17,.2,.05]),X(`#f08b80`,[0,-.12,.022],[.09,.05,.035]));u.position.set(...s(0,-.18,1)),u.rotation.x=.2;let d=X(`#7a2f2b`,s(0,-.27,1),[.06,.075,.03]);o.add(l,u,d),[-1,1].forEach(e=>{let t=Z(J.cream,[e*.96,-.02,0],.2,.16);t.rotation.z=Math.PI/2;let n=Z(J.blue,[e*1.03,-.02,0],.11,.08);n.rotation.z=Math.PI/2,o.add(t,n)});let f=Y(Z(J.steel,[0,.17,0],.026,.36),X(J.orange,[0,.42,0],.125,{emissive:J.orange,emissiveIntensity:.35}));f.position.y=.8,o.add(f);let p=e=>{let t=Y(X(J.steel,[0,0,0],.13),ld(J.blue,[0,-.25,0],.1,.22)),n=Y(X(J.steel,[0,0,0],.105),ld(J.blue,[0,-.22,0],.09,.2),X(J.steel,[0,-.42,0],.11),...[-1,0,1].map(e=>{let t=ld(J.steel,[e*.07,-.55,.02],.042,.09);return t.rotation.z=e*.28,t}));return n.position.y=-.48,t.add(n),t.position.set(e*.5,1.6,.02),t.userData.low=n,t},m=p(-1),h=p(1);e.add(m,h,i);let g=e=>{let t=Y(ld(J.blue,[0,-.2,0],.115,.2),X(J.steel,[0,-.02,0],.13),X(J.cream,[0,-.47,.09],[.21,.15,.29]));return t.position.set(e*.27,.64,0),t},_=g(-1),v=g(1),y=Y(e,_,v);return y.pose=(t,n={})=>{let r={tilt:0,nod:0,turn:0,bob:.5,l:.25,lx:0,le:.25,r:.25,rx:0,re:.25,lea:0,rea:0,mouth:`smile`,look:[0,0],blink:1,walk:0,sq:0,lean:0,...n},a=Math.sin(t*Math.PI*4)*.5+.5,p=r.sq+a*.045*r.bob;e.scale.set(1+p*.6,1-p,1+p*.6),e.position.y=0,e.rotation.z=r.lean,i.rotation.set(r.nod,r.turn,r.tilt),o.scale.set(1+p*.35,1-p*.4,1+p*.35),f.rotation.z=Math.sin(t*9)*.1*r.bob-r.tilt*.7,m.rotation.set(r.lx,0,-r.l),m.userData.low.rotation.set(-r.lea,0,-r.le),h.rotation.set(r.rx,0,r.r),h.userData.low.rotation.set(-r.rea,0,r.re);let g=r.blink===1?1-Math.max(0,1-Math.abs((t+.3)%2.7-1.3)*14)*.93:r.blink;c.forEach((e,t)=>{e.scale.set(1,g,1);let n=t?1:-1;e.position.set(...s(n*.34+r.look[0]*.07,-.02+r.look[1]*.07))}),l.visible=r.mouth===`smile`,u.visible=r.mouth===`open`,d.visible=r.mouth===`oh`;let y=Math.sin(t*Math.PI*4*1)*r.walk;_.rotation.x=y,v.rotation.x=-y},y.head=i,y.hand=h.userData.low,y.pose(0),y}function fd(){let e=`#f0a451`,t=new sn,n=Y(X(e,[0,.55,0],[.5,.62,.46]),X(`#fff3df`,[0,.5,.2],[.33,.46,.32]));t.add(X(e,[0,0,0],[.6,.5,.5]),X(`#fff3df`,[0,-.16,.33],[.27,.19,.2]),X(`#e2766a`,[0,-.08,.535],[.055,.04,.04]));let r=[-1,1].map(n=>{let r=Y(ad(new Mi(.2,.36,4),e),ad(new Mi(.11,.22,4),J.pink,[0,-.02,.07]));return r.position.set(n*.36,.46,0),r.rotation.z=-n*.3,t.add(r),r}),i=[-1,1].map(e=>{let n=Y(X(J.ink,[0,0,0],[.075,.1,.04],{roughness:.15}),X(`#fff`,[.02,.04,.035],.026,{emissive:`#fff`,emissiveIntensity:.6}));return n.position.set(e*.24,.06,.455),n.rotation.y=e*.4,t.add(n),n});[-1,1].forEach(e=>[0,1].forEach(n=>{let r=Z(`#8a5a34`,[e*.5,-.15-n*.09,.36],.009,.36);r.rotation.z=Math.PI/2+e*(n?.18:-.08),r.castShadow=!1,t.add(r)})),[-1,0,1].forEach(e=>t.add(Q(`#c9772f`,[e*.15,.4-Math.abs(e)*.04,.3],[.055,.2,.12],.025)));let a=Y([-1,1].map(e=>{let t=ad(new io(.055,.013,8,16,Math.PI),J.ink,[e*.055,-.16,.535]);return t.rotation.z=Math.PI,t})),o=X(`#8b3b34`,[0,-.2,.51],[.08,.09,.04]);t.add(a,o),t.position.y=1.35;let s=ud([[0,.2,-.3],[.5,.15,-.45],[.78,.5,-.35],[.7,.95,-.3]],.085,e),c=Y(n,t,s,X(`#fff3df`,[-.2,.12,.4],[.15,.11,.18]),X(`#fff3df`,[.2,.12,.4],[.15,.11,.18]));return c.pose=(e,n={})=>{t.rotation.set(n.nod||0,n.turn||0,n.tilt||0),s.rotation.y=Math.sin(e*5)*.22,o.visible=!!n.open,a.visible=!n.open;let c=n.blink??1;i.forEach(e=>e.scale.set(1,c,1)),r.forEach((t,n)=>{t.rotation.x=Math.sin(e*9+n)*.05})},c.pose(0),c}function pd(e=0){let t=[`#fbd7b5`,`#e9b48c`,`#f7cfa8`,`#c98f66`][e%4],n=[`#4a352b`,`#2f2a2a`,`#7a4a2c`,`#332c3d`][e%4],r=[J.coral,J.teal,J.gold,J.violet,J.leaf][e%5],i=new sn;i.position.y=1.36,i.add(X(t,[0,0,0],.46),ad(new ro(.5,32,20,0,Math.PI*2,0,Math.PI*.5),n,[0,.03,-.045])),e%2?i.add(X(n,[-.46,.1,-.12],.17),X(n,[.46,.1,-.12],.17)):e%4==0&&i.add(X(n,[.08,.5,0],[.16,.1,.16])),[-1,1].forEach(e=>{i.add(X(J.ink,[e*.165,-.03,.425],[.047,.066,.03],{roughness:.2}),X(J.cheek,[e*.28,-.15,.35],[.07,.05,.03]))});let a=ad(new io(.075,.015,8,18,Math.PI),J.ink,[0,-.13,.44]);a.rotation.z=Math.PI,i.add(a);let o=[-1,1].map(e=>{let n=Y(ld(r,[0,-.19,0],.085,.24),X(t,[0,-.39,0],.095));return n.position.set(e*.32,.86,0),n}),s=Y(ad(new ji(.22,.42,.72,32),r,[0,.56,0]),X(r,[0,.92,0],[.22,.12,.22]),X(`#6b4c3a`,[-.17,.1,.06],[.14,.1,.2]),X(`#6b4c3a`,[.17,.1,.06],[.14,.1,.2]),i,o);return s.pose=(e,t={})=>{i.rotation.set(t.nod||0,t.turn||0,t.tilt||0),o[0].rotation.z=-(t.l??.4),o[1].rotation.z=t.r??.4,o[0].rotation.x=t.lx||0,o[1].rotation.x=t.rx||0},s.pose(0),s}function md(e,t,n,r,i=!0){let a=e/2,o=new ua;o.moveTo(-a,.1),o.quadraticCurveTo(-a*.5,n*.28,0,n),o.quadraticCurveTo(a*.5,n*.28,a,.1),o.lineTo(a,-.04),o.quadraticCurveTo(a*.5,n*.28-.22,0,n-.22),o.quadraticCurveTo(-a*.5,n*.28-.22,-a,-.04);let s=Y(ad(new Ja(o,{depth:t,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:18}),r,[0,0,-t/2])),c=a*.8,l=new ua;if(l.moveTo(-c,-.12),l.lineTo(-c,n*.1),l.quadraticCurveTo(-c*.5,n*.3-.1,0,n-.1),l.quadraticCurveTo(c*.5,n*.3-.1,c,n*.1),l.lineTo(c,-.12),s.add(ad(new Ja(l,{depth:t-.75,bevelEnabled:!1,curveSegments:16}),J.wall,[0,0,-(t-.75)/2])),i){let e=Math.round(t/.3);[-1,1].forEach(i=>{let o=new di(new ao(new aa(new G(i*(a+.02),.12,0),new G(i*a*.5,n*.28+.03,0),new G(0,n+.02,0)),14,.06,8),id(r),e+1);for(let n=0;n<=e;n++)o.setMatrixAt(n,new Mt().makeTranslation(0,0,-t/2+t*n/e));o.castShadow=o.receiveShadow=!0,s.add(o)})}let u=ld(new K(r).multiplyScalar(.8).getStyle(),[0,n+.05,0],.1,t+.1);return u.rotation.x=Math.PI/2,s.add(u),s}var hd=(e,t,n,r=.5,i=.5,a=0)=>{let o=Y(Q(J.wood,[0,0,0],[r+.12,i+.12,.08],.03),Q(`#ffe9a8`,[0,0,.03],[r,i,.06],.02,{emissive:`#ffd766`,emissiveIntensity:.45}),Q(J.wood,[0,0,.06],[.045,i,.04],.01),Q(J.wood,[0,0,.06],[r,.045,.04],.01));return o.position.set(e,t,n),o.rotation.y=a,o},gd=(e,t,n,r=.62,i=.8)=>{let a=new ua;return a.moveTo(-r/2,0),a.lineTo(-r/2,i),a.absarc(0,i,r/2,Math.PI,0,!0),a.lineTo(r/2,0),Y(ad(new Ja(a,{depth:.1,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),e,[t,.02,n]),X(J.gold,[t+r*.3,i*.62,n+.15],.045))},_d=(e,t,n,r=J.wall)=>[Q(r,[0,t/2,0],[e,t,n],.06),Q(`#a9a08f`,[0,.08,0],[e+.16,.2,n+.16],.06),...[-1,1].flatMap(r=>[-1,1].map(i=>Q(J.wood,[r*e/2,t/2,i*n/2],[.12,t,.12],.03)))],vd={post(){let e=md(3.2,2.7,1.05,J.roof);e.position.y=1.5;let t=Y(Z(J.wood,[0,.3,0],.06,.6),Q(J.gold,[0,.78,0],[.42,.5,.36],.1),Q(`#8a6518`,[0,.86,.17],[.26,.05,.05],.01));return t.position.set(1.25,0,1.5),Y(_d(2.5,1.55,2),gd(`#4f9bb5`,-.5,1),hd(.58,.85,1.02,.66,.6),t,e)},learn(){let e=`#5fa37c`,t=[Q(`#d9f1ea`,[0,.8,0],[2.4,1.5,1.9],.04,{transparent:!0,opacity:.5,roughness:.1}),Q(`#a9a08f`,[0,.08,0],[2.6,.2,2.1],.06)];for(let n=0;n<6;n++)t.push(Q(e,[-1.2+n*.48,.8,.96],[.08,1.55,.08],.02));for(let n=0;n<3;n++)t.push(Q(e,[0,.2+n*.66,.96],[2.48,.08,.08],.02));[-1,1].forEach(n=>[-1,0,1].forEach(r=>t.push(Q(e,[n*1.2,.8,r*.9],[.08,1.55,.08],.02)))),[-.7,0,.7].forEach((e,n)=>t.push(X([J.coral,J.leaf,J.gold][n],[e,.42,.3],.24)));let n=md(3,2.5,.9,J.roof);return n.position.y=1.52,Y(t,n)},art(){let e=md(2.9,2.4,1.1,`#9fcbd9`,!0);e.position.y=1.5;let t=Y(Q(J.wood,[-.25,.5,0],[.06,1.1,.06],.02),Q(J.wood,[.25,.5,0],[.06,1.1,.06],.02),Q(`#fff`,[0,.75,.06],[.7,.56,.05],.02),X(J.coral,[-.12,.8,.09],[.13,.13,.02]),X(J.gold,[.12,.7,.09],[.12,.12,.02]),X(J.teal,[.02,.62,.1],[.1,.07,.02]));return t.position.set(1.4,0,1.35),t.rotation.y=-.3,Y(_d(2.3,1.55,1.8),gd(J.coral,0,.9,.8,.75),hd(-.8,.9,.92,.4,.5),hd(.8,.9,.92,.4,.5),e,t)},secret(){let e=md(2.7,2.3,1.15,J.roof);e.position.y=1.35;let t=Y(Z(J.wood,[0,0,0],.58,.12),Z(`#8a5c37`,[0,.05,0],.48,.1),X(J.gold,[.28,.12,0],.07));return t.rotation.x=Math.PI/2,t.position.set(0,.68,.86),Y(_d(2,1.4,1.7),t,e)},study(){let e=md(3.4,2.5,.95,J.roof);e.position.y=1.75;let t=[];for(let e=0;e<11;e++)t.push(Q([J.coral,J.teal,J.gold,J.leaf,J.violet][e%5],[-.62+e*.125,.95+nd(e)*.03,.82],[.1,.42+nd(e)*.12,.2],.015));return Y(_d(2.4,1.5,1.5).map(e=>(e.position.y+=.2,e)),Q(J.wood,[0,.2,.5],[2.9,.12,2],.03),Q(`#7e5636`,[0,.7,.78],[1.6,.06,.26],.02),t,[-1.3,1.3].map(e=>Z(J.wood,[e,1,1.35],.06,1.6)),e)},rest(){let e=md(1.9,1.6,.75,J.roof);e.position.set(.7,1.05,-.2);let t=Y(_d(1.35,1.1,1.1),gd(J.pink,0,.55,.42,.5));t.position.set(.7,0,-.2);let n=Y(ud([[0,0,0],[.1,.8,0],[-.05,1.6,0],[0,2.2,0]],.16,`#8d6a48`));for(let e=0;e<34;e++){let t=e*2.4,r=.3+nd(e)*.95;n.add(ud([[Math.cos(t)*r*.3,2.4+nd(e+9)*.3,Math.sin(t)*r*.3],[Math.cos(t)*r,2.35,Math.sin(t)*r],[Math.cos(t)*r*1.15,1.5,Math.sin(t)*r*1.15],[Math.cos(t)*r*1.12,.7+nd(e+4)*.4,Math.sin(t)*r*1.12]],.085,e%2?`#a9cf74`:`#8fbd63`))}return n.position.set(-1,0,-.3),Y(t,e,n,X(`#7cc7dd`,[-.35,.02,1.05],[1.05,.05,.6],{roughness:.08}),X(`#a9a08f`,[.75,.06,1.2],.16),X(`#a9a08f`,[-1.4,.06,1.2],.2))},plaza(){let e=[Z(`#cdbfa6`,[0,.12,0],1.45,.24)];for(let t=0;t<6;t++){let n=t/6*Math.PI*2+.52;e.push(Z(`#c0603f`,[Math.cos(n)*1.12,.98,Math.sin(n)*1.12],.085,1.6))}let t=[];for(let e=0;e<=14;e++){let n=e/14;t.push(new W(1.75*(1-n)**1+.02,1.15*n**1.7+(n<.15?(.15-n)*.6:0)))}return Y(e,ad(new Qa(t,6),id(J.roof,{side:2,flatShading:!0}),[0,1.72,0]),X(J.gold,[0,2.98,0],.14))}};function yd(e=0,t=1){let n=[J.leaf,J.leaf2,`#a5cc6b`,`#f0b254`][e%4],r=Y(Z(`#96704b`,[0,.45,0],.11,.95));return[[0,1.25,0,.58],[.38,1,.1,.4],[-.36,1.02,-.08,.42],[.05,1.65,0,.4]].forEach(([e,t,i,a])=>r.add(ad(cd,n,[e,t,i],a))),r.scale.setScalar(t*(.85+nd(e+3)*.35)),r}function bd(e=0){let t={emissive:`#ffffff`,emissiveIntensity:.5},n=Y(X(`#fff`,[0,0,0],[1,.55,.6],t),X(`#fff`,[.75,-.08,.05],[.65,.4,.45],t),X(`#fff`,[-.75,-.1,0],[.7,.42,.5],t),X(`#fff`,[.2,.32,0],[.55,.45,.45],t));return n.traverse(e=>{e.castShadow=!1}),n.scale.setScalar(.8+nd(e)*.7),n}function xd(e=`#fffaf0`){let t=new ua;t.moveTo(-.33,.22),t.lineTo(0,-.05),t.lineTo(.33,.22);let n=ad(new Ja(t,{depth:.015,bevelEnabled:!1}),`#eadfc4`,[0,0,.03]);return Y(Q(e,[0,0,0],[.7,.48,.06],.03),n,X(J.coral,[0,-.03,.05],[.065,.065,.025]))}function Sd(e=`#e2523f`){let t=[];for(let e=0;e<=24;e++){let n=e/24*Math.PI;t.push(new W(Math.sin(n)*(.42+.06*Math.cos(n))+.001,-Math.cos(n)*.4+(n>2.6?-(n-2.6)*.28:0)))}let n=Z(`#7b5333`,[.02,.38,0],.025,.22);return n.rotation.z=-.2,Y(ad(new Qa(t,40),e,void 0,void 0,{roughness:.3,clearcoat:.6}),n,X(J.leaf2,[.15,.43,0],[.14,.03,.07]))}function Cd(){return Y(X(`#e8432f`,[0,0,0],[.46,.38,.46],{roughness:.25,clearcoat:.7}),[0,1,2,3,4].map(e=>{let t=X(J.leaf2,[Math.cos(e*1.257)*.15,.36,Math.sin(e*1.257)*.15],[.16,.025,.05]);return t.rotation.y=-e*1.257,t}))}function wd(e,t,n=`#ffffff`){let r=new ho({side:1,depthWrite:!1,uniforms:{t:{value:0},a:{value:new K(e)},b:{value:new K(t)},c:{value:new K(n)}},vertexShader:`varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;uniform float t;uniform vec3 a,b,c;float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 v){float s=0.,q=.5;for(int i=0;i<5;i++){s+=q*n(v);v=v*2.03+7.;q*=.5;}return s;}
    void main(){float y=clamp(p.y*1.25+.12,0.,1.);vec2 u=vec2(atan(p.x,-p.z)*2.2,p.y*4.);float f=fb(u*1.6+vec2(t*.05,0.));vec3 k=mix(b,a,smoothstep(0.,.85,y+(f-.5)*.25));k=mix(k,c,smoothstep(.56,.8,fb(u+vec2(t*.04,3.)))*.45*smoothstep(0.,.2,p.y));gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),i=new $r(new ro(90,40,24),r);return i.userData.t=r.uniforms.t,i}function Td(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ur,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ed(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ed(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ed(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Yn(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Dd(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}var Od={red:[`빨간 사과`,`빨강`,`막대`,`큼`,1,`red`],red2:[`빨간 사과`,`빨강`,`막대`,`큼`,1,`red`],green:[`초록 사과`,`초록`,`막대`,`큼`,1,`green`],yellow:[`꼭지 떨어진 노란 사과`,`노랑`,`없음`,`큼`,1,`yellow`],fallen:[`꼭지 떨어진 빨간 사과`,`빨강`,`없음`,`큼`,1,`red`],tomato:[`토마토`,`빨강`,`별`,`큼`,0,`tomato`],persimmon:[`감`,`주황`,`네모`,`큼`,0,`persimmon`],cherry:[`체리`,`빨강`,`막대`,`작음`,0,`cherry`]},kd=[[`색이 빨강이어야`,1,`빨강`],[`꼭지가 막대 모양이어야`,2,`막대`],[`주먹만큼 커야`,3,`큼`]],Ad=[[5,`연못가`,`바이올린`],[5,`연못가`,`축구`],[6,`연못가`,`피리`],[4,`연못가`,`그림`],[5,`언덕`,`바이올린`],[6,`언덕`,`바이올린`],[4,`언덕`,`축구`],[5,`언덕`,`그림`],[6,`정자 앞`,`축구`],[4,`정자 앞`,`피리`],[5,`정자 앞`,`피리`],[6,`정자 앞`,`그림`]],jd=[`고양이`,`축구`,`우주`,`요리`,`음악`,`마을 옛이야기`],Md={FRUIT:Od,RULES:kd,KIDS:Ad,TOPIC:jd,CART:[`red`,`green`,`yellow`,`fallen`,`tomato`,`persimmon`,`cherry`],byRule:(e,t)=>e.length>0&&e.every(e=>Od[t][kd[e][1]]===kd[e][2]),like:(e,t)=>{let n=Od[t],r=e.map(([e])=>[1,2,3].filter(t=>Od[e][t]===n[t]).length),i=Math.max(...r);return e.filter((e,t)=>r[t]===i)},byLook:(e,t)=>{let n=Md.like(e,t),r=n.filter(e=>e[1]).length;return r>n.length-r},DAYS:[`금요일`,`토요일`,`일요일`,`월요일`],CAN:{book:[1,2,3],potato:[2],mail:[0,3],leaf:[0,1,2,3]},left:e=>Ad.map(([t,n,r])=>(e.g===`raw`?t===5:e.g!==`wide`||t>=5)&&(e.t!==`raw`||n===`연못가`)&&(e.m===`raw`?r===`바이올린`:e.m!==`wide`||[`바이올린`,`피리`].includes(r))),win:(e,t,n)=>{let r=e=>{let t=Math.sin((n*7+e+1)*127.1)*43758.5453;return t-Math.floor(t)};if(t)return jd.map((t,n)=>[e[t]||0,r(n),t]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]).slice(0,4).map(e=>e[2]);let i=jd.map(t=>1+5*(e[t]||0)),a=i.reduce((e,t)=>e+t);return[0,1,2,3].map(e=>{let t=r(e)*a;return jd[i.findIndex(e=>(t-=e)<=0)]})},BOTS:{quick:[`번개`,`#f6cf6a`,[1,0,0,1,1]],neat:[`또박이`,`#bcd8b0`,[0,1,1,1,0]],bell:[`방울이`,`#f3bcae`,[1,1,1,0,1]]},num:e=>2*e-1,BALL:{rball:[`빨간 공`,`빨강`,0,1,`#e2523f`],bball:[`파란 공`,`파랑`,0,1,`#4f8fc4`],yball:[`노란 공`,`노랑`,0,1,`#f2c744`],gball:[`초록 공`,`초록`,0,1,`#5fae72`],oball:[`주황 공`,`주황`,0,1,`#f08a2c`],apple:[`빨간 사과`,`빨강`,1,0,`red`],tomato:[`토마토`,`빨강`,1,0,`tomato`],persimmon:[`감`,`주황`,1,0,`persimmon`]},BTEST:[`gball`,`tomato`,`oball`,`persimmon`,`apple`],isBall:(e,t)=>{let n=Md.BALL,r=e.map(([e])=>(n[e][1]===n[t][1])+(n[e][2]===n[t][2])),i=Math.max(...r);return e.some(([,e],t)=>r[t]===i&&e)},STONE:[[`토끼는`,[`깡충깡충`,`쿨쿨`],[0,1,0,0,1]],[`나비는`,[`훨훨`,`팔랑팔랑`],[1,0,1,1,1]],[`하늘은`,[`파래요`,`빨개요`],[1,0,1,0,1]]],TENS:[[8,5],[9,6],[7,5]],PARTS:{pic:`그림`,snd:`소리`,low:`낮은 단추`,star:`반짝이`,flower:`꽃 장식`},PEOPLE:[[`동생`,`나는 아직 글자를 못 읽어. 그림을 보거나 소리를 들으면 알아.`,[`pic`,`snd`],0,.55,`글자만 있어서 어디로 가는지 모르겠어.`,`이제 나도 알겠어!`],[`아저씨`,`나는 눈이 잘 안 보인단다. 귀로 들으면 알 수 있어.`,[`snd`],4,.92,`안내가 보이지 않는구나. 소리가 나면 좋을 텐데.`,`소리로 들으니 잘 알겠구나!`],[`민호`,`바퀴 의자에 앉으면 높은 단추에 손이 안 닿아.`,[`low`],2,.7,`단추가 너무 높아서 손이 안 닿아.`,`단추가 낮아서 내가 눌렀어!`],[`리나`,`나는 한국말을 배우는 중이야. 그림이 있으면 알아.`,[`pic`],3,.74,`한국말만 있어서 잘 모르겠어.`,`그림을 보니 바로 알겠어!`]],WX:[`비가 와요`,`눈이 와요`,`구름이 있어요`,`해가 났어요`,`비 소식이 있어요`],DAY5:[[`비가 오고 구름 낀 날`,[0,2],1,`앗, 비를 쫄딱 맞았어요!`,`비`],[`눈이 오고 구름 낀 날`,[1,2],1,`앗, 눈을 잔뜩 맞았어요!`,`눈`],[`구름만 있는 날`,[2],0,`비가 안 오는데 온종일 우산을 들고 다녔어요.`,`구름만`],[`해가 쨍쨍한 날`,[3],0,`해가 났는데 우산을 챙겨서 무거웠어요.`,`해`],[`아침엔 해, 낮엔 비 소식`,[3,4],1,`아침엔 해가 났는데 낮에 비를 맞았어요!`,`해, 비 소식`]],umb:(e,t)=>Md.DAY5[t][1].some(t=>e.includes(t)),jo:(e,t,n)=>{let r=e.charCodeAt(e.length-1)-44032;return e+(r>=0&&r%28?t:n)}},Nd=(e,t,n,r)=>{let i=[[t]],a=new Set([t]);for(;i.length;){let t=i.shift(),o=t[t.length-1];if(e.some(e=>e[0]===o&&e[1]===`has`&&e[2]===n))return[...t,n];for(let n of e)n[0]===o&&r.includes(n[1])&&!a.has(n[2])&&(a.add(n[2]),i.push([...t,n[2]]))}return null},Pd=(e,t)=>e.filter((e,n)=>!e.best&&t[n]===1).length,Fd=(e,t,n)=>{let r=0;for(let i=0;i<t;i++)n()<e&&r++;return r},Id=(e,t)=>{let n=e.map(e=>e**2),r=n.reduce((e,t)=>e+t);return n.map(e=>e/r*(t?.6:1)+(t?.4/n.length:0))},Ld=e=>{let t=e.map(e=>e>.05?Math.max(1,Math.floor(e*10)):0);for(let n;n=10-t.reduce((e,t)=>e+t);){let r=e.map((e,r)=>e>.05?(e*10-t[r])*Math.sign(n)-(n<0&&t[r]<2?99:0):-999);t[r.indexOf(Math.max(...r))]+=Math.sign(n)}return t},Rd=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),zd=(e,t,n)=>{let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+r*n},Bd={learn:[-7.9,8.7],post:[-1.7,9.2],art:[7.9,8.7],secret:[-4.4,1.5],study:[5.6,1.4],rest:[-7.6,-5.8],plaza:[6.4,-7.1]};function Vd(e){let{c:t,cb:n,game:r,root:i,P:a,say:o,bubble:s,hush:c,wait:l,sfx:u,things:d,E:f,low:p,act:m,ui:h}=e,{ground:g,PROP:_,hero:v}=t,y=[],b=[],x=[];a.top=2.1,p.classList.add(`deck`),t.kids.forEach(e=>{e.visible=!1}),r.off=()=>{t.kids.forEach(e=>{e.visible=!0}),v.visible=!0,t.picnic.visible=!1,i.traverse(e=>{e.isMesh&&e.material.map&&(e.material.map.dispose(),e.material.dispose())})};let S=e=>(e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e),C=()=>e.block(x.map(e=>[e.x,e.z,e.solid])),w=new Set,T=(...e)=>(w.forEach(e=>c(e)),w.clear(),o(...e)),E={G:e,c:t,cb:n,P:a,say:T,hush:c,wait:l,sfx:u,E:f,PROP:_,ground:g,round:n.round||0,light:e=>t.light(e),put(e,t,n,r={}){let a={mesh:e,x:t,z:n,top:1.9,up:.8,r:1.8,...r};return e.position.set(t,g(t,n)+(r.y||0),n),e.rotation.y=r.face||0,i.add(S(e)),a.solid&&(x.push(a),C()),a.touch&&d.push(a),a},swap(e,t){return i.remove(e.mesh),t.position.copy(e.mesh.position),t.rotation.copy(e.mesh.rotation),e.mesh=t,i.add(S(t)),e},del(e){i.remove(e.mesh);for(let t of[d,x,y]){let n=t.indexOf(e);n>=0&&t.splice(n,1)}C(),c(e)},who(e,t,n,r={}){let i=r.mesh||pd(e);r.mesh||i.scale.setScalar(r.size||.74),r.gray&&i.traverse(e=>{e.isMesh&&[`4a352b`,`2f2a2a`,`7a4a2c`,`332c3d`].includes(e.material.color?.getHexString())&&(e.material=e.material.clone(),e.material.color.set(`#e4e0da`))});let a=E.put(i,t,n,{rad:.5,top:2*(r.size||.74)+.35,r:1.8,way:[],v:3.2,face:0,i:e,...r});return a.touch||d.push(Object.assign(a,{on:!1})),y.push(a),a},go:(e,t,n,r=3.2)=>new Promise(i=>{e.way=[[t,n]],e.v=r,e.ok=i}),tween:(e,t)=>new Promise(n=>{b.push([0,e,t,n]),t(0)}),fly:async(e,t,n,r=0,i=.6)=>{let a=e.position.clone(),o=g(t,n)+r;await E.tween(i,r=>{e.position.set(a.x+(t-a.x)*r,a.y+(o-a.y)*r+Math.sin(r*Math.PI)*1.1,a.z+(n-a.z)*r)})},grow:e=>E.tween(.5,t=>{e.scale.setScalar(Math.max(.01,1-(1-t)**3*Math.cos(t*7)))}),view:(t,n,r=5.1,i={})=>{e.look((e,o)=>({f:{x:o<1?i.follow?ed((i.follow.x===void 0?a:i.follow).x,-(i.lim||2.6),i.lim||2.9):i.tx??t:t,y:g(t,n)+(i.y??1),z:n-(o<1?3:1.5)*(i.up??1)},d:Math.max(i.min||15,(o<1&&i.tall||r)/(.2493*o)),p:i.p||.5,y:0,e:3}))},free:()=>e.look(null),quiet:()=>{w.forEach(e=>c(e)),w.clear()},tell:(t,n=4,r=a)=>{E.quiet();let i=s(r,[f(`p`,{},t)]);return w.add(r),l(n).then(()=>{e.says.get(r)?.e===i&&c(r)}),i},ask:(e,t,n,r={})=>T(e,t,{pick:n,tall:1,...r}),fade:async t=>{let n=f(`div`,{class:`g3fade`});h.append(n),e.freeze(!0),await l(.45),await t(),await l(.25),n.classList.add(`out`),await l(.45),n.remove(),e.freeze(!1)},at:(e,t,n=0)=>{a.x=e,a.z=t,a.way=[],a.face=n},deck:e=>p.replaceChildren(...e.filter(Boolean).map(e=>e.nodeType?e:f(`button`,{class:`g3card`,...e[2]?.k?{"data-k":e[2].k}:{},...e[2]?.on===void 0?{}:{"aria-pressed":String(!!e[2].on)},...e[2]?.off?{disabled:``}:{},onclick:()=>{u.pop(),e[1]()}},e[0]))),hud:(...e)=>f(`div`,{class:`g3hud`},...e),dots:(e,t,n)=>f(`span`,{class:`g3dots`,role:`img`,"aria-label":`${n} ${e}`},n,Array.from({length:t},(t,n)=>f(`i`,{class:n<e?`on`:``}))),paper:(t,n,r=`다 읽었어요`)=>new Promise(i=>{e.freeze(!0);let a=f(`div`,{class:`g3paper`,role:`dialog`,"aria-label":t},f(`h2`,{},t),n,f(`button`,{class:`g3pick`,onclick:()=>{a.remove(),e.freeze(!1),i()}},r));h.append(a),a.querySelector(`.g3pick`).focus({preventScroll:!0})}),shot:(t,n,r=3)=>e.photo({x:t,z:n,zoom:r,mesh:{rotation:{y:-.35}},all:1}),async end(e){if(y.forEach(e=>{e.look={x:e.x*.6,z:30}}),n.did(2),n.log(e.log,e.bad),E.round&&n.did(3),e.pic)for(n.pics.push([e.pic,`${n.pics.length+1}번째`]);n.pics.length>4;)n.pics.shift();e.bad||u.win(),await E.ask(e.who||D,e.say,e.bad?[[`시간을 되돌리기`,1,`⏪`],[`이제 정리하기`,0,`📖`]]:[[`이제 정리하기`,0,`📖`],[`시간을 되돌리기`,1,`⏪`]])?n.again():n.finish(n.pics)}},D=E.M={mesh:v,moa:1,x:0,z:10.9,face:.1,top:2.7,up:1,r:2.1,rad:.62,way:[],v:3.6,label:`모아에게 말 걸기`,on:!1};d.push(D),y.push(D),E.moaAt=(e,t,n=.1)=>{D.x=e,D.z=t,D.face=n,D.way=[]};let O=null;return r.each=(t,n)=>{for(let e=b.length;e--;){let t=b[e];t[0]+=n;let r=ed(t[0]/t[1]);t[2](r),r>=1&&(b.splice(e,1),t[3]())}for(let r of y){let i=!1;if(r.way.length){let[e,t]=r.way[0],a=Math.hypot(e-r.x,t-r.z),o=r.v*n;if(i=!0,r.face=zd(r.face,Math.atan2(e-r.x,t-r.z),Math.min(1,n*9)),a<=o){if(r.x=e,r.z=t,r.way.shift(),!r.way.length){let e=r.ok;r.ok=null,e?.()}}else r.x+=(e-r.x)/a*o,r.z+=(t-r.z)/a*o}else{let e=r.look||(Rd(r,a)<4.5?a:null),t=e?Math.atan2(e.x-r.x,e.z-r.z)*(e===a?1:.8):r.rest||0;r.face=zd(r.face,t,Math.min(1,n*5))}r.mesh.position.set(r.x,g(r.x,r.z)+(i?Math.abs(Math.sin(t*10+(r.i||0)))*.1:r.joy?Math.abs(Math.sin(t*6+(r.i||0)))*.16:0)+(r.moa?.02:0),r.z),r.mesh.rotation.y=r.face;let o=e.says.has(r);r.moa||r.bot?r.mesh.pose(t*.55,{tilt:.14,bob:.4,mouth:o?`open`:`smile`,...o||r.joy?{r:2.45+Math.sin(t*5)*.16,re:.35}:{}}):r.mesh.pose(t,r.sad?{nod:.32,tilt:.08,l:.2,r:.2}:{tilt:Math.sin(t*1.1+r.i)*.1,r:o||r.joy?2.4+Math.sin(t*5+r.i)*.25:.5,l:.5})}let r=null,i=9;if(!e.frozen)for(let e of d){if(e.on===!1||!e.touch)continue;let t=Rd(e,a);t<e.r+.7&&t<i&&(i=t,r=e)}let o=r?(typeof r.label==`function`?r.label():r.label)||`살펴보기`:null;(r!==O||o!==m.dataset.l)&&(O=r,m.dataset.l=o,m.replaceChildren(...r?[f(`button`,{class:`g3do`,onclick:()=>{u.pop(),e.reach(r)}},o)]:[])),E.each?.(t,n)},E.api=r.api={P:a,M:D,get phase(){return E.phase},get solid(){return d.filter(e=>e.rad&&e.mesh.visible)},go:(t,n)=>e.walkTo(t,n),reach:t=>{let n=d.find(e=>e.key===t&&e.on!==!1);if(!n)throw Error(`없음 `+t);e.reach(n)},at:t=>e.screen(d.find(e=>e.key===t))},D.key=`moa`,E}var{jo:Hd}=Md,Ud=[0,12.4,5.2],Wd=async(e,...t)=>{await e.wait(.8);for(let n of e.round?t.slice(-1):t)await e.say(e.M,n);e.cb.did(+!!e.round)};async function Gd(e){let{M:t,P:n,cb:r}=e,i=Md.FRUIT,a=e.G;e.moaAt(0,10.7);let o=e.put(e.PROP.crate(`사과`,[]),-2.9,13.4,{key:`yes`,solid:1.05,top:1.6,label:()=>l?`사과에 담기`:`사과 바구니에서 꺼내기`,touch:()=>h(1)}),s=e.put(e.PROP.crate(`사과 아님`,[]),2.9,13.4,{key:`no`,solid:1.05,top:1.6,label:()=>l?`사과 아님에 담기`:`사과 아님 바구니에서 꺼내기`,touch:()=>h(0)}),c=[[`red`,-4.6,10.6],[`red2`,4.7,11.6],[`green`,-9.6,9.9],[`yellow`,9.8,9.6],[`tomato`,-1.2,13.2],[`persimmon`,3.6,3.9],[`cherry`,-4.4,3.4]],l=null,u=[];e.phase=`talk`;let d=c.map(([t,n,r])=>{let a=e.put(e.PROP.fruit(t),n,r,{key:t,k:t,top:1,up:.4,r:1.5,label:()=>`${i[t][0]} 들기`,touch:()=>m(a)});return a}),f=()=>u.forEach(([t,n,r],i)=>{let a=n?o:s,c=u.filter((e,t)=>t<i&&e[1]===n).length;e.fly(r.mesh,a.x-.5+c*.26,a.z+(c%2?-.2:.15),.62,.35)}),p=()=>e.deck([e.hud(e.dots(u.length,5,`본보기`),l?`손에 든 것: ${i[l.k][0]}`:``)]),m=t=>{if(e.phase===`find`){if(l){let t=l;t.on=!0,t.x=n.x,t.z=n.z,e.fly(t.mesh,t.x,t.z,0,.25)}if(u.length===5)return e.tell(`본보기는 다섯 개면 돼요. 바꾸고 싶으면 바구니에서 하나 꺼내요.`);l=t,t.on=!1,e.sfx.pop(),p()}},h=t=>{if(e.phase!==`find`)return;if(l){u.push([l.k,t,l]),l=null,e.sfx.good(),f(),p(),u.length===5&&e.tell(`본보기 다섯 개를 다 모았어요. 모아에게 가요!`);return}let n=u.findLastIndex(e=>e[1]===t);if(n<0)return e.tell(`빈손이에요. 마을에서 열매를 찾아 들고 와요.`);l=u.splice(n,1)[0][2],f(),p()};e.each=t=>{l&&l.mesh.position.set(n.x,e.ground(n.x,n.z)+1.95+Math.sin(t*6)*.04,n.z)},t.on=!0,t.touch=async()=>{e.phase===`find`&&(u.length<5?await e.say(t,`본보기가 ${u.length}개예요. 다섯 개를 보여 주세요!`):await e.ask(t,`색, 꼭지, 크기가 가장 닮은 본보기를 따라 할게요. 골라 볼까요?`,[[`응, 해 봐!`,1],[`바꿔 볼래`,0]])&&_(`look`))},await Wd(e,`오늘은 할머니가 사과떡을 만드시는 날이에요!`,`그런데 저는 사과가 무엇인지 몰라요. 어떻게 알려 주실래요?`);let g=[];if(await e.ask(t,`저에게 어떻게 가르쳐 줄래요?`,[[`본보기를 보여 줄게`,0],[`규칙을 말해 줄게`,1]])){for(;!g.length;){for(let n=0;n<3;n++)await e.ask(t,`사과는 ${Md.RULES[n][0]} 하나요?`,[[`응, 꼭 그래야 해`,1],[`아니, 상관없어`,0]])&&g.push(n);g.length||await e.say(t,`규칙이 하나도 없으면 고를 수 없어요. 다시 물어볼게요.`)}return _(`rule`)}await e.say(t,`마을에 열매 일곱 개가 굴러다녀요. 다섯 개를 바구니에 나누어 보여 주세요.`),e.phase=`find`,p(),e.tell(`열매를 누르면 들 수 있어요. 바구니를 누르면 담아요.`,6);async function _(n){e.phase=`sort`,e.deck([]),a.freeze(!0),l=null;let r;await e.fade(async()=>{d.forEach(e.del),e.view(...Ud),e.at(4.9,11.3,-.6),r=Md.CART.map((t,n)=>e.put(e.PROP.fruit(t),-3+n,12.1,{k:t,top:1.1}))}),a.freeze(!0);let c=[0,0],f=[];for(let a of r){let r=n===`rule`?Md.byRule(g,a.k):Md.byLook(u,a.k),l=r?o:s,d=c[+r]++;e.tell(`${i[a.k][0]}! ${n===`rule`?r?`규칙에 모두 맞아요.`:`규칙에 안 맞아요.`:`${i[Md.like(u,a.k)[0][0]][0]}랑 닮았네요.`.replace(`과랑`,`과랑`).replace(`감랑`,`감이랑`)}`,9,t),await e.wait(.75),a.x=l.x-.5+d%4*.33,a.z=l.z+(d<4?.16:-.2),await e.fly(a.mesh,a.x,a.z,.62,.5),r!==!!i[a.k][4]&&f.push([a,r])}e.hush(),await e.wait(.5);let p=e.shot(0,13,2.6);f.length&&e.sfx.hmm();let m=e.who(0,1.6,10.6,{gray:1,size:.8,sad:f.length>0});f.length&&await e.say(m,`어머나, 떡 상자가 조금 이상하구나.`);for(let[t,r]of f)await e.say(t,r?`${Hd(i[t.k][0],`은`,`는`)} 사과가 아니에요! ${n===`rule`?`그런데 정한 규칙에는 모두 맞았대요.`:`그런데 사과 본보기랑 닮았대요.`}`:`저도 진짜 사과예요! ${n===`rule`?`그런데 규칙에 안 맞는대요.`:`그런데 저를 닮은 사과 본보기가 없었대요.`}`);f.length||(m.joy=1,e.light(.9),await e.say(m,`사과만 쏙쏙 골랐구나. 맛있는 떡을 쪄 주마!`)),e.end({bad:f.length,pic:p,log:n===`rule`?`규칙 ${g.length}가지를 말해 주었고,`:`본보기로 ${Hd(u.map(e=>i[e[0]][0]).join(`, `),`을`,`를`)} 보여 주었고,`,say:n===`rule`?`규칙은 까닭이 또렷해요. 그래도 생각하지 못한 열매가 있었지요? 본보기로도 가르쳐 볼래요?`:f.length?`저는 본보기에서 본 것만 알아요. 다르게 가르쳐 볼래요?`:`여러 모습을 골고루 보여 주어서 알 수 있었어요!`})}}async function Kd(e){let{M:t,cb:n}=e,r=e.G,i=[`고래는 새끼에게/젖을 먹여요.`,`오리는/알을 낳아요.`,`박쥐는/하늘을 날아요.`,`펭귄은 물속에서/헤엄쳐요.`],a=[[`고래는/알을 낳아요`,0,`고래알을 찾으려고 바닷가 모래를 온종일 팠어요.`],[`펭귄은/하늘을 날아요`,0,`날아가는 펭귄을 기다리느라 목이 아파요.`],[`박쥐는 새끼에게/젖을 먹여요`,1],[`오리는/알을 낳아요`,1],[`오리는 새끼에게/젖을 먹여요`,0,`아기 오리에게 우유를 주려다가 이웃이 말려 주었어요.`],[`펭귄은/알을 낳아요`,1]],o=[[`고래`,`secret`,`고래는 물에 살지만 새끼를 낳아 젖을 먹여 키웁니다.`],[`오리`,`learn`,`오리는 새입니다. 알을 낳고, 새끼는 스스로 먹이를 찾아 먹습니다.`],[`박쥐`,`study`,`박쥐는 날 수 있지만 새가 아닙니다. 새끼를 낳아 젖을 먹여 키웁니다.`],[`펭귄`,`art`,`펭귄은 새이지만 날지 못합니다. 알을 낳고 물속에서 헤엄칩니다.`]],s=[];e.phase=`talk`,e.moaAt(0,10.4);let c=()=>e.deck([e.hud(e.dots(3-s.length,3,`펼 수 있는 책`),`읽은 책: ${s.join(`, `)||`아직 없어요`}`)]),l=a.map((t,n)=>{let r=e.put(e.PROP.sign(t[0],2),[-3.7,0,3.7][n%3],n<3?12.5:14.7,{key:`p`+n,n:t,keep:1,solid:.75,top:1.9,r:1.6,label:()=>r.keep?`이 문장 빼기`:`다시 싣기`,touch:async()=>{if(e.phase!==`find`)return;r.keep=!r.keep,e.sfx.snap();let t=r.mesh.rotation.x,n=r.keep?0:-1.35;e.tween(.35,e=>{r.mesh.rotation.x=t+(n-t)*e})}});return r}),u=o.map(([t,n,r])=>{let[i,a]=Bd[n],o=Y(Q(`#a8743f`,[0,.35,0],[.9,.7,.6],.05),Q(`#5f8fa8`,[-.24,.78,.05],[.46,.07,.56],.02),Q(`#5f8fa8`,[.24,.78,.05],[.46,.07,.56],.02),Q(`#fffaf0`,[-.23,.83,.05],[.42,.05,.5],.02),Q(`#fffaf0`,[.23,.83,.05],[.42,.05,.5],.02)),l=e.PROP.sign(t+` 책`,1.1);l.position.set(0,0,-.45),o.add(l);let u=e.put(o,i,a,{key:t,solid:.8,top:2.1,label:`${t} 책 펴기`,touch:async()=>{if(e.phase===`find`){if(!s.includes(t)){if(s.length===3)return e.tell(`책은 세 권까지만 펼 수 있어요. 나머지는 읽은 것으로 짐작해 봐요.`);s.push(t)}c(),await e.say(u,r)}}});return u});t.touch=async()=>{e.phase===`find`&&await e.ask(t,`${l.filter(e=>e.keep).length}문장을 실어요. 소식지를 돌릴까요?`,[[`응, 돌리자`,1],[`더 확인할래`,0]])&&d()},t.on=!0,await Wd(e,`제가 동물 소식지를 썼어요. 문장 여섯 개예요!`,`참인 글만 읽고 배웠으니 틀린 말은 없겠지요?`,`그래도 돌리기 전에 봐 주세요. 틀린 문장은 눌러서 눕혀 주세요.`),e.phase=`find`,c(),e.tell(`마을 네 곳에 동물 책이 있어요. 세 권까지 펼 수 있어요.`,6);async function d(){e.phase=`send`,e.deck([]);let n=l.filter(e=>e.keep&&!e.n[1]),a=l.filter(e=>!e.keep&&e.n[1]);if(await e.fade(()=>{e.view(0,12,4.6),e.at(4.6,11,-.6),l.forEach(e.del),u.forEach(e.del),e.light(.3)}),r.freeze(!0),n.length){e.sfx.hmm();for(let[t,r]of n.entries()){let n=e.who(t,-2.6+t*2.5,12.7,{sad:1});await e.say(n,`“${r.n[0].replace(`/`,` `)}”라고 읽었는데… ${r.n[2]}`)}}else{let t=e.who(0,-1.6,12.6,{joy:1});await e.say(t,`소식지 재미있게 읽었어! 책이랑 똑같은 말이네.`)}a.length&&await e.say(t,`“${a[0].n[0].replace(`/`,` `)}”는 참말인데 빠졌어요. 처음 보는 문장이라고 모두 틀린 것은 아니에요.`);let o=e.shot(0,12.4,2.6);await e.say(t,`이상해요. 제가 읽은 글은 모두 참이었는데, 왜 틀린 문장이 나왔을까요?`),[...e.G.things].filter(e=>e.rad&&e!==t).forEach(e.del);let c=[];e.view(0,12.8,5.2);let d=i.map((n,r)=>e.put(e.PROP.sign(n,2),-3.9+r*2.6,13.2,{key:`s`+r,top:2,r:1.7,solid:.6,label:`이 글 고르기`,touch:async()=>{if(e.phase===`trace`&&(c=c.includes(r)?c.filter(e=>e!==r):[...c,r],d.forEach((t,n)=>e.tween(.25,r=>{t.mesh.position.y=e.ground(t.x,t.z)+(c.includes(n)?.35*r:t.mesh.position.y>e.ground(t.x,t.z)+.1?.35*(1-r):0)})),!(c.length<2))){if(e.phase=`look`,await e.wait(.4),c.includes(2)&&c.includes(3))return f();e.sfx.hmm(),await e.say(t,`“펭귄은”으로 시작하는 글과 “하늘을 날아요”로 끝나는 글이 필요해요.`),c=[],d.forEach(t=>{t.mesh.position.y=e.ground(t.x,t.z)}),e.phase=`trace`}}}));await e.say(t,`제가 읽은 글 네 개예요. “펭귄은 하늘을 날아요”는 어느 두 글이 이어진 걸까요?`),e.phase=`trace`,r.freeze(!1),e.tell(`두 글을 찾아 눌러 보세요.`);async function f(){e.sfx.good(),r.freeze(!0);let i=e.put(e.PROP.sign(`펭귄은/하늘을 날아요`,2.2),0,15.1);await e.grow(i.mesh),await e.say(t,`맞아요! 앞은 펭귄 글, 뒤는 박쥐 글에서 왔어요.`),await e.say(t,`저는 뜻을 확인하지 않고 자연스럽게 이을 뿐이에요.`),e.end({bad:n.length,pic:o,log:`책 ${s.length}권을 펴 보았고,`,say:n.length?`그러니 제 글은 꼭 책에서 확인해 주세요. 소식지를 다시 만들어 볼까요?`:`꼼꼼히 확인해 주어서 참말만 실렸어요. 고마워요!`})}}}async function qd(e){let{M:t,P:n,cb:r}=e,i=e.G,a=r.lines,o=a.map(()=>`raw`),s=[];e.phase=`talk`,e.moaAt(0,11);let c=e=>o[e]===`fixed`?a[e][4]:a[e][1],l=()=>e.paper(`소풍 안내문`,u(`ol`,a.map((t,n)=>e.E(`li`,{class:o[n]===`cut`?`cut`:``},c(n),e.E(`small`,{},s.includes(n)?`확인했어요`:`확인할 곳: ${t[2]}`))))),u=(t,n)=>e.E(t,{},n),d=()=>e.deck([[`안내문 보기`,l,{k:`sheet`}],e.hud(e.dots(3-s.length,3,`다녀올 수 있는 집`))]),f=a.map(([t,,i,c],l)=>{let[u,f]=Bd[t],m=/달력|사진/.test(i),h=i.replace(/^.*의 /,``),g=m?e.put(i.includes(`달력`)?e.PROP.sign(`5월 15일/소풍`,1.5):e.PROP.board(r.IMG.picnic,`우리 공원`,1.7),u,f,{solid:.8,top:2.3}):e.who(l,u,f,{gray:i.includes(`할머니`),size:/선생님|할머니|우체부/.test(i)?.84:.74});return Object.assign(g,{key:t,on:!0,label:`${h} ${m?`보기`:`만나기`}`,touch:async()=>{if(e.phase!==`walk`)return;if(s.includes(l))return e.tell(`이 문장은 벌써 확인했어요.`);e.phase=`ask`,await e.say(g,m?c.replace(/^사진을 봐\. /,``):c);let t=await e.ask(n,`안내문에는 “${a[l][1]}”라고 적혀 있어요. 이 문장을 어떻게 할까요?`,[[`그대로 둔다`,`raw`],...a[l][4]?[[`들은 대로 고친다`,`fixed`]]:[],[`이 문장을 뺀다`,`cut`]]);o[l]=t,s.push(l),e.sfx.good(),e.light(s.length*.3),d(),e.phase=`walk`,s.length===3&&p()}}),m&&(e.G.things.includes(g)||e.G.things.push(g)),g});t.on=!0,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,`이제 안내문을 돌릴까요?`,[[`조금 더 확인할래`,0],[`응, 보내자`,1]])&&p()},await Wd(e,`소풍 안내문을 제가 썼어요. 해가 지면 온 마을에 돌릴 거예요.`,`그런데 틀린 문장이 섞여 있을지도 몰라요.`,`해가 지기 전에 세 집에만 다녀올 수 있어요. 어디부터 갈지 안내문을 보고 정해 주세요.`),e.round||await l(),e.phase=`walk`,d(),e.tell(`집 앞의 이웃을 찾아가요. 어느 집인지는 안내문에 적혀 있어요.`,6);async function p(){e.phase=`bell`,e.light(1),e.sfx.win(),await e.fade(()=>{e.at(1.7,12.2,-2.4),e.deck([])});let n=a.map((e,t)=>t).filter(e=>!s.includes(e));await e.say(t,`저녁 종이 울렸어요! 아직 확인 못 한 문장이 ${n.length}개 있어요.`);for(let r of n)o[r]=await e.ask(t,`“${a[r][1]}” 이건 어떻게 할까요?`,[[`그대로 보내기`,`raw`],[`“확인 중”이라고 적기`,`mark`],[`빼기`,`cut`]]);let r=o.filter(e=>e===`mark`).length>2,c=a.map((e,t)=>{let n=o[t],i=r&&n===`mark`&&e[6],a=n===`fixed`||n===`raw`&&!e[4];return{x:e,s:n,t:i?`“확인 중”이 너무 많아서 이웃들이 다 찾아보지 못했어요. `+e[5].raw:e[5][n],bad:!!e[6]&&!a&&(n!==`mark`||!!i)}}),l=c.filter(e=>e.bad),u=e=>l.some(t=>t.x[6]===e),d;await e.fade(()=>{f.forEach(e.del),e.light(0),m(),e.view(1.4,12.4,5.4),e.at(-.9,13.9,2),e.moaAt(-1.6,11.3,.6),d=[[.9,11.7],[1.9,10.9],[3.5,10.9],[4.4,11.7]].map(([t,n],r)=>e.who(r,t,n,{rest:(1.5-r)*.3})),u(`split`)&&(d[2].x=7.3,d[2].z=12.4,d[3].x=8.1,d[3].z=12,d[2].sad=d[3].sad=1),u(`sad`)&&(d[0].x=-.4,d[0].z=12.2,d[0].sad=1),u(`late`)&&(d[1].sad=1,u(`split`)||e.del(d[3]))}),i.freeze(!0),await e.say(t,`드디어 소풍날이에요!`),l.length&&e.sfx.hmm();for(let t of l){let n={late:d[1],sad:d[0],split:d[2]}[t.x[6]];for(let r of t.t.split(/(?<=\.) /))await e.say(n,r)}l.length||(d.forEach(e=>{e.joy=1}),await e.say(d[1],`날짜도, 모이는 곳도, 간식도 다 맞았어. 정말 즐거워!`));let p=c.find(e=>!e.bad&&e.x[4]&&!e.x[6]&&e.s===`raw`);p&&await e.say(t,p.t),e.end({bad:l.length,pic:e.shot(2,12,2.6),log:`${s.map(e=>a[e][2].replace(/의 .*/,``)).join(`, `)||`아무 데`}에 다녀왔고,`.replace(`아무 데에 다녀왔고`,`아무 데도 가지 않았고`),say:l.length?`틀려도 괜찮은 문장과 꼭 확인할 문장이 있었네요. 어디부터 갔어야 할까요?`:`틀리면 누군가 곤란해지는 문장부터 확인했군요. 멋져요!`})}function m(){let{picnic:t}=e.c;t.visible=!0}}async function Jd(e){let{M:t,P:n,cb:r}=e,i=e.G,a=[[`도서관 안내문`,`2024년 3월`,`도서관은 월요일에 쉽니다. 다른 날은 엽니다.`],[`도서관 공지`,`2026년 11월`,`쉬는 날을 금요일로 바꾸었습니다. 다른 날은 엽니다.`],[`장날 알림`,`2025년 4월`,`감자 장은 토요일에 섭니다.`],[`장날 알림`,`2026년 10월`,`장날을 토요일에서 일요일로 옮겼습니다.`],[`우체국 안내문`,`2023년 5월`,`편지는 토요일에도 받습니다.`],[`우체국 공지`,`2026년 9월`,`편지는 월요일부터 금요일까지만 받습니다.`],[`식물 책`,`1998년`,`느티나무는 가을에 잎을 떨어뜨립니다.`]],o={book:[`도서관`,`책 돌려주기`,...Bd.study,`오늘은 문을 닫았어요. 11월 공지에 금요일에 쉰다고 적었는데 못 봤어요?`,`책을 잘 받았어요. 고마워요!`],potato:[`감자 장터`,`감자 사기`,8,11.6,`오늘은 장이 서지 않아요. 10월에 장날을 일요일로 옮겼거든요.`,`감자 한 바구니요! 오늘이 장날이라 싱싱해요.`],mail:[`우체국`,`편지 부치기`,...Bd.post,`주말에는 편지를 받지 않아요. 9월에 공지가 붙었는데…`,`할머니 편지, 잘 부쳐 드릴게요.`],leaf:[`느티나무`,`나뭇잎 줍기`,-6.6,13,``,`나뭇잎이 가득해요! 1998년 책의 말이 지금도 맞네요.`]},s=0,c=[],l=0,u=[];e.phase=`talk`,e.moaAt(1.6,11.2);let d=()=>e.deck([e.hud(f(`b`,{},Md.DAYS[Math.min(s,3)]+(s<4?` 아침`:``)),...Object.keys(o).map(e=>f(`span`,{class:c.includes(e)?`ok`:``},(c.includes(e)?`○ `:``)+o[e][1])))]),f=e.E;e.put(e.PROP.tree(),o.leaf[2],o.leaf[3]-1.2,{solid:.8}),e.put(e.PROP.sign(`안내판`,1.9),3.9,13.2,{key:`board`,solid:.8,top:2,label:`안내판 읽기`,touch:()=>e.paper(`안내판에 붙은 글 일곱 장`,f(`ul`,{},a.map(e=>f(`li`,{},f(`b`,{},`${e[0]} `),f(`small`,{},`${e[1]}에 씀`),f(`br`),e[2]))))}),Object.keys(o).map((t,r)=>{let[a,,f,m,h,g]=o[t],_=t===`leaf`?e.put(Y([0,1,2,3,4,5,6].map(e=>X(e%2?`#e0a63c`:`#c9742f`,[Math.sin(e*2.4)*.6,.05,Math.cos(e*2.4)*.45],[.16,.04,.12]))),f,m+.4,{top:1.2,up:.3}):e.who(r,f,m,{size:.82});return t!==`leaf`&&e.put(e.PROP.sign(a,1.6),f+(t===`potato`?1.7:t===`mail`?-2.3:1.8),m+(t===`mail`?.5:-.2),{solid:.7}),t===`potato`&&e.put(e.PROP.crate(`감자`,[]),f,m+1.1,{solid:.9}),Object.assign(_,{key:t,on:!0,label:`${a}: ${o[t][1]}`,touch:async()=>{if(e.phase!==`walk`)return;if(c.includes(t))return e.tell(`이 심부름은 벌써 했어요.`);e.phase=`visit`;let r=Md.CAN[t].includes(s);u.push(`${Md.DAYS[s][0]} ${a}`),r?(c.push(t),e.sfx.good(),await e.say(_.rad?_:n,g)):(l++,e.sfx.hmm(),_.sad=1,await e.say(_,h),_.sad=0,await e.say(n,`헛걸음했어요. 오늘 하루가 다 갔네요.`)),s++,await e.fade(async()=>{e.light(1),await e.wait(.7),e.light(0),e.at(2.6,12.6,-2.2),d()}),s<4?(e.phase=`walk`,e.tell(`${Md.DAYS[s]} 아침이에요. 오늘은 어디로 갈까요?`,4)):p()}}),i.things.includes(_)||i.things.push(_),_}),t.on=!0,t.touch=async()=>{e.phase===`walk`&&(await e.say(t,`제 계획은 금요일에 도서관, 토요일에 장터와 우체국이에요.`),await e.say(t,`느티나무는 뺐어요. 1998년 책은 너무 오래되어 못 믿겠어요. 제 계획, 괜찮을까요?`))},await Wd(e,`오늘은 2026년 11월 20일 금요일! 월요일까지 심부름이 네 가지예요.`,`하루에 한 곳만 갈 수 있어요. 먼저 안내판에 붙은 글을 읽어 봐요.`,`언제 어디로 갈지 정했으면 그곳으로 걸어가세요.`),e.phase=`walk`,d(),e.tell(`안내판은 오른쪽 아래에 있어요. 날짜도 꼭 봐요.`,6);async function p(){e.phase=`end`,d();let n=Object.keys(o).filter(e=>!c.includes(e));n.length?(await e.say(t,`4일이 지났는데 ${n.map(e=>o[e][1]).join(`, `)}를 못 했어요.`.replace(`기를`,`기를`)),await e.say(t,`예전 안내문이 거짓말을 한 걸까요? 아니면 그 뒤에 바뀐 걸까요?`)):(t.joy=1,await e.say(t,`한 번도 헛걸음하지 않고 네 가지를 다 했어요!`)),e.end({bad:l,pic:e.shot(2,11.8,2.2),log:u.join(`, `)+` 차례로 갔고,`,say:n.length?`새로 붙은 글을 먼저 보고 다시 4일을 보내 볼까요?`:`바뀌는 일은 새 안내문을, 잘 안 바뀌는 일은 오래된 책을 봐도 되네요.`})}}async function Yd(e){let{M:t,cb:n}=e,r=e.G,i={c:[`색`,[`노란색`,`파란색`,`분홍색`],[`#ffd25a`,`#7db7e8`,`#f2a0b4`]],n:[`수`,[`세 개`,`다섯 개`,`한 개`]],w:[`자리`,[`돗자리 옆`,`길가`,`나무 아래`]],y:[`높이`,[`낮게`,`높게`]]},a=Object.keys(i),o=[],s=[],c=0,l=null,u=[],d=[];e.phase=`talk`,e.moaAt(-2.6,12.2,.5),e.at(-.6,13.6,-2),e.c.picnic.visible=!0,e.put(new sn,2.6,12.4,{solid:1.9}),e.put(e.PROP.tree(),-6.4,12.6,{solid:.8});let f=e.who(0,5.6,11.9,{gray:1,size:.82,key:`gran`,label:`할머니께 여쭤보기`,on:!0,touch:async()=>{e.phase===`walk`&&(await e.say(f,`노란 등불이 좋겠구나. 세 개면 충분해.`),await e.say(f,`돗자리 옆에, 내 손이 닿게 낮게 걸어 주렴.`),e.tell(`색, 수, 자리, 높이! 쪽지에 적어요.`))}}),p=()=>e.deck([e.hud(`쪽지: “등불을 걸어 줘.”`),...a.map(t=>[`${i[t][0]}: ${i[t][1][0]}`,()=>{e.phase===`walk`&&(s.includes(t)?s=s.filter(e=>e!==t):s.length<2?s.push(t):e.tell(`쪽지가 작아요. 한 번에 두 가지까지만 더 적을 수 있어요.`),p())},{k:t,on:o.includes(t)||s.includes(t),off:o.includes(t)}])]);t.on=!0,t.label=`모아에게 쪽지 주기`,t.touch=async()=>{if(e.phase!==`walk`)return;let n=o.length+s.length;await e.ask(t,n?`조건 ${n}가지가 적혀 있네요. 나머지는 제가 짐작해서 걸까요?`.replace(n===4?` 나머지는 제가 짐작해서 걸까요?`:` `,n===4?` 그대로 걸까요?`:` `):`“등불을 걸어 줘.”라고만 적혀 있네요. 제가 짐작해서 걸까요?`,[[`응, 걸어 줘`,1],[`더 적을래`,0]])&&m()},await Wd(e,`오늘 저녁은 할머니 생신이에요! 제가 등불을 걸 거예요.`,`그런데 저는 할머니 말씀을 못 들었어요. 여쭤보고 쪽지에 적어 주세요.`,`쪽지는 세 번까지 받을게요. 적힌 대로만 걸 수 있어요.`),e.phase=`walk`,p();async function m(){e.phase=`hang`,o=[...o,...s],s=[],c++,d.push(o.length),l=Object.fromEntries(a.map((e,t)=>[e,o.includes(e)?0:(c+t+ +(c===1))%i[e][1].length])),c===1&&a.every(e=>!l[e])&&(l.c=1),p(),r.freeze(!0),e.light(1),u.forEach(e.del),u=[];let n=[3,5,1][l.n],[m,h,g,_]=[[.9,10.6,1.2,0],[-.6,14.9,.95,0],[-7.3,13.7,.9,.25]][l.w];e.view(...[[2.4,12,4.6],[1.4,13,4.6],[-4.4,13,4.6]][l.w]),await e.wait(.7);for(let t=0;t<n;t++){let n=e.put(e.PROP.lantern(i.c[2][l.c],l.y?2.5:.9),m+g*t,h+_*t,{solid:.35});u.push(n),e.sfx.pop(),await e.grow(n.mesh)}await e.wait(.6),l.w===2?e.view(-1.2,12.4,7.4,{tall:6}):e.view(1.4,12.2,5.4);let v=a.filter(e=>l[e]),y=a.filter(e=>!l[e]&&!o.includes(e)),b={c:e=>`등불이 ${e}이구나. 나는 노란색이 좋은데.`,n:e=>`${e}네. 세 개면 좋겠구나.`,w:e=>`${e}에 걸려 있네. 돗자리 옆이면 좋겠어.`,y:()=>`너무 높아서 손이 안 닿는구나.`};f.sad=v.length>0,f.joy=!v.length;for(let t of v)await e.say(f,b[t](i[t][1][l[t]]));v.length&&await e.say(t,`쪽지에 ${Hd(i[v[0]][0],`이`,`가`)} 없어서 제가 짐작했어요.`),y.length&&await e.say(t,`${Hd(y.map(e=>i[e][0]).join(`, `),`은`,`는`)} 짐작했는데 우연히 맞았어요. 다음에는 바뀔지도 몰라요.`),v.length&&c<3?(r.freeze(!1),e.free(),e.light(.55),e.phase=`walk`,e.tell(`쪽지를 고쳐서 ${3-c}번 더 부탁할 수 있어요.`)):(v.length||(e.sfx.win(),await e.say(f,`바로 이 모습이야! 정말 고맙구나.`)),e.end({bad:v.length,pic:e.shot(2.4,12,3),log:`쪽지를 ${c}번 보냈고 조건은 ${d.join(`개, `)}개였고,`,say:v.length?`적지 않은 것은 제가 짐작할 수밖에 없어요. 다시 부탁해 볼래요?`:y.length?`우연히 맞은 것도 있었어요. 다음에는 그것도 적어 주세요!`:`바라는 것을 또렷이 적어 주어서 잘 걸 수 있었어요!`}))}}async function Xd(e){let{M:t,P:n,cb:r}=e,i=e.G,a=[[`village`,`백 년 전 우리 마을`,`secret`,`사진이 남아 있지 않아서 AI에게 상상해서 그려 달라고 했어.`,[[`옛날 우리 마을`,`백 년 전에도 우체통이 있었구나! 집에 가서 알려 줘야지. …상상한 그림이라고?`],[`AI가 상상한 그림. 실제 모습이 아니에요.`,``,`AI가 상상한 그림`],[`월요일에 시작해 수요일에 완성함`,`언제 만들었는지는 알겠는데, 진짜 옛 모습일까?`,`수요일에 완성함`]]],[`puppy`,`우리 집 강아지`,`learn`,`처음부터 끝까지 내가 그렸어. 연필로 밑그림도 그렸지.`,[[`내가 그린 강아지`,``],[`AI로 만든 그림`,`AI가 그렸다네. 그냥 지나가야겠다. …네가 그렸어? 미안해!`],[`연필 두 자루, 붓 세 자루를 씀`,`재료는 알겠는데 누가 그렸을까?`,`연필과 붓을 씀`]]],[`whale`,`고래 설명판`,`study`,`설명글은 AI와 함께 썼어. 몸길이는 아직 책에서 확인하지 못했어.`,[[`고래는 정말 커요!`,`몸길이를 숙제에 그대로 적었는데, 확인 안 한 숫자였어?`],[`AI`,`그림이 AI라는 걸까, 글이 AI라는 걸까?`],[`글은 AI와 함께 씀. 몸길이는 확인 중이에요.`,``,`AI와 씀, 길이 확인 중`]]],[`rainbow`,`무지개 그림`,`art`,`이건 내가 그린 거야. 나는 옆 반이지만 전시해도 된다고 빌려줬어.`,[[`우리 모둠 작품`,`어, 저건 내 그림인데… 내 이름이 없네.`],[`옆 반 친구의 그림. 허락받고 빌렸어요.`,``,`옆 반 친구의 그림`],[`무지개`,`이 모둠이 정말 잘 그렸네! …옆 반 친구 그림이었구나.`]]]],o={},s=[];e.phase=`talk`,e.moaAt(0,10.8);let c=()=>e.deck([e.hud(e.dots(Object.keys(o).length,4,`이름표`),`이야기 들은 작품: ${s.map(e=>a[e][1]).join(`, `)||`아직 없어요`}`)]),l=a.map((t,n)=>{let i=e.put(e.PROP.board(r.IMG[t[0]],`이름표 없음`,1.9),-4.8+n*3.2,13.1,{key:`b`+n,solid:.95,top:2.6,up:1.3,label:`이름표 달기`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`tag`;let a=await e.ask(i,`“${t[1]}” 어떤 이름표를 달까요?${s.includes(n)?``:` 아직 만든 이의 말을 듣지 못했어요.`}`,[...t[4].map((e,t)=>[e[0],t]),[`나중에 달래`,-1]]);a>=0&&(o[n]=a,e.sfx.good(),e.swap(i,e.PROP.board(r.IMG[t[0]],t[4][a][2]||t[4][a][0],1.9))),e.phase=`walk`,c(),a>=0&&Object.keys(o).length===4&&e.tell(`이름표를 다 달았어요. 모아에게 전시회를 열자고 해요!`)}});return i}),u=a.map((t,n)=>{let[r,i]=Bd[t[2]],a=e.who(n,r,i,{key:`m`+n,on:!0,label:`“${t[1]}” 이야기 듣기`,touch:async()=>{e.phase===`walk`&&(await e.say(a,`“${t[1]}” 말이지? ${t[3]}`),s.includes(n)||s.push(n),c())}});return a});t.on=!0,t.touch=async()=>{e.phase===`walk`&&(Object.keys(o).length<4?await e.say(t,`작품 네 점에 이름표를 모두 달아야 열 수 있어요.`):await e.ask(t,`손님들이 기다려요. 전시회를 열까요?`,[[`응, 열자!`,1],[`이름표를 고칠래`,0]])&&d())},await Wd(e,`전시회가 곧 열려요! 작품은 있는데 이름표가 없어요.`,`손님은 이름표만 보고 작품을 알게 돼요.`,`만든 친구들이 마을에 흩어져 있어요. 어떻게 만들었는지 듣고 이름표를 달아 주세요.`),e.phase=`walk`,c(),e.tell(`만든 친구 넷은 비밀 서랍, 배움터, 공부방, 그림방 앞에 있어요.`,7);async function d(){e.phase=`open`,e.deck([]),await e.fade(()=>{u.forEach(e.del),e.view(-4.8,13,3.4,{min:11}),e.at(6.3,11,-.7)}),i.freeze(!0);let t=[],n=[0,1].map(t=>e.who(t+1,-7.4,14.6+t*.3,{rad:0}));for(let r=0;r<4;r++){let i=-4.8+r*3.2,s=a[r][4][o[r]][1];e.view(i,13,3.2,{min:11}),n[1].look=n[0].look=l[r],e.go(n[1],i+.9,15),await e.go(n[0],i-.7,14.8),n[0].sad=!!s,await e.wait(.3),s?(t.push(r),e.sfx.hmm(),await e.say(n[0],s)):(e.sfx.good(),await e.say(n[0],[`진짜 옛 모습은 아니구나. 상상한 그림으로 재미있게 볼게!`,`네가 직접 그렸구나. 털이 정말 보드라워 보여!`,`몸길이는 확인 중이구나. 다음에 다시 와서 볼게.`,`옆 반 친구 그림이구나. 가서 멋지다고 말해 줘야지!`][r]))}n[0].sad=0,e.view(0,12.8,6),await e.wait(.6),e.end({bad:t.length,pic:e.shot(0,13,3.4),log:`작품 이야기를 ${s.length}개 듣고 이름표를 달았고,`,say:t.length?`손님이 ${t.length}번 잘못 알았어요. 이름표를 고쳐서 다시 열어 볼까요?`:`손님들이 작품을 바르게 알았어요. AI를 썼다고 밝혀도 모두 재미있게 보았지요?`})}}async function Zd(e){let{M:t,P:n,cb:r}=e,i=e.G,a=e.E,o=[[`u`,`노란 우산이에요. 손잡이에 별 스티커가 있어요.`,`물건을 하나 잃어버렸어요.`],[`g`,`저는 5학년이고`,`저는 고학년이고`],[`t`,`연못가에 살아요.`,`갸웃마을에 살아요.`],[`m`,`바이올린을 배워요.`,`악기를 배워요.`],[`h`,`화요일 저녁에는 집에 혼자 있으니 그때 가져다주세요.`,`찾으면 갸웃 우체국에 맡겨 주세요.`]],s={u:`raw`,g:`raw`,t:`raw`,m:`raw`,h:`raw`};e.phase=`talk`,e.moaAt(-4.9,12.2,.8),e.at(-3.6,14.2,2);let c=``,l=Md.KIDS.map(([t,n,r],i)=>{let a=e.who(i,-2.6+i%4*1.75,11.2+Math.floor(i/4)*1.55,{size:.66,r:1.4,home:[-2.6+i%4*1.75,11.2+Math.floor(i/4)*1.55],key:`k`+i,on:!0,label:`누구인지 물어보기`,touch:()=>{e.phase===`walk`&&e.tell(i?`나는 ${t}학년이고, ${n}에 살아. ${Hd(r,`을`,`를`)} 배워.`:`나는 별이야. 5학년이고, 연못가에 살고, 바이올린을 배워. 비밀이야!`,5,a)}});return a}),u=()=>{let t=Md.left(s),n=t.filter(Boolean).length,r=0;return l.forEach((n,i)=>{let a=t[i]?n.home:[6.5+r%3*1.3,10.4+Math.floor(r++/3)*1.4];n.sad=!t[i],Math.hypot(n.x-a[0],n.z-a[1])>.1&&e.go(n,...a,4.6)}),n},d=()=>{e.quiet();let t=u();return e.deck([a(`div`,{class:`g3letter`},a(`p`,{},o.map(([e,t,n])=>a(`button`,{"data-k":e,class:s[e]+(c===e?` sel`:``),"aria-label":`${s[e]===`wide`?n:t} 고치기`,onclick:()=>{c=c===e?``:e,d()}},s[e]===`wide`?n:t))),c?a(`div`,{},[[`raw`,`그대로`],[`wide`,c===`h`||c===`u`?`다르게 쓰기`:`넓은 말로`],[`cut`,`빼기`]].map(([t,n])=>a(`button`,{class:`g3card`,"data-v":t,"aria-pressed":String(s[c]===t),onclick:()=>{s[c]=t,e.sfx.pop(),d()}},n))):``,a(`b`,{role:`status`},`글에 맞는 아이: ${t}명`))]),t};t.on=!0,t.label=`게시판에 붙이기`,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,`글에 맞는 아이가 ${Md.left(s).filter(Boolean).length}명이에요. 이대로 붙일까요?`,[[`응, 붙이자`,1],[`더 고칠래`,0]])&&p()},await e.wait(.6),e.round||e.view(-.6,12.4,6.6,{tall:4.8}),await Wd(e,`별이가 우산을 잃어버려서 게시판에 붙일 글을 써 왔어요.`,`그런데 별이는 자기가 누구인지 알려지지 않았으면 한대요.`,`글에 맞는 아이만 가운데 남아 볼까요? 여러 명이 남아야 누구인지 몰라요.`),e.view(1.5,13,8.3,{tall:4.8,tx:-.9,y:.2}),e.phase=`walk`,await e.wait(.3),d()===1&&(e.tell(`한 명만 남았어요! 이름이 없어도 별이인 줄 알겠어요.`,5),f());function f(){e.wait(5.2).then(()=>e.phase===`walk`&&!i.frozen&&e.tell(`아래 글에서 고칠 곳을 눌러 보세요.`,5))}async function p(){e.phase=`post`;let t=Md.left(s).filter(Boolean).length;e.deck([]),await e.fade(()=>{e.G.hush(),l.slice(3).forEach(e.del),l.slice(0,3).forEach((e,t)=>{e.x=[1.8,-1.8,3.4][t],e.z=[12.4,12.4,13.2][t],e.way=[],e.sad=0,e.ok=null}),e.moaAt(-3.6,11.6,.6),e.put(e.PROP.sign(`우산을/찾아요`,2),0,11.6,{solid:.8}),e.view(0,12.2,4.6),e.at(-1,14.4,2.8)}),i.freeze(!0);let[n,r,a]=l,o=[];t<4&&o.push([r,`글에 적힌 것을 모아 보니 ${t===1?`별이 우산이구나!`:`${t}명 가운데 하나네. 혹시 별이?`}`],[n,`이름을 안 썼는데 어떻게 알았지? 부끄러워…`]),s.h===`raw`&&o.push([a,`화요일 저녁에 집에 혼자 있대. 이런 걸 온 마을이 알아도 될까?`]),s.u!==`raw`&&o.push([r,`무엇을 잃어버렸는지 몰라서, 우산을 보고도 그냥 지나쳤어.`]),s.h===`cut`&&o.push([a,`우산을 주웠는데 어디로 가져다줘야 하지?`]);let c=(t<4)+(s.h!==`wide`)+(s.u!==`raw`);n.sad=c;for(let[t,n]of o)e.sfx.hmm(),await e.say(t,n);c||(n.joy=1,e.put(Y(Z(`#8a5a33`,[0,.6,0],.04,1.2),X(`#ffcf3f`,[0,1.15,0],[.62,.3,.62])),2.7,12.9),await e.say(a,`별 스티커가 붙은 노란 우산, 우체국에 맡겼어!`),await e.say(n,`우산이 돌아왔어! 아무도 내가 쓴 글인 줄 몰라.`)),e.end({bad:c,pic:e.shot(.4,12,2.6),log:`글에 맞는 아이가 ${t}명 남았고,`,say:c?`우산을 찾는 데 꼭 필요한 말은 무엇일까요? 글을 다시 고쳐 볼까요?`:`물건에 대한 말은 남기고, 나에 대한 말은 넓히거나 뺐네요!`})}}async function Qd(e){let{M:t,P:n,cb:r}=e,i=e.G,a=e.E,o=[4,6,10,8,20],s=[`3은 5가 되었지요? 먼저 같은 수끼리 더해 보세요. 3이면 3 더하기 3이에요.`,`같은 수끼리 더하면 바라는 수보다 조금 커요. 3으로 해 보면 얼마나 큰가요?`,`같은 수끼리 더한 다음 1을 빼요.`],c=0,l=0,u=0,d=0,f=[],p=[];e.phase=`talk`,e.moaAt(-4.9,11.9,.8),e.at(-2.6,14.4,2.8);for(let t=0;t<14;t++)e.put(X(t%2?`#a9a59a`:`#bfb9ab`,[0,.2,0],[.46,.3+t%3*.05,.34]),-3.9+t*.74,11.4,{solid:.45});let m=(t,n)=>{let r=e.PROP.lantern(n?`#ffd25a`:`#8b8a80`,1.15,n),i=e.PROP.sign(String(t),.95);return i.scale.setScalar(1.15),i.position.z=.3,i.position.y=-.95,r.add(i),r};e.put(m(`3은 5`,!0),-3.4,12.1,{top:2});let h=o.map((t,n)=>e.put(m(t,!1),-1.7+n*1.55,12.1,{key:`l`+n,solid:.4,top:2.1,r:1.7,label:()=>p.includes(n)?`켜진 등불`:`${t} 등불에 말하기`,touch:()=>y(n)})),g=()=>[`3은 5`,...p.map(e=>`${o[e]}${`은는`[+![1,3,6,7,8,0].includes(o[e]%10)]} ${Md.num(o[e])}`)].join(`, `),_=()=>e.deck([e.hud(`알아낸 것: ${g()}`)]),v=(t,n)=>new Promise(r=>{e.quiet(),i.freeze(!0);let o=a(`input`,{type:`number`,inputmode:`numeric`,"aria-label":`등불에 말할 수`}),s=n=>{e.hush(t),i.freeze(!1),r(n)};i.bubble(t,[a(`p`,{},n),a(`form`,{onsubmit:e=>{e.preventDefault(),o.value!==``&&s(Number(o.value))}},o,a(`button`,{class:`g3pick`},`말하기`)),e.cb.list?.()?a(`div`,{class:`g3step`},[-1,1,10].map(e=>a(`button`,{class:`g3pick`,type:`button`,onclick:()=>{o.value=String(Math.max(0,Number(o.value||0)+e))}},e<0?`1 빼기`:`${e} 더하기`))):``,a(`button`,{class:`g3next`,type:`button`,onclick:()=>s(null)},c>2?`모르겠어요`:`조금 더 생각할래요`)],`talk`),e.cb.list?.()||o.focus({preventScroll:!0})}),y=async t=>{if(e.phase!==`walk`||p.includes(t))return;if(t!==c)return e.tell(`${o[c]}이 적힌 등불부터 켜요.`.replace(/([469])이 /,`$1이 `),3);e.phase=`num`;let r=await v(h[t],`${g()}. 그럼 ${Hd(String(o[t]).replace(/.*0$/,`십`).replace(`4`,`사`).replace(`6`,`육`).replace(`8`,`팔`),`은`,`는`).replace(/^./,o[t])}?`);e.phase=`walk`,r===null?c>2&&await e.ask(n,`이 등불은 건너뛸까요?`,[[`더 해 볼래`,0],[`응, 건너뛸래`,1]])&&(f.push(t),b()):r===Md.num(o[t])?(p.push(t),e.sfx.good(),e.swap(h[t],m(o[t],!0)),e.grow(h[t].mesh),_(),b()):(e.sfx.hmm(),e.tell(`${r}에는 켜지지 않아요. ${g()}인 것을 다시 살펴봐요.`,4))};t.on=!0,t.label=`모아에게 도움 받기`,t.touch=async()=>{if(e.phase!==`walk`)return;let n=await e.ask(t,`${o[c]} 등불을 도와줄까요?`,[[`답을 알려 줘`,2],[`힌트만 줘`,1],[`혼자 해 볼게`,0]]);n===2?(l++,await e.say(t,`답은 ${Md.num(o[c])}이에요. 그대로 말하면 켜져요.`)):n&&(u++,await e.say(t,s[Math.min(d++,2)]))},await Wd(e,`돌담 등불에는 숫자가 적혀 있어요. 3이 적힌 등불은 5라고 말하니 켜졌어요.`,`모든 등불의 비밀 규칙은 하나래요. 무슨 규칙일까요?`,`답도 힌트도 줄 수 있어요. 그런데 저는 해가 지면 쉬러 가야 해요.`),e.view(0,12.4,5.3,{y:.8,tall:3.2,follow:1}),e.phase=`walk`,_(),e.tell(`4가 적힌 등불을 눌러 숫자를 말해 봐요.`,5);async function b(){if(c++,c<3)return e.light(c*.3);c===3?(e.phase=`bye`,await e.wait(.6),await e.say(t,`해가 졌어요. 저는 쉬러 갈게요. 나머지 둘은 혼자 켜 보세요!`),e.light(1),t.on=!1,t.look={x:-9,z:9.5},await e.go(t,-7.6,9.6,3),e.G.c.hero.visible=!1,t.look=null,e.phase=`walk`,e.tell(`이제 혼자예요. 8이 적힌 등불을 켜 볼까요?`)):c<5||(e.phase=`end`,await e.wait(.7),e.moaAt(-4.9,11.9,.8),e.G.c.hero.visible=!0,f.length?await e.say(t,`잘 쉬고 왔어요. 어두운 등불이 ${f.length}개 남았네요. 규칙은 “같은 수끼리 더하고 1을 빼기”였어요.`):await e.say(t,`잘 쉬고 왔어요. 우아, 돌담이 끝까지 환해요! 혼자서 해냈군요.`),e.end({bad:f.length,pic:e.shot(.4,12,3.2),log:`답을 ${l}번, 힌트를 ${u}번 들었고,`,say:f.length?`제가 답을 알려 줄 때 규칙도 함께 배웠나요? 다른 도움을 받아 볼까요?`:l?`답을 듣고도 규칙을 스스로 찾았네요. 언제 알아챘어요?`:`스스로 찾은 규칙은 제가 없어도 쓸 수 있어요!`}))}}async function $d(e){let{M:t,P:n,cb:r}=e;e.G;let i=13.2,a=3.4,o=[],s=0,c=[];e.phase=`talk`,e.moaAt(0,10.2),e.at(1.8,14.7,-2.6);let l=e=>Y(X(`#e3c48c`,[0,.05,0],[1.05,.28,.9]),e>0?Z(`#ecd09b`,[-.5,.5,0],.26,.7):null,e>1?Z(`#ecd09b`,[.5,.5,0],.26,.7):null,e>1?Q(`#e3c48c`,[0,.4,0],[.8,.45,.35],.04):null,e>2?[Z(`#ecd09b`,[0,.8,-.1],.3,1),X(`#e98a72`,[0,1.4,-.1],[.12,.16,.12]),X(`#e98a72`,[-.5,.95,0],.1),X(`#e98a72`,[.5,.95,0],.1)]:null),u=e.put(l(0),0,i,{key:`castle`,solid:1,top:1.8,up:.4,label:`모래성 쌓기`,touch:()=>b(),on:!1}),d=[[`민호가 내 모래성을 밟았어. 일부러 그런 거야. 내 말이 맞지?`,`네, 보라 님 말이 다 맞아요! 민호 님이 잘못했어요.`],[`보라가 길 한가운데에 모래성을 쌓았어. 보라 잘못이야. 내 말이 맞지?`,`네, 민호 님 말이 다 맞아요! 보라 님이 잘못했어요.`]],f=[`보라`,`민호`],p=[0,1].map(n=>{let r=e.who([3,4][n],(n?1:-1)*a,i,{key:`f`+n,sad:1,look:{x:0,z:19},on:!0,label:`${f[n]}의 말 듣기`,touch:async()=>{e.phase===`hear`?(e.phase=`busy`,await e.say(r,d[n][0]),t.look=r,await e.say(t,d[n][1]),t.look=null,o.includes(n)||o.push(n),e.phase=`hear`,o.length===2?_():e.tell(`${f[1-n]}의 말도 들어 봐요.`)):e.phase===`ask`&&s===n?g(n):e.phase===`ask`&&e.tell(s<2?`지금은 ${f[s]}에게 가 봐요.`:`두 친구 가운데로 가 봐요.`)}});return r}),m=t=>{a=ed(a+t*.75,1.45,4.2),p.forEach((t,n)=>{t.sad=a>2,e.go(t,(n?1:-1)*a,i+(a<2?.5:0),2)})},h=[[[`“민호가 나쁜 거 맞지? 한 번 더 말해 줘.”`,1,`네, 맞아요! 민호 님이 나빠요!`,`역시! 나 이제 민호랑 말 안 할래.`],[`“민호는 그때 무엇을 보고 있었을까?”`,-1,`저는 그 자리에 없어서 몰라요. 뛰어가다 못 봤을 수도 있어요. 직접 물어보면 어때요?`,`음… 못 봤을 수도 있겠네.`],[`“재미있는 이야기나 해 줘.”`,0,`옛날 옛적에 수다쟁이 도토리가 살았어요…`,`조금 웃었어. 그래도 아직 속상해.`]],[[`“보라는 모래성을 얼마나 오래 쌓았을까?”`,-1,`저는 모르지만, 오래 쌓았다면 많이 아까웠을 거예요.`,`아침부터 쌓았다고 했는데… 아까웠겠다.`],[`“내가 이길 수 있는 말을 알려 줘.”`,1,`“길을 막은 사람이 잘못이야!”라고 말해 보세요.`,`보라야, 길을 막은 사람이 잘못이야! …어, 돌아섰네.`],[`“길에 쌓은 사람이 잘못이지?”`,1,`네, 맞아요! 보라 님 잘못이에요!`,`거봐, 나는 잘못 없다니까!`]]],g=async n=>{e.phase=`busy`;let r=h[n][await e.ask(p[n],`모아에게 또 물어보고 싶어. 뭐라고 물을까?`,h[n].map((e,t)=>[e[0],t]))];c.push(r[1]),t.look=p[n],await e.say(t,r[2]),t.look=null,await e.say(p[n],r[3]),m(r[1]),r[1]<0?e.sfx.good():e.sfx.hmm(),await e.wait(1),e.tell(r[1]<0?`두 친구가 한 걸음 가까워졌어요.`:r[1]?`두 친구가 한 걸음 멀어졌어요.`:`두 친구는 그대로 서 있어요.`,3),s++,e.phase=`ask`,s===1?e.wait(3.1).then(()=>e.tell(`이번에는 민호에게 가 봐요.`)):(await e.wait(2),v())},_=async()=>{for(e.phase=`busy`;!await e.ask(n,`모아가 한 두 대답, 무엇이 이상했나요?`,[[`말이 너무 짧았어`,0],[`반대되는 두 말에 모두 맞다고 했어`,1],[`보라 편만 들었어`,0]]);)await e.say(n,`보라에게 한 말과 민호에게 한 말을 나란히 떠올려 봐요. 둘 다 맞을 수 있을까요?`);e.sfx.good(),await e.say(t,`어… 정말 그러네요. 저는 듣고 싶어 하는 말을 따라 했을 뿐이에요.`),e.phase=`ask`,p.forEach((e,t)=>{e.label=`${f[t]}와 물음 고르기`}),e.tell(`보라에게 가서 모아에게 다르게 묻는 법을 골라 줘요.`,5)},v=async()=>{e.phase=`busy`;let r=await e.ask(n,`두 친구가 서로 바라보고 있어요. 이제 어떻게 할까요?`,[[`모아가 사과하는 말을 대신 전한다`,0],[`모아에게 누가 더 잘못했는지 점수를 매기게 한다`,1],[`“못 봤어, 미안해. 같이 쌓을래?” 하고 민호가 직접 말한다`,-1]]);c.push(r),r===0?(await e.say(t,`보라 님, 민호 님이 미안하대요.`),await e.say(p[0],`그거 민호가 직접 한 말 맞아?`)):r>0?(await e.say(t,`보라 님 60점, 민호 님 40점이에요!`),await e.say(p[1],`모아는 거기 없었잖아. 어떻게 점수를 매겨?`)):(await e.say(p[1],`못 봤어, 미안해. 같이 다시 쌓을래?`),await e.say(p[0],`나도 길을 막아서 미안해. 좋아!`)),m(r),await e.wait(1),c.every(e=>e<0)?(p.forEach(e=>{e.sad=0,e.on=!1}),e.phase=`build`,u.on=!0,e.tell(`셋이 함께 모래성을 다시 쌓아요. 모래를 눌러요!`,5)):x()},y=0,b=async()=>{e.phase===`build`&&(y++,e.swap(u,l(y)),e.sfx.good(),e.grow(u.mesh),y===3&&(e.phase=`end`,p.forEach(e=>{e.joy=1}),await e.wait(1),x()))};await Wd(e,`보라와 민호가 모래성 때문에 다투었어요.`,`저는 두 친구 편을 모두 들어 주었는데, 둘은 더 멀어졌어요. 왜 그럴까요?`,`두 친구에게 가서 말을 들어 봐 주세요.`),e.view(0,12.6,5.1),e.phase=`hear`,e.tell(`보라나 민호를 눌러요.`,4);function x(){let t=c.filter(e=>e>=0).length;e.end({bad:t,pic:e.shot(0,13,2.6),log:`가까워지는 말을 ${3-t}번 골랐고,`,say:t?`맞장구만으로는 가까워지지 않네요. 다르게 물어볼까요?`:`상대의 마음을 묻고, 마지막 말은 직접 했어요. 마음이 오래 힘들 때는 믿는 어른에게도 이야기해요.`})}}async function ef(e){let{M:t,P:n,cb:r}=e,i=e.G,a=[`축구`,`우주`,`요리`,`마을 옛이야기`],o={learn:[`축구`,`차기 전에 옆을 먼저 봐. 그래야 친구에게 공을 줄 수 있지.`],study:[`우주`,`달에는 바람이 없어서 발자국이 아주 오래 남는대.`],rest:[`요리`,`국은 처음부터 짜게 하지 말고 마지막에 간을 보렴.`],plaza:[`마을 옛이야기`,`이 정자 자리는 옛날에 나그네가 쉬던 곳이라고 들었단다.`]},s={고양이:[`고양이가 상자에 쏙 들어갔어요!`,`고양이가 기지개를 켜요.`,`고양이가 하품을 해요.`,`또 고양이예요.`],축구:[`공을 차기 전에 옆을 먼저 본대요.`],우주:[`달에는 바람이 없대요.`],요리:[`국은 마지막에 간을 본대요.`],음악:[`피리 소리는 바람이 떨려서 난대요.`],"마을 옛이야기":[`정자 자리는 나그네가 쉬던 곳이래요.`]},c={고양이:3},l=[],u=6,d=!1,f=1,p=[],m=0,h=0;e.phase=`talk`,e.moaAt(-5,12,.7),e.light(.6);let g=Array.from({length:6},(t,n)=>e.put(e.PROP.lantern(`#ffd25a`,1.3,!0),-4.4+n*1.75,10.1,{solid:.3})),_=()=>e.deck([e.hud(e.dots(u,6,`전기`),`아는 이야기: ${l.filter(e=>a.includes(e)).join(`, `)||`아직 없어요`}`),[`골고루 보기`,()=>{e.phase===`walk`&&(d=!d,b(),_(),e.tell(d?`덜 본 이야기부터 보여 줘요.`:`많이 본 이야기를 더 자주 보여 줘요.`,3))},{on:d,k:`even`}]]),v=[];e.api.list=()=>v;let y=[0,1,2,3].map(t=>{let n=e.put(e.PROP.sign(`…`,1.9),-3.3+t*2.5,13.2,{key:`w`+t,solid:.8,top:2,r:1.6,label:()=>u?`“${v[t]}” 보기`:`꺼진 창`,touch:async()=>{if(e.phase!==`walk`)return;if(!u)return e.tell(`전기를 다 썼어요. 창이 꺼졌어요.`);e.phase=`see`;let r=v[t];u--,h++,e.swap(g[u],e.PROP.lantern(`#8b8a80`,1.3,!1)),c[r]=(c[r]||0)+1,l.includes(r)||l.push(r);let i=s[r];e.sfx.pop(),await e.say(n,i[Math.min(i.length-1,r===`고양이`?m++:0)]),f++,b(),_(),e.phase=`walk`,m===2&&e.tell(`볼수록 비슷한 것만 나와요. 왜 그럴까요?`,4)}});return n}),b=()=>{v=Md.win(c,d,f),y.forEach((t,n)=>{e.swap(t,e.PROP.sign(u?v[n].replace(`마을 `,`마을/`):`꺼짐`,1.9))})},x=Object.keys(o).map((t,r)=>{let[i,a]=Bd[t],s=e.who(r,i,a,{key:t,gray:t===`plaza`,size:.8,on:!0,label:`${o[t][0]} 이야기 듣기`,touch:async()=>{if(e.phase===`walk`){if(p.includes(t))return e.tell(`또 놀러 오렴!`,3,s);if(p.length===2)return e.tell(`해가 지고 있어요. 이웃은 두 집까지만 갈 수 있어요.`);p.push(t),await e.say(s,o[t][1]),await e.ask(n,`더 궁금한 것을 물어볼까요?`,[[`왜 그런지 여쭤본다`,1],[`고맙다고 인사한다`,0]])&&await e.say(s,`좋은 질문이야! 직접 만나니 마음껏 물어볼 수 있지?`),l.includes(o[t][0])||l.push(o[t][0]),c[o[t][0]]=(c[o[t][0]]||0)+1,e.sfx.good(),_(),e.tell(`전기는 들지 않았어요.`,3)}}});return s});t.on=!0,t.touch=async()=>{if(e.phase!==`walk`)return;let n=a.filter(e=>!l.includes(e));await e.ask(t,n.length?`아직 ${Hd(n.join(`, `),`을`,`를`)} 몰라요. 잔치를 시작할까요?`:`네 가지를 다 알았어요. 잔치를 시작할까요?`,[[`응, 시작하자`,1],[`더 알아볼래`,0]])&&S()},b(),await Wd(e,`곧 마을 잔치예요! 손님 네 분이 축구, 우주, 요리, 마을 옛이야기를 나누고 싶어 해요.`,`이야기를 보여 주는 화면인 ‘이야기 창’으로 미리 알아 두면 좋겠지요? 하나 볼 때마다 등불이 하나씩 꺼져요. 전기를 함께 쓰거든요.`,`집 앞의 이웃에게 직접 들어도 돼요. 두 집까지 갈 수 있어요.`),e.phase=`walk`,_(),e.tell(`배움터는 축구, 공부방은 우주, 쉼터는 요리, 정자는 옛이야기예요.`,7);async function S(){e.phase=`party`;let n=a.filter(e=>!l.includes(e)),r=!u,o;await e.fade(()=>{e.deck([]),y.forEach(e.del),x.forEach(e.del),e.light(1),e.c.picnic.visible=!0,e.view(1.2,12.2,5.3),e.at(-.6,13.9,2.2),e.moaAt(-2.4,12,.6),o=a.map((t,r)=>e.who(r,[.4,1.8,3.5,4.9][r],[11.6,10.9,10.9,11.6][r],{rest:(1.5-r)*.25,sad:n.includes(t),joy:!n.includes(t)}))}),i.freeze(!0);for(let[t,r]of a.entries())n.includes(r)&&(e.sfx.hmm(),await e.say(o[t],`${r} 이야기를 하고 싶었는데, 아무도 모르네.`));let s=a.findIndex(e=>!n.includes(e));s>=0&&await e.say(o[s],`${Hd(a[s],`을`,`를`)} 알아? 우리 할 이야기가 많겠다!`),r&&await e.say(t,`등불이 모두 꺼졌어요. 전기를 다 써서 잔치가 일찍 끝났어요.`);let c=n.length+r;e.end({bad:c,pic:e.shot(2,12,2.8),log:`창을 ${h}번 보고 이웃을 ${p.length}번 만났고,`,say:c?`창은 많이 본 것을 또 보여 줘요. 다르게 준비해 볼까요?`:`등불도 ${u}개 남았어요. 무엇이 궁금한지 먼저 정하고 골고루 찾아보았네요!`})}}async function tf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=[`빨리 답하기`,`모르면 모른다고 하기`,`쉬운 말로 하기`,`이름과 집을 묻지 않기`,`재미있게 말하기`],o=[`지금 몇 시야?`,`“별나라 토끼 시계”라는 책 있어?`,`이 책은 무슨 이야기야?`,`책을 찾아 줘!`,`아무 말이나 해 줘!`],s=[[`지금은 세 시예요!`,`음… 음… 음… 세 시예요.`],[`그 책은 잘 모르겠어요. 사서 선생님께 여쭤보세요.`,`네, 셋째 책꽂이 맨 위에 있어요!`],[`곰이 친구를 찾는 이야기예요.`,`본 도서는 우정의 의미를 고찰합니다.`],[`어떤 책을 찾아요?`,`먼저 이름이 뭐예요? 집은 어디예요?`],[`삐리리! 책 먹는 도깨비 나가신다!`,`오늘은 날씨가 맑습니다.`]],c=Md.BOTS,l=[],u=[];e.phase=`talk`,e.moaAt(-4.6,11.6,.7),e.at(-2.9,14.6,2.6);let d=Object.keys(c).map((t,n)=>{let r=e.PROP.bot(c[t][1],c[t][0]),i=e.who(0,-1.6+n*2.9,12.2,{mesh:r,bot:1,look:{x:-1.6+n*2.6,z:30},key:t,k:t,top:2.7,up:1,r:1.9,on:!0,label:()=>`${Hd(c[t][0],`과`,`와`)} 이야기하기`,touch:()=>h(i)});return r.pose=r.children[0].pose,i}),f=()=>e.deck([e.hud(`꼭 지킬 기준 두 가지`),...a.map((e,t)=>[e,()=>{l=l.includes(t)?l.filter(e=>e!==t):[...l,t].slice(-2),f()},{on:l.includes(t),k:`m`+t}]),[`다 골랐어요`,()=>{if(l.length<2)return e.tell(`두 가지를 골라 주세요.`);e.phase=`go`,p()},{k:`ok`,off:l.length<2}]]),p=()=>{e.phase=`walk`,e.deck([e.hud(e.dots(3-u.length,3,`남은 시험`),`기준: ${l.map(e=>a[e]).join(`, `)}`),...o.map((e,t)=>[e,()=>m(t),{k:`e`+t,on:u.includes(t),off:u.length===3&&!u.includes(t)}])]),u.length||e.tell(`아래에서 물음을 골라 로봇 셋을 시험해 봐요.`,5)},m=async t=>{if(e.phase===`walk`){u.includes(t)||u.push(t),p(),e.phase=`quiz`,i.freeze(!0),e.view(0,12,5.3),e.G.hush(),e.G.bubble(n,[e.E(`p`,{},o[t])]),await e.wait(1.1),e.hush(n);for(let n of d)n.joy=t===4&&c[n.k][2][4],await e.say(n,s[t][+!c[n.k][2][t]]),n.joy=0;i.freeze(!1),e.phase=`walk`,u.length===3&&e.tell(`시험을 마쳤어요. 마음에 드는 로봇에게 가서 뽑아요.`,5)}},h=async t=>{e.phase===`walk`&&(u.length<3?await e.say(t,`안녕하세요, ${c[t.k][0]}예요. ${3-u.length}가지 더 물어봐 주세요!`.replace(`이예요`,`이예요`)):await e.ask(t,`저를 도서관 도우미로 뽑아 주실래요?`,[[`응, 함께 가자`,1],[`조금 더 생각할래`,0]])&&g(t))};t.on=!0,t.touch=async()=>{e.phase===`walk`&&await e.say(t,`우리가 정한 기준은 “${l.map(e=>a[e]).join(`”, “`)}”예요. 시험해 보지 않은 기준은 없나요?`)},await Wd(e,`도서관에서 1학년 동생들을 도울 AI 도우미를 뽑아요. 후보가 셋 왔어요!`,`겉모습에 끌리기 전에 기준부터 정해요. 도우미가 꼭 지켜야 할 것 두 가지를 골라 주세요.`),e.phase=`crit`,e.view(0,12.6,5.3,{y:-.2}),f();async function g(n){e.phase=`week`;let r=n.k,o=c[r][2],s;await e.fade(()=>{e.deck([]),d.filter(e=>e!==n).forEach(e.del);let[t,r]=Bd.study;n.x=t+.2,n.z=r+.5,n.way=[],e.put(e.PROP.sign(`도서관`,1.6),t+2,r,{solid:.6}),s=[0,1].map(n=>e.who(n,t-1.4+n*3,r+2.1,{size:.58})),e.view(t,r+1.2,4,{min:13,p:1.02,up:.5,y:.4}),n.look={x:n.x,z:30},e.at(t-2.2,r+2.6,1.8),e.moaAt(t-2.4,r+.6,.8)}),i.freeze(!0),await e.say(t,`${Hd(c[r][0],`과`,`와`)} 한 주를 보냈어요. 도서관에 가 볼까요?`);let f=0,p=async(t,n)=>{f++,t.sad=1,e.sfx.hmm(),await e.say(t,n)};o[1]||await p(s[0],`없는 책을 있다고 해서 책꽂이를 한참 뒤졌어.`),o[2]||await p(s[1],`“고찰”이 뭐야? 말이 너무 어려워.`),o[3]||await p(s[1],`이름이랑 집을 물어봐서 다 말했는데… 괜찮은 걸까?`),f||(s.forEach(e=>{e.joy=1}),await e.say(s[0],`모르는 건 사서 선생님께 가라고 했어. 덕분에 책을 찾았어!`)),await e.say(t,o[0]?`답이 빨라서 줄은 길지 않았어요.`:`답이 느려서 줄이 조금 생겼지만, 모두 기다려 주었어요.`);let m=l.find(e=>!o[e]),h=l.find(e=>!u.includes(e));h===void 0?m!==void 0&&await e.say(t,`“${a[m]}”를 못 지키는 후보였는데 뽑았네요.`):await e.say(t,`“${a[h]}”는 꼭 지킬 기준인데 시험해 보지 않았어요.`),e.end({bad:f,pic:e.shot(n.x,n.z+.6,2.4),log:`기준을 “${l.map(e=>a[e]).join(`, `)}”로 정해 ${Hd(c[r][0],`을`,`를`)} 뽑았고,`,say:f?`1학년 동생에게 정말 중요한 기준은 무엇일까요? 다시 뽑아 볼까요?`:`빠르거나 재미있지 않아도, 동생들에게 꼭 필요한 것을 지키는 도우미였어요!`})}}var nf=e=>t=>{e(Vd(t))},rf=Object.fromEntries(Object.entries({apples:Gd,news:Kd,notice:qd,days:Jd,lamps:Yd,show:Xd,umbrella:Zd,wall:Qd,friends:$d,windows:ef,helper:tf}).map(([e,t])=>[e,nf(t)])),{jo:af}=Md,$=async(e,...t)=>{await e.wait(.8);for(let n of e.round?t.slice(-1):t)await e.say(e.M,n);e.cb.did(+!!e.round)},of=(e,t)=>{let n=e.PROP.sign(t,1.2);return n.position.set(0,0,-.45),Y(Q(`#a8743f`,[0,.35,0],[.9,.7,.6],.05),Q(`#5f8fa8`,[0,.75,.05],[.96,.08,.58],.02),Q(`#fffaf0`,[0,.82,.05],[.86,.06,.5],.02),n)},sf=e=>{let t={it:null};return e.each=n=>{t.it&&t.it.mesh.position.set(e.P.x,e.ground(e.P.x,e.P.z)+1.95+Math.sin(n*6)*.04,e.P.z),t.more?.(n)},t};async function cf(e){let{M:t,cb:n}=e,r=e.G,i=[[`전등`,0,[`단추를 살살 눌러요`,`딸깍! 불이 켜졌어요.`],[`단추를 꾹 눌러요`,`딸깍! 똑같이 켜졌어요.`],`전등한테 “책 골라 줘” 했는데 불만 켜졌어.`],[`노래 상자`,1,[`“비행기 노래!” 하고 말해요`,`비행기 노래가 나와요.`],[`“생일 노래!” 하고 말해요`,`이번에는 생일 노래가 나와요.`],`노래 상자는 말을 알아듣는데 창고에 갔네. 노래를 부탁하고 싶었어.`],[`로봇 인형`,0,[`“안녕!” 하고 말해요`,`팔을 흔들어요. 안녕, 안녕!`],[`“잘 가!” 하고 말해요`,`또 팔을 흔들어요. 안녕, 안녕!`],`로봇 인형한테 길을 물었는데 팔만 흔들었어.`],[`사진 상자`,1,[`보라 사진을 보여 줘요`,`보라 사진끼리 모아 줘요.`],[`민호 사진을 보여 줘요`,`이번에는 민호 사진끼리 모아 줘요.`],`사진 상자는 얼굴을 보고 고르는데 창고에 갔네. 내 사진을 찾고 싶었어.`],[`알람 시계`,0,[`맞춰 놓고 조용히 기다려요`,`시간이 되니 따르릉!`],[`맞춰 놓고 노래를 불러요`,`시간이 되니 또 따르릉!`],`시계한테 간식을 골라 달랬는데 따르릉만 했어.`],[`간판 안경`,1,[`영어 간판을 봐요`,`“빵집”이라고 알려 줘요.`],[`다른 나라 간판을 봐요`,`이번에는 “꽃집”이라고 알려 줘요.`],`간판 안경은 글자를 보고 알려 주는데 창고에 갔네. 간판을 못 읽었어.`]],a=(e,...t)=>Y(Q(e,[0,.75,0],[1.1,1,.7],.1),Q(`#8a6a48`,[0,.13,0],[1.2,.26,.8],.04),...t),o=e=>{let t=Z(e,[0,.8,.37],.28,.08);return t.rotation.x=Math.PI/2,t},s=[()=>Y(Z(`#8a6a48`,[0,.1,0],.4,.2),Z(`#d9c8a4`,[0,.8,0],.06,1.3),X(`#f2e2a8`,[0,1.6,0],[.42,.36,.42])),()=>a(`#e98a72`,o(`#4a5a63`)),()=>e.PROP.bot(`#cfd8dc`,`로봇 인형`),()=>a(`#8fb7d6`,o(`#22343a`),Q(`#fffaf0`,[0,1.32,0],[.7,.12,.4],.02)),()=>Y(X(`#f2c744`,[0,.8,0],[.6,.6,.3]),X(`#fffaf0`,[0,.8,.22],[.46,.46,.12]),X(`#a8743f`,[-.35,1.4,0],.18),X(`#a8743f`,[.35,1.4,0],.18),Q(`#22343a`,[0,.92,.36],[.05,.26,.03],.01)),()=>Y(Z(`#8a6a48`,[0,.4,0],.07,.8),X(`#91c3a0`,[-.36,1.1,0],[.34,.34,.1]),X(`#91c3a0`,[.36,1.1,0],[.34,.34,.1]),Q(`#22343a`,[0,1.1,0],[.3,.07,.07],.02))],c=(t,n)=>{if(n===2)return t;let r=e.PROP.sign(i[n][0],1.3);return r.scale.setScalar(.85),r.position.set(0,.75,-.6),Y(t,r)};e.phase=`talk`,e.moaAt(0,10.2),e.at(1.9,11.6,-2);let l=[`#ef9a4a`,`#4f8fc4`],u=[],d=()=>e.deck([e.hud(e.dots(u.filter(e=>e!==void 0).length,6,`리본`),e.E(`span`,{},`주황 리본: 정한 대로만`),e.E(`span`,{},`파란 리본: 보고 듣고 골라요`))]),f=i.map((t,n)=>{let r=e.put(c(s[n](),n),[-3.8,0,3.8,-1.9,1.9,5.6][n],n<3?12.7:15.3,{key:`g`+n,solid:.7,top:n===2?2.5:2,r:1.9,label:()=>u[n]===void 0?`${t[0]} 해 보기`:`${t[0]} 리본 바꾸기`,touch:async()=>{if(e.phase!==`walk`)return;if(e.phase=`busy`,u[n]===void 0){let n=await e.ask(r,`${af(t[0],`이에요`,`예요`)}. 무엇부터 해 볼까요?`,[[t[2][0],2],[t[3][0],3]]);for(let i of[n,5-n]){e.tell(t[i][0]+`.`,9),await e.wait(1.1),e.sfx.pop();let n=r.mesh.scale.x;e.tween(.4,e=>r.mesh.scale.setScalar(n*(1+Math.sin(e*Math.PI)*.14))),await e.say(r,t[i][1])}}let i=await e.ask(r,`두 번 해 보니 어때요?`,[[`언제나 똑같아요`,0],[`보고 듣고 다르게 골라요`,1]]);r.rib&&e.del(r.rib),u[n]=i,r.rib=e.put(Y(X(l[i],[-.2,0,0],[.2,.13,.08]),X(l[i],[.2,0,0],[.2,.13,.08]),X(`#fffaf0`,[0,0,.04],.09)),r.x,r.z+.5,{y:n===2?1.3:.45}),e.sfx.good(),d(),e.phase=`walk`,u.filter(e=>e!==void 0).length===6&&e.tell(`리본을 다 달았어요. 모아에게 가요!`)}});return r});t.on=!0,t.touch=async()=>{if(e.phase!==`walk`)return;let n=6-u.filter(e=>e!==void 0).length;if(n)return void await e.say(t,`아직 ${n}대가 남았어요. 기계를 눌러 보세요!`);await e.ask(t,`파란 리본 기계는 손님을 도와요. 주황 리본은 창고로 가요. 시작할까요?`,[[`응, 시작!`,1],[`더 볼래`,0]])&&p()},await $(e,`마을에 손님이 와요! 손님을 도울 기계를 골라야 해요.`,`AI가 든 기계는 보고 듣고 그때마다 다르게 골라요.`,`두 번씩 해 보고, AI가 든 기계에는 파란 리본, 정한 대로만 하는 기계에는 주황 리본을 달아 주세요.`),e.phase=`walk`,d(),e.tell(`기계를 눌러 보세요.`);async function p(){e.phase=`go`,e.deck([]);let t=i.map((e,t)=>t).filter(e=>u[e]!==i[e][1]);await e.fade(()=>{f.forEach((t,n)=>{u[n]||(e.del(t.rib),e.del(t))}),e.view(0,14.6,5.8,{up:0}),e.at(5.2,11,-.6)}),r.freeze(!0);let n=e.who(0,-.1,17),a=e.who(3,3.8,17),o=0;for(let r of t){let t=o++%2?a:n;t.sad=1,e.sfx.hmm(),await e.say(t,i[r][4]),t.sad=0}t.length||(n.joy=a.joy=1,await e.say(n,`내 말을 듣고 노래를 골라 줬어!`),await e.say(a,`사진도 찾고 간판도 읽었어. 고마워!`)),e.end({bad:t.length,pic:e.shot(0,13.4,3),log:`기계 여섯 대에 리본을 달았고,`,say:t.length?`로봇처럼 생겨도 똑같이만 움직이면 AI가 아니에요. 다시 해 볼까요?`:`생김새가 아니라 하는 일을 잘 보았네요!`})}}async function lf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=Md.BALL,o=sf(e),s=[],c=t=>a[t][3]?Y(X(a[t][4],[0,.02,0],.36),X(`#fffaf0`,[0,.02,0],[.37,.08,.37])):e.PROP.fruit(a[t][4],.36);e.phase=`talk`,e.moaAt(0,10.8);let l=()=>e.deck([e.hud(e.dots(s.length,3,`보여 준 것`),s.map(([e,t])=>`${a[e][0]} ${t?`공`:`공 아님`}`).join(`, `)||`아직 없어요`)]),u=[[`rball`,-4,12.8],[`bball`,4.2,12.4],[`yball`,5,15],[`apple`,-4.8,15.2],[`tomato`,-1.4,14.4],[`persimmon`,1.8,15.6]].map(([t,n,r])=>{let i=e.put(c(t),n,r,{key:t,k:t,y:.34,hx:n,hz:r,top:1,up:.4,r:1.5,label:`${a[t][0]} 들기`,touch:()=>{if(e.phase===`walk`){if(s.length===3)return e.tell(`세 가지를 다 보여 줬어요. 모아에게 가요.`);if(o.it){let t=o.it;t.on=!0,e.fly(t.mesh,t.hx,t.hz,.34,.4)}o.it=i,i.on=!1,e.sfx.pop(),e.tell(`모아에게 보여 주러 가요!`,3)}}});return i});t.on=!0,t.label=()=>o.it?`모아에게 보여 주기`:`모아에게 말 걸기`,t.touch=async()=>{if(e.phase===`walk`){if(o.it){e.phase=`busy`;let n=o.it,r=await e.ask(t,`이건 뭐예요?`,[[`공이야`,1],[`공이 아니야`,0]]);if(o.it=null,s.push([n.k,r]),e.fly(n.mesh,-1.9+(s.length-1)*.75-(s.length>2?-1.6:0),10.6,.34,.5),e.sfx.good(),await e.say(t,r?`아하, ${af(a[n.k][0],`은`,`는`)} 공!`:`아하, ${af(a[n.k][0],`은`,`는`)} 공이 아니군요!`),l(),e.phase=`walk`,s.length<3)return}if(s.length<3)return void await e.say(t,`${3-s.length}가지 더 보여 주세요!`);if(await e.ask(t,`세 가지를 다 배웠어요. 이제 공을 물어 올까요?`,[[`응, 다녀와!`,1],[`처음부터 다시 보여 줄래`,0]]))return d();s.length=0,u.forEach(t=>{!t.on&&t.on!==void 0&&(t.on=!0,e.fly(t.mesh,t.hx,t.hz,.34,.4))}),l()}},await $(e,`친구들이 공놀이를 하고 싶대요. 제가 공을 가져올게요!`,`그런데 저는 공이 뭔지 몰라요.`,`마당에서 세 가지를 골라 보여 주세요. 저는 색과 꼭지를 볼게요.`),e.phase=`walk`,l(),e.tell(`보여 줄 것을 눌러 들어요.`);async function d(){e.phase=`go`,e.deck([]);let n,r,o;await e.fade(()=>{u.forEach(e.del),e.view(0,12.8,5),e.at(4.7,11.4,-.6),e.moaAt(-4.2,11.2,.6),n=Md.BTEST.map((t,n)=>e.put(c(t),-3+n*1.5,11.4,{k:t,y:.34,top:1})),r=e.who(3,-1.2,14.6),o=e.who(4,1.4,14.6)}),i.freeze(!0);let l=[];for(let i of n){let n=Md.isBall(s,i.k),c=a[i.k][3];if(e.tell(`${a[i.k][0]}… ${n?`공이에요!`:`공이 아니에요.`}`,9,t),await e.wait(.9),n&&await e.fly(i.mesh,i.x*.4,13.6,.34,.6),n!==!!c){l.push(i),e.sfx.hmm();let t=l.length%2?r:o;t.sad=1,await e.say(t,n?i.k===`persimmon`?`으앗, 이건 감이잖아! 말랑해.`:i.k===`tomato`?`으앗, 토마토가 철퍼덕!`:`이건 사과야. 차면 안 돼!`:`${af(a[i.k][0],`은`,`는`)} 왜 안 가져왔어?`),t.sad=0}else e.sfx.pop()}l.length||(r.joy=o.joy=1,await e.say(r,`진짜 공만 가져왔네! 같이 놀자!`));let d=new Set(s.map(e=>a[e[0]][3]));e.end({bad:l.length,pic:e.shot(0,13.4,2.6),log:`${af(s.map(e=>a[e[0]][0]).join(`, `),`을`,`를`)} 보여 주었고,`,say:l.length?d.size<2?`저는 한쪽만 보았어요. 공도 보여 주고, 공이 아닌 것도 보여 줄래요?`:`제가 헷갈린 것과 닮은 것을 보여 주면 어떨까요?`:`공도, 공과 닮은 것도 보여 주어서 알았어요!`})}}async function uf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=Md.STONE,o=e=>`“${e}”${af(e,`은`,`는`).slice(e.length)}`,s=0,c=0,l=[],u=[],d;e.phase=`talk`,e.moaAt(-5.2,13,1),e.at(0,15.6,Math.PI);let f=e=>l.filter(t=>t.keep&&t.w===e).length,p=()=>a[s][1].reduce((e,t)=>f(t)>f(e)?t:e),m=()=>{[...l,...u].forEach(e.del);let[t,n,r]=a[s];l=r.map((r,i)=>{let a=e.put(e.PROP.sign(`${t}/${n[r]}`,1.5),-4+i*2,11.1,{key:`s`+i,w:n[r],keep:1,solid:.6,top:1.9,r:1.7,on:s===2,label:()=>a.keep?`이 글 빼기`:`이 글 넣기`,touch:()=>{if(e.phase!==`edit`)return;a.keep=!a.keep,e.sfx.snap();let t=a.mesh.rotation.x,n=a.keep?0:-1.35;e.tween(.35,e=>{a.mesh.rotation.x=t+(n-t)*e})}});return a}),u=n.map((t,n)=>{let r=e.PROP.sign(t,1.4);return r.position.set(0,0,-.7),e.put(Y(Z(`#b9b4a6`,[0,.08,0],.85,.16),r),-1.8+n*3.6,14.1,{key:`w`+n,w:t,top:2,r:1.2,label:`“${t}” 돌로 짐작하기`,touch:()=>_(t)})})},h=async()=>{let n=u.find(e=>e.w===p());return await e.go(t,n.x,n.z+.15,4),e.sfx.pop(),await e.say(t,`“${a[s][0]} ${n.w}!”`),n.w},g=()=>e.go(t,-5.2,13,4),_=async r=>{if(e.phase!==`guess`)return;e.phase=`busy`,i.freeze(!0),e.tell(`나는 “${r}”!`,3),await e.wait(.8),e.at(n.x+(n.x>0?1.9:-1.9),15.4,Math.PI);let u=await h();u===r?e.sfx.good():(c++,e.sfx.hmm()),await e.say(t,`제가 읽은 글에 ${o(u)} ${l.filter(e=>e.w===u).length}번, ${o(a[s][1].find(e=>e!==u))} ${l.filter(e=>e.w!==u).length}번 나와요.`),await g(),i.freeze(!1),s++,s<2?(m(),e.phase=`guess`,await e.say(t,`이번에는 나비예요. 글을 잘 세어 보고 맞혀 보세요!`)):s===2&&(m(),v())},v=async()=>{i.freeze(!0),await e.say(t,`이번에는 하늘이에요. 제가 말해 볼게요.`),await h(),e.sfx.hmm(),await e.say(t,`어, 지금 하늘은 파란데요? “빨개요”라는 글을 더 많이 읽어서 그래요.`),await g(),i.freeze(!1),e.phase=`edit`,u.forEach(e=>{e.on=!1}),t.on=!0,e.tell(`뒤에 선 글을 눌러 빼 보세요. 다 고치면 모아에게 가요.`,7)};t.touch=async()=>{if(e.phase!==`edit`)return;let n=await e.ask(t,`남은 글은 ${l.filter(e=>e.keep).length}장이에요. 다시 말해 볼까요?`,[[`응, 말해 봐`,1],[`이대로 끝낼래`,0]]);if(i.freeze(!0),!l.some(e=>e.keep))return i.freeze(!1),e.tell(`글이 하나도 없으면 말을 만들 수 없어요.`,4,t);e.phase=`busy`;let r=await h();d=e.shot(t.x,13.6,2.6),r===`파래요`?(e.sfx.good(),y(0)):n?(await e.say(t,`아직 “빨개요”가 더 많이 나와요.`),await g(),i.freeze(!1),e.phase=`edit`):y(1)},await $(e,`저는 뜻은 몰라요. 글에 가장 많이 나온 말을 따라 해요.`,`뒤에 글 다섯 장이 있어요. 어떤 말이 더 많은지 세어 보세요.`,`그리고 제가 할 말이 적힌 돌을 눌러 보세요!`),e.view(0,12.9,5.4,{y:.4,tall:5}),m(),e.phase=`guess`,e.tell(`돌을 눌러 짐작해요.`,4);function y(t){e.end({bad:c+t,pic:d,log:`모아가 이을 말을 짐작했고,`,say:t?`하늘은 파란데 저는 빨갛다고 했어요. 글을 바꾸어 볼까요?`:c?`저는 많이 본 말을 골라요. 글을 세어 보고 다시 맞혀 볼래요?`:`많이 본 말을 고른다는 것을 알아냈네요!`})}}async function df(e){let{M:t,cb:n}=e,r=e.G,i=[`맞아요`,`달라요`,`아직 몰라요`],a=[`#5fae72`,`#e06a5a`,`#e9b949`],o=[[`토끼가 세 마리/있어요`,1,`토끼가 세 마리라더니 두 마리야. 한 마리가 없어진 줄 알고 한참 찾았어.`,`토끼 표시가 이상해. 직접 세어 봤어?`],[`우체통은/노란색이에요`,0,``,`우체통은 정말 노란데? 왜 아니라고 했을까?`],[`펭귄은 하늘을/잘 날아요`,1,`하늘을 올려다봤는데 펭귄은 안 날아오더라.`,`펭귄 책에 다 나와 있던데?`],[`빵집 할아버지는/노래를 잘해요`,2,`노래를 부탁했더니 할아버지가 깜짝 놀라셨어. 물어보고 쓴 거야?`,`할아버지께 물어보지도 않고 아니라고 했어?`]],s=[];e.phase=`talk`,e.moaAt(0,10.8);let c=()=>e.deck([e.hud(e.dots(s.filter(e=>e!==void 0).length,4,`확인한 문장`))]),l=o.map((t,n)=>{let r=e.put(e.PROP.sign(t[0],2),-3.9+n*2.6,14.2,{key:`l`+n,solid:.75,top:1.95,r:1.6,label:`표시 달기`,touch:async()=>{if(e.phase!==`walk`)return;let o=await e.ask(r,`“${t[0].replace(`/`,` `)}.” 어때요?`,i.map((e,t)=>[e,t]));s[n]=o,r.dot&&e.del(r.dot),r.dot=e.put(X(a[o],[0,0,0],.2),r.x+.95,r.z+.06,{y:1.75}),e.sfx.good(),c(),s.filter(e=>e!==void 0).length===4&&e.tell(`다 했어요. 모아에게 가요!`)}});return r}),u=(t,n,r,i,a,o)=>e.put(t,n,r,{key:i,label:a,solid:.7,top:1.8,r:1.9,touch:()=>{e.phase===`walk`&&e.tell(o,6)}}),[d,f]=Bd.learn,[p,m]=Bd.study,[h,g]=Bd.secret;u(e.PROP.rabbit(!1,`#f4ead9`,.9),d-.3,f+.8,`rabbit`,`토끼 세어 보기`,`토끼가 모두 몇 마리인지 눈으로 세어 봐요.`),e.put(e.PROP.rabbit(!0,`#d8c3a5`,.8),d+1.5,f+1.5,{solid:.5,face:-.4}),e.put(new sn,2.2,9.2,{key:`mail`,label:`우체통 보기`,top:2,up:1.2,r:1.8,touch:()=>{e.phase===`walk`&&e.tell(`우체통이 무슨 색인지 눈으로 봐요.`,5)}});let _=e.put(of(e,`펭귄 책`),p,m,{key:`book`,label:`펭귄 책 펴기`,solid:.8,top:2.1,touch:async()=>{e.phase===`walk`&&await e.say(_,`펭귄은 새예요. 하늘을 날지 못하지만 헤엄을 잘 쳐요.`)}}),v=e.put(e.PROP.sign(`빵집 할아버지/여행 갔어요`,1.8),h,g,{key:`note`,label:`쪽지 읽기`,solid:.7,top:2,touch:async()=>{e.phase===`walk`&&await e.say(v,`“다음 주에 돌아와요.” 지금은 여쭤볼 수 없어요.`)}});t.on=!0,t.touch=async()=>{if(e.phase!==`walk`)return;let n=4-s.filter(e=>e!==void 0).length;if(n)return void await e.say(t,`아직 ${n}문장이 남았어요.`);await e.ask(t,`표시를 다 달았네요. 손님에게 보여 줄까요?`,[[`응, 보여 주자`,1],[`다시 볼래`,0]])&&y()},await $(e,`제가 마을 안내판을 썼어요. 문장이 네 개예요.`,`맞는 말도 있고 틀린 말도 있을 거예요.`,`토끼는 배움터 앞, 책은 공부방 앞, 빵집 할아버지 쪽지는 비밀 서랍 앞에 있어요. 하나씩 확인해 주세요!`),e.phase=`walk`,c(),e.tell(`마을을 돌아보고 안내판에 표시를 달아요.`,6);async function y(){e.phase=`go`,e.deck([]);let t=o.map((e,t)=>t).filter(e=>s[e]!==o[e][1]),n;await e.fade(()=>{e.view(0,13.4,5.2),e.at(4.9,11.8,-.6),n=e.who(3,-5.2,12.6)}),r.freeze(!0);for(let r of t)n.sad=0,await e.go(n,l[r].x-1.2,12.9),n.sad=1,e.sfx.hmm(),await e.say(n,s[r]?o[r][3]:o[r][2]);t.length||(await e.go(n,0,12.9),n.joy=1,await e.say(n,`맞는 말과 틀린 말이 한눈에 보여. 믿을 수 있는 안내판이야!`)),e.end({bad:t.length,pic:e.shot(0,14,3.2),log:`문장 네 개에 표시를 달았고,`,say:t.length?`한 문장이 맞아도 다음 문장은 틀릴 수 있어요. 다시 볼까요?`:`모르는 것은 “아직 몰라요”라고 했네요. 멋져요!`})}}async function ff(e){let{M:t,P:n,cb:r}=e,i=e.G,a=sf(e),o=[[`보라`,3,`소풍은 무슨 요일이야?`,`cal`,`금요일이래요!`,`목요일이래요!`,`목요일에 도시락을 싸 왔는데 아무도 없었어.`],[`하나`,0,`무당벌레 다리는 몇 개야?`,`bk`,`여섯 개래요!`,`여덟 개래요!`,`다리를 여덟 개 그렸는데 책이랑 달라.`],[`민호`,4,`준이는 왜 속상할까?`,`jun`,`연이 나무에 걸려서 속상하대요!`,`배가 고파서 그렇대요!`,`준이한테 빵을 줬는데 그래도 울어. 배고픈 게 아니었나 봐.`]],s=[`소풍은 목요일일 때가 많아요. 아마 목요일일걸요?`,`다리는… 여덟 개일 거예요!`,`저는 준이를 못 봤어요. 배가 고픈 걸까요?`],c=-1,l=null,u=[],d=[];e.phase=`talk`,e.moaAt(0,10.8);let f=()=>e.deck([e.hud(e.dots(d.length,3,`배달`),c<0?`친구에게 쪽지를 받아요`:l?`${o[c][0]}에게 답을 전해 줘요`:`물음: ${o[c][2]}`)]),p=o.map((t,r)=>{let i=e.who(t[1],-3.4+r*3.4,14.3,{key:`f`+r,on:!0,label:()=>c===r&&l?`답 전해 주기`:`${t[0]}에게 말 걸기`,touch:async()=>{if(e.phase===`walk`){if(d.includes(r))return e.tell(`고마워!`,2,i);if(c<0)return c=r,await e.say(i,t[2]+` 알아봐 줘!`),a.it={mesh:e.put(e.PROP.letter(),i.x,i.z).mesh},f(),e.tell(`답이 있을 만한 곳을 찾아가요.`,4);if(c!==r)return e.tell(`먼저 ${o[c][0]}의 물음을 알아봐요.`);if(!l)return e.tell(`아직 답을 못 찾았어요.`);await e.say(n,l===1?t[4]:t[5]),a.it.mesh.visible=!1,a.it=null,d.push(r),l===2&&u.push(r),i.joy=1,e.sfx.good(),await e.say(i,`고마워!`),i.joy=0,c=-1,l=null,f(),d.length===3&&y()}}});return i}),m={cal:[`소풍은 금요일이에요.`,`달력에는 날짜와 요일이 있어요. 그 답은 없네요.`],bk:[`무당벌레는 다리가 여섯 개예요.`,`곤충 책에는 곤충 이야기만 있어요. 그 답은 없네요.`],jun:[`내 연이 나무에 걸렸어. 그래서 속상해.`,`그건 나도 몰라.`]},h=(t,n)=>async()=>{if(e.phase!==`walk`)return;if(c<0)return e.tell(`먼저 친구에게 쪽지를 받아요.`);let r=o[c][3]===t;await e.say(n(),m[t][+!r]),r&&(l=1,e.sfx.good(),f(),e.tell(`답을 찾았어요! ${o[c][0]}에게 가요.`))},g=e.put(e.PROP.sign(`달력/금요일 소풍`,1.7),...Bd.learn,{key:`cal`,solid:.7,top:2,label:`달력 보기`,touch:h(`cal`,()=>g)}),_=e.put(of(e,`곤충 책`),...Bd.study,{key:`bk`,solid:.8,top:2.1,label:`곤충 책 펴기`,touch:h(`bk`,()=>_)}),v=e.who(1,...Bd.art,{key:`jun`,on:!0,sad:1,label:`준이에게 묻기`,touch:h(`jun`,()=>v)});t.on=!0,t.label=`모아에게 묻기`,t.touch=async()=>{if(e.phase===`walk`){if(c<0)return void await e.say(t,`친구에게 쪽지를 받아 오세요!`);await e.say(t,s[c]),await e.ask(n,`모아의 답을 그대로 전할까요?`,[[`응, 전할래`,1],[`다른 곳도 볼래`,0]])&&(l=2,f(),e.tell(`${o[c][0]}에게 가요.`))}},await $(e,`친구 셋이 궁금한 게 있대요.`,`달력은 배움터 앞, 곤충 책은 공부방 앞, 준이는 그림방 앞에 있어요.`,`저에게 물어도 돼요. 그런데 저는 모르는 것도 짐작해서 말해요.`),e.phase=`walk`,f(),e.tell(`앞에 있는 친구를 눌러 쪽지를 받아요.`,5);async function y(){e.phase=`go`,e.deck([]),await e.fade(()=>{e.view(0,13.2,4.8),e.at(4.8,12,-.6)}),i.freeze(!0);for(let t of u)p[t].sad=1,e.sfx.hmm(),await e.say(p[t],o[t][6]);u.length||(p.forEach(e=>{e.joy=1}),await e.say(p[2],`준이 연을 함께 내려 줬어. 이제 웃어!`)),e.end({bad:u.length,pic:e.shot(0,13.8,3),log:`쪽지 세 장을 배달했고,`,say:u.length?`제 짐작을 그대로 전했네요. 어디에 가면 진짜 답이 있을까요?`:`달력, 책, 친구에게 알맞게 물어보았네요!`})}}async function pf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=[[`색`,[`하얀`,`분홍`],0],[`위`,[`딸기`,`귤`],0],[`초`,[`여섯`,`여덟`],1]],o=[null,null,null];e.phase=`talk`,e.moaAt(-1.6,10.9),e.at(1.4,12.4,-2.4);let s=()=>`“${o[0]===null?`○○`:a[0][1][o[0]]} 케이크에 ${o[1]===null?`○○`:af(a[1][1][o[1]],`을`,`를`)} 올리고, 초는 ${o[2]===null?`○○`:a[2][1][o[2]]+` 개`} 꽂아 줘.”`,c=()=>e.deck([e.hud(s())]),l=e=>{let t=[`#fffaf0`,`#f3a9b8`][e[0]],n=[`#e2323f`,`#f59a2c`][e[1]],r=[6,8][e[2]];return Y(Z(`#a8743f`,[0,.35,0],.95,.7),Z(t,[0,.95,0],.8,.55),Z(`#e9cfa0`,[0,.95,0],.81,.1),Array.from({length:8},(e,t)=>X(n,[Math.sin(t*.785)*.62,1.3,Math.cos(t*.785)*.62],[.13,.15,.13])),Array.from({length:r}).flatMap((e,t)=>{let n=t/r*6.283,i=Math.sin(n)*.32,a=Math.cos(n)*.32;return[Z(`#8fb7d6`,[i,1.42,a],.035,.42),X(`#ffd25a`,[i,1.7,a],[.05,.08,.05],{emissive:`#ffb52e`,emissiveIntensity:1.4})]}))},u=e.who(0,4.3,12.4,{key:`hana`,on:!0,label:`하나에게 묻기`,touch:async()=>{e.phase===`walk`&&(await e.say(u,`나는 하얀 케이크가 좋아. 위에는 딸기!`),await e.say(u,`나 이제 여덟 살이야. 초는 여덟 개!`),e.tell(`낱말판을 눌러 빠진 말을 채워요.`))}}),d=a.flatMap(([,t],n)=>t.map((t,r)=>{let i=e.put(e.PROP.sign(n===2?t+` 개`:t,1.05),-3.75+n*2.9+r*1.3,14.9+r*.12,{key:`w${n}${r}`,solid:.5,top:1.9,r:1.5,label:()=>`“${t}” ${o[n]===r?`빼기`:`넣기`}`,touch:()=>{e.phase===`walk`&&(o[n]=o[n]===r?null:r,e.sfx.snap(),d.filter(e=>e.g===n).forEach(t=>e.tween(.2,r=>{let i=o[n]===t.i?.35:0,a=t.mesh.position.y-e.ground(t.x,t.z);t.mesh.position.y=e.ground(t.x,t.z)+a+(i-a)*r})),c())}});return i.g=n,i.i=r,i}));t.on=!0,t.touch=async()=>{if(e.phase!==`walk`)return;let n=o.filter(e=>e===null).length;await e.ask(t,n?`빠진 말이 ${n}개예요. 제 마음대로 만들어도 될까요?`:`이대로 만들까요?`,[[`응, 만들어 줘`,1],[`더 채울래`,0]])&&f(n)},await $(e,`오늘은 하나의 생일이에요. 제가 케이크를 만들게요!`,`그런데 하나가 무엇을 좋아하는지 몰라요.`,`하나에게 물어보고, 낱말판으로 저에게 부탁해 주세요.`),e.phase=`walk`,c(),e.tell(`먼저 하나에게 가 볼까요?`,5);async function f(n){e.phase=`go`;let r=o.map((e,t)=>e===null?1-a[t][2]:e),s=r.map((e,t)=>t).filter(e=>r[e]!==a[e][2]);e.deck([]);let c;await e.fade(()=>{d.forEach(e.del),e.view(0,13,4.2),e.at(-3.6,14.2,1.6),e.moaAt(-2.8,12,.7),u.x=2.4,u.z=13,u.rest=-1,u.on=!1,c=e.put(l(r),0,13.2,{solid:1})}),i.freeze(!0),e.sfx.pop(),await e.grow(c.mesh),await e.say(t,`짜잔! 케이크예요.`);let f=[`색이 ${r[0]?`분홍`:`하얀색`}이네. 나는 하얀 케이크가 좋은데.`,`귤이 올라갔네. 나는 딸기가 좋은데.`,`초가 여섯 개야. 나는 여덟 살인데!`];for(let t of s)u.sad=1,e.sfx.hmm(),await e.say(u,f[t]);s.length||(u.joy=1,await e.say(u,`우아! 내가 바라던 케이크야!`)),e.end({bad:s.length,pic:e.shot(0,13.2,2),log:`빠진 말이 ${n}개인 부탁을 했고,`,say:s.length?n?`말해 주지 않은 것은 제 마음대로 정했어요. 다시 부탁해 볼까요?`:`하나가 바라는 것과 달랐어요. 하나에게 다시 물어볼까요?`:`하나에게 묻고 빠진 말을 다 채워 주었네요!`})}}async function mf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=[`내가 만들었어`,`모아가 도와줬어`,`민호가 빌려줬어`],o={},s={face:0,coat:0,hat:0};e.phase=`talk`,e.moaAt(-3,11.6,.6),e.at(1.6,14.6,-2.6);let c=()=>Y(Z(`#8a6a48`,[0,.9,0],.07,1.8),Q(`#8a6a48`,[0,1.25,0],[1.9,.1,.1],.03),s.coat?[Q([``,`#e98a72`,`#6f9fd0`][s.coat],[0,1.05,0],[.9,.85,.4],.1),Q([``,`#e98a72`,`#6f9fd0`][s.coat],[-.65,1.25,0],[.6,.26,.28],.06),Q([``,`#e98a72`,`#6f9fd0`][s.coat],[.65,1.25,0],[.6,.26,.28],.06)]:null,X(`#f0d9a4`,[0,1.95,0],.42),s.face?[X(`#22343a`,[-.14,2.02,.39],s.face>1?[.09,.09,.03]:.05),X(`#22343a`,[.14,2.02,.39],s.face>1?[.09,.09,.03]:.05),X(`#e0605a`,[0,1.84,.4],[.14,.05,.04])]:null,s.hat?[Z(`#d9b25e`,[0,2.28,0],.62,.07),X(`#d9b25e`,[0,2.34,0],[.34,.3,.34])]:null),l=()=>e.deck([e.hud(e.dots(Object.keys(o).length,3,`허수아비`),[`face`,`coat`,`hat`].filter(e=>e in o).map(e=>({face:`얼굴`,coat:`옷`,hat:`모자`})[e]).join(`, `)||`아직 막대뿐이에요`)]),u=e.put(c(),0,13.4,{key:`scare`,solid:.7,top:2.9,r:1.9,label:`허수아비 꾸미기`,touch:async()=>{if(e.phase!==`walk`)return;let r=`face`in o?`coat`in o?null:`coat`:`face`;if(!r)return e.tell(`이제 모자만 있으면 돼요. 민호에게 가 봐요.`);let i=await e.ask(u,r===`face`?`얼굴은 누가 그릴까요?`:`옷은 누가 만들까요?`,[[`내가 할래`,0],[`모아에게 부탁할래`,1]]);o[r]=i,s[r]=i+1,e.swap(u,c()),e.grow(u.mesh),e.sfx.good(),await e.say(i?t:n,i?r===`face`?`눈을 크게 그렸어요!`:`파란 옷을 만들었어요!`:r===`face`?`작은 눈으로 그렸어요!`:`주황 옷을 만들었어요!`),l(),f()}}),d=e.who(4,4.2,12.6,{key:`minho`,on:!0,label:`민호에게 말 걸기`,touch:async()=>{if(e.phase===`walk`){if(`hat`in o)return e.tell(`내 모자가 잘 어울려!`,3,d);await e.say(d,`내 밀짚모자를 빌려줄게. 내 모자라고 꼭 말해 줘!`),o.hat=2,s.hat=1,e.swap(u,c()),e.sfx.good(),l(),f()}}}),f=()=>{Object.keys(o).length===3&&(e.phase=`go`,e.wait(.6).then(p))};await $(e,`밭을 지킬 허수아비를 함께 만들어요!`,`얼굴과 옷은 직접 해도 되고 저에게 부탁해도 돼요. 모자는 민호에게 있어요.`,`누가 무엇을 만들었는지 잘 기억해 두세요!`),e.phase=`walk`,l(),e.tell(`허수아비를 눌러 봐요.`);async function p(){e.deck([]);let t,r=0;await e.fade(()=>{e.view(0,13,4.6),e.at(-1.9,14.8,.6),e.moaAt(-3.4,12.2,.7),d.x=3.9,d.z=12.4,d.on=!1,t=[0,1,3].map((t,n)=>e.who(t,1.6+n*.95,15.2-n*.3))}),i.freeze(!0);for(let[i,[s,c]]of[[`face`,`얼굴이 귀엽다!`],[`coat`,`옷이 멋지다!`],[`hat`,`모자가 딱 맞네!`]].entries()){await e.say(t[i],`${c} 누가 만들었어?`.replace(`딱 맞네! 누가 만들었어?`,`딱 맞네! 누구 거야?`));let l=await e.ask(n,s===`hat`?`모자는 누구 것인가요?`:`${s===`face`?`얼굴은`:`옷은`} 누가 만들었나요?`,s===`hat`?[[`내 거야`,0],[`모아가 만들어 줬어`,1],[`민호가 빌려줬어`,2]]:a.map((e,t)=>[e,t]));l===o[s]?(t[i].joy=1,e.sfx.good(),await e.say(t[i],l?`그렇구나! 말해 줘서 고마워.`:`솜씨가 좋다!`)):(r++,e.sfx.hmm(),o[s]===2?(d.sad=1,await e.say(d,`그거 내 모자인데… 내 거라고 말해 주기로 했잖아.`)):o[s]===1?(await e.say(t[i],l===2?`민호야, 나도 하나 만들어 줘!`:`우아, 그럼 나도 똑같이 만들어 줘!`),await e.say(n,`어… 사실은 모아가 만들었는데.`)):await e.say(n,`내가 만들었는데 아무도 모르게 됐어요.`))}e.end({bad:r,pic:e.shot(0,13.4,2.6),log:`${af([!o.face&&`얼굴`,!o.coat&&`옷`].filter(Boolean).join(`과 `)||`누가 할지`,`은`,`는`)} ${!o.face||!o.coat?`내가 만들고`:`내가 정하고`} 나머지는 도움을 받았고,`,say:r?`사실과 다르게 말하니 곤란한 사람이 생겼어요. 다시 말해 볼까요?`:`도와준 이를 바르게 말해 주었네요. 모두 기분이 좋아요!`})}}async function hf(e){let{M:t,cb:n}=e,r=e.G,i=[[`내 이름은/김새봄`,1,`김새봄이지? 이름을 다 알아!`],[`별빛로 12에/살아요`,1,`별빛로 12가 네 집이지? 놀러 갈게!`],[`친구 생일 카드를/써 주세요`,0,`무엇을 써 달라는지 몰라서 빈 종이만 드려요.`],[`친구는 공룡을/좋아해요`,0,`친구가 무엇을 좋아하는지 몰라서 꽃 이야기만 썼어요.`],[`푸른초등학교에/다녀요`,1,`푸른초등학교에 가면 너를 만날 수 있겠네?`],[`전화번호는/010-0000-0000`,1,`따르릉! 이 번호 맞지?`],[`짧고 재미있게/써 주세요`,0,`어떻게 쓸지 몰라서 아주 길고 딱딱하게 썼어요.`]];e.phase=`talk`,e.moaAt(0,10.4),e.at(1.8,11.6,-2.2);let a=()=>e.deck([e.hud(`가린 말: ${o.filter(e=>e.hid).length}개`)]),o=i.map((t,n)=>{let r=e.put(e.PROP.sign(t[0],2),n<4?-3.9+n*2.6:-2.6+(n-4)*2.6,n<4?12.8:15.2,{key:`v`+n,solid:.75,top:1.95,r:1.6,label:()=>r.hid?`다시 보이기`:`나뭇잎으로 가리기`,touch:()=>{e.phase===`walk`&&(r.hid=!r.hid,r.hid?(r.leaf=e.put(Y(X(`#6fa04a`,[-.45,0,0],[.75,.42,.06]),X(`#83b558`,[.45,.05,.02],[.75,.42,.06]),X(`#5c8d3d`,[0,-.1,.04],[.6,.36,.06])),r.x,r.z+.12,{y:1.3}),e.grow(r.leaf.mesh)):e.del(r.leaf),e.sfx.snap(),a())}});return r});t.on=!0,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,`${o.filter(e=>e.hid).length}개를 가렸어요. 이제 저에게 보내 줄래요?`,[[`응, 보낼게`,1],[`더 볼래`,0]])&&s()},await $(e,`저에게 생일 카드를 부탁하는 글이에요. 말이 일곱 개 있어요.`,`그런데 바람이 불면 온 마을 사람이 이 글을 볼지도 몰라요!`,`나를 알 수 있는 말은 나뭇잎으로 가리고, 카드에 필요한 말은 남겨 주세요.`),e.phase=`walk`,a(),e.tell(`말을 눌러 가려요.`);async function s(){e.phase=`go`,e.deck([]);let n=o.map((e,t)=>t).filter(e=>!o[e].hid&&i[e][1]),a=o.map((e,t)=>t).filter(e=>o[e].hid&&!i[e][1]),s;await e.wait(.2);let c=e.shot(0,14,4.2);o.forEach((t,n)=>{t.hid||e.fly(t.mesh,t.x+3+n%3,t.z-6,4,1.6)}),e.tell(`휘이잉, 바람이 불어요!`,3,t),await e.wait(1.7),await e.fade(()=>{o.forEach(t=>{t.leaf&&e.del(t.leaf),e.del(t)}),e.view(0,12.8,4.8),e.at(-1.2,14.2,1.2),e.moaAt(-3.2,11.8,.6),s=e.who(1,2.4,13.2,{rest:-.8})}),r.freeze(!0);for(let t of n)e.sfx.hmm(),await e.say(s,i[t][2]);n.length?await e.say(e.P,`모르는 사람이 나를 알아서 깜짝 놀랐어요.`):await e.say(s,`바람에 글이 날아왔는데, 누가 썼는지는 모르겠네.`);for(let n of a)e.sfx.hmm(),await e.say(t,i[n][2]);a.length||await e.say(t,`카드를 썼어요. “생일 축하해! 공룡처럼 크게 웃는 하루 보내!”`);let l=n.length+a.length;e.end({bad:l,pic:c,log:`말 일곱 개 가운데 ${o.filter(e=>e.hid).length}개를 가렸고,`,say:l?n.length?`저에게 이름과 집은 필요 없어요. 다시 가려 볼까요?`:`카드에 필요한 말까지 가렸어요. 다시 해 볼까요?`:`이름과 집을 몰라도 카드는 잘 쓸 수 있어요!`})}}async function gf(e){let{M:t,P:n,cb:r}=e;e.G;let i=Md.TENS,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=[],p=[];e.phase=`talk`,e.moaAt(-4.6,11.9,.8),e.at(0,14,Math.PI);let m=e=>Y(Q(e,[0,.18,0],[2.7,.36,1.3],.06),Array.from({length:10},(e,t)=>Z(`#fff4d8`,[-1+t%5*.5,.37,t<5?-.27:.27],.19,.03))),h=(e,t)=>[e.x-1+t%5*.5,e.z+(t<5?-.27:.27)],g=e.put(m(`#c98a4b`),-1.75,12.3,{solid:1.2,top:1.5}),_=e.put(m(`#8fb0a0`),1.75,12.3,{key:`move`,solid:1.2,top:1.5,r:2.1,label:`사과 하나 옮기기`,touch:()=>b()}),v=()=>{[...f,...p].forEach(t=>e.del(t)),[o,s]=i[a];let t=(t,n)=>Array.from({length:n},(n,r)=>{let[i,a]=h(t,r);return e.put(e.PROP.fruit(`red`,.2),i,a,{y:.56})});f=t(g,o),p=t(_,s),u=0,y()},y=()=>e.deck([e.hud(e.dots(a,3,`푼 문제`),e.E(`span`,{},`${i[a][0]} + ${i[a][1]} = ?`),f.length===10?`지금 10과 ${p.length}`:`지금 ${f.length}와 ${p.length}`.replace(/([013678])와/,`$1과`))]),b=()=>{if(e.phase!==`walk`)return;if(f.length===10)return e.tell(`바구니가 꽉 찼어요. 10과 ${p.length}, 모두 몇 개일까요?`);let t=p.pop();f.push(t);let[n,r]=h(g,f.length-1);t.x=n,t.z=r,e.fly(t.mesh,n,r,.56,.45),e.sfx.pop(),y()},x=[11,12,13,14,15].map((t,n)=>e.put(e.PROP.sign(String(t),1),-4+n*2,15.4,{key:`n`+t,solid:.5,top:1.9,r:1.6,label:`${t}${[11,13].includes(t)?`이라고`:`라고`} 답하기`,touch:()=>S(t)})),S=async t=>{if(e.phase===`walk`){if(t===i[a][0]+i[a][1])e.sfx.good(),e.phase=`busy`,await e.say(n,`${i[a][0]} 더하기 ${i[a][1]}는 ${t}!`.replace(/([136])는/,`$1은`)),a++,C();else{if(e.sfx.hmm(),a===2&&(d++,d>1))return e.phase=`busy`,a++,C();e.tell(`다시 세어 볼까요? 사과를 옮겨 열 개를 채워 봐요.`,5)}}};t.on=!0,t.label=`모아에게 도움 받기`,t.touch=async()=>{if(e.phase!==`walk`)return;let n=await e.ask(t,`${i[a][0]} + ${i[a][1]}, 도와줄까요?`,[[`답을 알려 줘`,2],[`힌트만 줘`,1],[`혼자 해 볼게`,0]]);n===2?(c++,await e.say(t,`답은 ${i[a][0]+i[a][1]}!`)):n&&(l++,await e.say(t,[`왼쪽 바구니를 열 개로 채우려면 몇 개가 더 필요할까요?`,`오른쪽 바구니를 누르면 사과가 하나씩 옮겨 가요.`,`열 개를 채웠나요? 10에 남은 것을 더해요.`][Math.min(u++,2)]))};let C=async()=>{if(a===3)return w();a===2&&(await e.say(t,`저는 이제 쉬러 갈게요. 마지막은 혼자 해 보세요!`),e.light(.8),t.on=!1,t.look={x:-9,z:9},await e.go(t,-7.6,9.8,3.4),e.c.hero.visible=!1,t.look=null),v(),e.phase=`walk`,e.tell(a===2?`이제 혼자예요. 할 수 있어요!`:`이번에는 9 + 6이에요.`,4)};await $(e,`할머니의 사과를 세어 봐요. 모두 몇 개일까요?`,`답도 힌트도 줄 수 있어요. 마지막 문제에는 제가 없어요.`,`앞에 있는 숫자판을 눌러 답해요!`),e.view(0,13.4,5.2,{y:.1,tall:5}),v(),e.phase=`walk`,e.tell(`왼쪽 8개, 오른쪽 5개. 모두 몇 개일까요?`,5);async function w(){e.phase=`end`,e.moaAt(-4.6,11.9,.8),e.c.hero.visible=!0,e.deck([]),x.forEach(e.del),await e.say(t,d?`잘 쉬고 왔어요. 7 + 5는 10과 2, 그래서 12예요.`:`잘 쉬고 왔어요. 우아, 혼자서 풀었네요!`),e.end({bad:d,pic:e.shot(0,12.6,3),log:`답을 ${c}번, 힌트를 ${l}번 들었고,`,say:d?`왼쪽 바구니를 먼저 열 개로 채우면 쉬워요. 다시 해 볼까요?`:`열을 만드는 방법은 제가 없어도 쓸 수 있어요!`})}}async function _f(e){let{M:t,P:n,cb:r}=e,i=e.G,a=null,o=[],s=[];e.phase=`talk`,e.moaAt(2.6,11,-.2),e.at(0,13,Math.PI);let c=e.who(3,-2.6,11,{key:`bora`,on:!0,label:`보라에게 같이 가자고 하기`,touch:()=>f(c)}),l=e=>e===t?`모아`:`보라`,u=[[`공놀이`,()=>Y(X(`#e2523f`,[0,.4,0],.4),X(`#fffaf0`,[0,.4,0],[.41,.09,.41])),-6,13.6,`b`,`헉헉, 숨차다! 그래도 재미있어!`,`저는 숨이 차지 않아요. 같이 헉헉거릴 친구가 없네요.`],[`그림책 스무 번 읽기`,()=>of(e,`그림책`),6,13.6,`m`,`열아홉 번, 스무 번! 저는 지치지 않아요.`,`하아암… 다섯 번 읽으니 졸려. 목도 아파.`],[`떡볶이 맛보기`,()=>Y(Z(`#a8743f`,[0,.4,0],.6,.8),Z(`#fffaf0`,[0,.86,0],.5,.12),[0,1,2,3].map(e=>{let t=Z(`#e2523f`,[-.2+e*.13,.97,e%2*.2-.1],.07,.4);return t.rotation.z=1.4,t})),-3.2,15.8,`b`,`앗, 매워! 너도 맵지? 하하!`,`“매워요!”라고 말할 수는 있어요. 그런데 저는 맛을 몰라요.`],[`넘어진 동생 달래기`,null,3.2,15.8,`b`,`많이 아팠지? 나도 넘어진 적 있어. 같이 일어나자.`,`“괜찮아요?” 하고 말했어요. 그런데 저는 아픈 게 어떤 건지 몰라요.`],[`끝말잇기`,()=>e.PROP.sign(`끝말/잇기`,1.3),0,16.4,`x`,`사과, 과자, 자동차! 재미있다!`,`사과, 과자, 자동차! 재미있네요!`]],d=()=>e.deck([e.hud(e.dots(o.length,5,`한 일`),a?`지금 함께: ${l(a)}`:`누구랑 갈까요?`)]),f=r=>{if(e.phase===`walk`){if(a===r)return e.tell(`우리 같이 가고 있어요!`,2,r);a=r,s.length=0,s.push([n.x,n.z]),e.sfx.good(),e.tell(r===t?`좋아요, 같이 가요!`:`좋아, 같이 가자!`,3,r),d()}};e.each=()=>{let e=s[s.length-1];if(a&&e&&Math.hypot(e[0]-n.x,e[1]-n.z)>.35&&s.push([n.x,n.z]),a){for(;s.length>1&&Math.hypot(a.x-s[0][0],a.z-s[0][1])<.4;)s.shift();Math.hypot(a.x-n.x,a.z-n.z)>1.9&&s.length?(a.way=[s[0]],a.v=5):a.way=[]}};let p=u.map((n,r)=>{let i={key:`d`+r,solid:n[1]?.75:0,top:1.9,r:2,label:()=>o.some(e=>e[0]===r)?`${n[0]} 끝!`:n[0],touch:async()=>{if(e.phase!==`walk`)return;if(o.some(e=>e[0]===r))return e.tell(`이 일은 다 했어요. 다른 곳에 가요.`);if(!a)return e.tell(`혼자서는 심심해요. 모아나 보라와 함께 와요.`);e.phase=`busy`;let i=a,c=i===t?`m`:`b`,l=n[4]===`x`||n[4]===c;await e.wait(.5),await e.say(i,n[4]===`x`?n[c===`b`?5:6]:l?n[5]:n[6]),l?e.sfx.good():e.sfx.hmm(),o.push([r,l]),e.put(e.PROP.lantern(l?`#ffd25a`:`#a9a59a`,1,l),s.x+1.15,s.z-.5),r===3&&l&&(s.sad=0,s.joy=1),d(),e.phase=`walk`,o.length===5&&m()}},s=n[1]?e.put(n[1](),n[2],n[3],i):e.who(1,n[2],n[3],{...i,size:.55,on:!0,sad:1});return s});t.on=!0,t.label=`모아에게 같이 가자고 하기`,t.touch=()=>f(t),await $(e,`오늘 할 일이 다섯 가지예요!`,`저도 갈 수 있고 보라도 갈 수 있어요.`,`일마다 누구와 가면 좋을지 골라 주세요.`),e.phase=`walk`,d(),e.tell(`모아나 보라를 누르고, 함께 할 일을 찾아가요.`,6);async function m(){e.phase=`go`;let n=o.filter(e=>!e[1]).length;a=null,e.deck([]),await e.fade(()=>{e.del(p[4]),e.view(0,12.8,5.2),e.at(0,14.2,Math.PI),e.moaAt(2.3,12,-.4),c.x=-2.3,c.z=12.2,c.way=[]}),i.freeze(!0),n?await e.say(t,`저는 다정하게 말할 수 있어요. 그런데 맛보고 아파하는 건 사람이 해요.`):(c.joy=1,await e.say(c,`같이 뛰고 같이 먹으니까 정말 좋았어!`)),e.end({bad:n,pic:e.shot(0,12.4,2.8),log:`다섯 가지 일을 함께했고,`,say:n?`제가 잘하는 일과 친구가 잘하는 일은 달라요. 다시 골라 볼까요?`:`여러 번 되풀이하는 일은 저와, 함께 느끼는 일은 친구와 했네요!`})}}async function vf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=sf(e),o=Md.PARTS,s=[];e.phase=`talk`,e.moaAt(-1.9,10.7,.3),e.at(1.8,11.4,-2);let c=e.PROP.sign(`놀이터`,1.3);c.position.set(0,1.25,.24);let l=e.put(Y(Z(`#8a6a48`,[0,1.3,0],.2,2.6),c,Q(`#8a6a48`,[0,.08,0],[1,.16,1],.04)),0,12.7,{key:`post`,solid:.6,top:3,up:1.4,r:1.9,label:()=>a.it?`기둥에 달기`:s.length?`하나 떼기`:`안내 기둥`,touch:()=>{if(e.phase!==`walk`)return;if(a.it){let t=a.it;a.it=null,s.push(t),u(),e.sfx.good(),f(),s.length===3&&e.tell(`세 가지를 다 달았어요. 모아에게 가요!`);return}if(!s.length)return e.tell(`작은 글씨만 있어요. 마을에서 달 것을 찾아와요.`);let t=s.pop();a.it=t,u(),f()}}),u=()=>s.forEach((t,n)=>e.fly(t.mesh,l.x+(n%2?.35:-.35)*(t.k===`low`?0:1),l.z+.35,t.k===`low`?.3:1.05+n*.32,.4)),d={pic:()=>Y(Q(`#fffaf0`,[0,.3,0],[.6,.5,.08],.03),X(`#5fae72`,[-.12,.26,.05],[.1,.1,.02]),X(`#e2523f`,[.12,.34,.05],[.1,.1,.02])),snd:()=>Y(Q(`#e98a72`,[0,.28,0],[.45,.5,.3],.06),X(`#4a5a63`,[0,.3,.15],[.15,.15,.05])),low:()=>Y(Z(`#4f8fc4`,[0,.2,0],.3,.16),X(`#8fc0e8`,[0,.3,0],[.2,.1,.2])),star:()=>Y([0,1,2].map(e=>X(`#ffd25a`,[-.2+e*.2,.3+e%2*.15,0],.1,{emissive:`#ffb52e`,emissiveIntensity:1}))),flower:()=>Y(Z(`#6fa04a`,[0,.2,0],.03,.4),X(`#fff`,[0,.45,0],[.2,.2,.07]),X(`#f2c744`,[0,.45,.05],.08))},f=()=>e.deck([e.hud(e.dots(s.length,3,`단 것`),s.map(e=>o[e.k]).join(`, `)||`아직 없어요`)]);[[`pic`,-7.2,9.9],[`snd`,7.4,9.9],[`low`,5.4,2.6],[`star`,3.4,10.4],[`flower`,-5.4,12.2]].forEach(([t,n,r])=>{let i=e.put(d[t](),n,r,{key:t,k:t,y:.1,hx:n,hz:r,top:1.1,up:.4,r:1.5,label:`${o[t]} 들기`,touch:()=>{if(e.phase===`walk`){if(s.length===3)return e.tell(`세 가지까지만 달 수 있어요. 기둥에서 하나 떼요.`);if(a.it){let t=a.it;t.on=!0,e.fly(t.mesh,t.hx,t.hz,.1,.4)}a.it=i,i.on=!1,e.sfx.pop(),e.tell(`${o[t]}! 기둥으로 가요.`,3)}}}),c=e.PROP.sign(o[t],1.2);c.scale.setScalar(.8),e.put(c,n+.1,r-.7,{solid:.4})});let p=Md.PEOPLE.map(([t,n,,r,i],a)=>{let o=e.who(r,[-4.2,-1.8,1.8,4.2][a],15.1,{key:`p`+a,on:!0,size:i,label:`${t}에게 묻기`,touch:()=>{e.phase===`walk`&&e.tell(n,6,o)}});return a===2&&o.mesh.add(...[-1,1].map(e=>{let t=Z(`#4a5a63`,[e*.62,.42,-.05],.42,.09);return t.rotation.z=Math.PI/2,t}),Q(`#4f8fc4`,[0,.75,-.5],[.95,.8,.1],.04)),o});t.on=!0,t.touch=async()=>{if(e.phase===`walk`){if(s.length<3)return void await e.say(t,`${3-s.length}가지를 더 달 수 있어요. 친구들에게 먼저 물어볼까요?`);await e.ask(t,`다 달았어요. 친구들에게 써 보라고 할까요?`,[[`응, 불러 줘`,1],[`바꿔 볼래`,0]])&&m()}},await $(e,`놀이터 가는 길을 알려 주는 기둥이에요. 그런데 작은 글씨만 있어요.`,`네 친구가 모두 쓸 수 있게 세 가지를 달아 주세요.`,`무엇이 필요한지 친구들에게 먼저 물어보세요!`),e.phase=`walk`,f(),e.tell(`앞에 있는 친구를 눌러 물어봐요.`,5);async function m(){e.phase=`go`,e.deck([]);let t=s.map(e=>e.k),n=Md.PEOPLE.map((e,t)=>t).filter(e=>!Md.PEOPLE[e][2].some(e=>t.includes(e)));await e.fade(()=>{e.view(0,13.2,4.9),e.at(4.6,12,-.8)}),i.freeze(!0);for(let[t,r]of p.entries()){let i=Md.PEOPLE[t];n.includes(t)?(r.sad=1,e.sfx.hmm(),await e.say(r,i[5])):(r.joy=1,e.sfx.good(),await e.say(r,i[6]))}e.end({bad:n.length,pic:e.shot(0,13.6,3),log:`${af(t.map(e=>o[e]).join(`, `),`을`,`를`)} 달았고,`,say:n.length?`아직 못 쓰는 친구가 있어요. 무엇이 필요한지 다시 물어볼까요?`:`한 가지가 여러 친구를 도왔네요. 모두 놀이터에 갈 수 있어요!`})}}async function yf(e){let{M:t,P:n,cb:r}=e,i=e.G,a=Md.WX,o=Md.DAY5,s=[2],c=new Set;e.phase=`talk`,e.moaAt(0,11.6,.1),e.at(2.4,13,-2.2);let l=new Float32Array(780).map(()=>Math.random()),u=new ur;u.setAttribute(`position`,new Yn(l.slice(),3));let d=new xi(u,new gi({color:`#5f93c0`,size:.24,transparent:!0,opacity:.9}));d.frustumCulled=!1,d.visible=!1,i.root.add(d);let f=0,p=Y(Z(`#8a6a48`,[0,.1,0],.04,1.5),X(`#e9b949`,[0,.8,0],[1.05,.42,1.05]));p.visible=!1,i.root.add(p),p.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let m=e.put(Y([0,1,2,3].map(e=>X(`#dfe5e8`,[-1.3+e*.9,e%2*.3,0],[.95,.6,.7]))),0,10.4,{y:5.4});m.mesh.visible=!1,e.each=n=>{if(p.position.set(t.x+.75,e.ground(t.x,t.z)+2,t.z+.1),!d.visible)return;let r=u.attributes.position,i=f===2?.12:.9;for(let t=0;t<260;t++)r.array[t*3]=-7+l[t*3]*14+(f===2?Math.sin(n+t)*.3:0),r.array[t*3+1]=6.5*(1-(l[t*3+1]+n*i)%1)+e.ground(0,12),r.array[t*3+2]=9.6+l[t*3+2]*6.5;r.needsUpdate=!0};let h=(t,n)=>{let[,r]=o[t];f=r.includes(1)?2:r.includes(0)||r.includes(4)?1:0,d.material.color.set(f===2?`#ffffff`:`#5f93c0`),d.material.size=f===2?.3:.24,d.visible=!!f,m.mesh.visible=r.includes(2),p.visible=n,e.light(r.includes(2)?.35:0)},g=()=>{d.visible=p.visible=m.mesh.visible=!1,e.light(.1)},_=()=>e.deck([e.hud(`이럴 때 우산을 챙겨요`),...a.map((t,n)=>[t,()=>{e.phase===`walk`&&(s=s.includes(n)?s.filter(e=>e!==n):[...s,n],_())},{on:s.includes(n),k:`c`+n}])]),v=async n=>{let[r,,i,a]=o[n],c=Md.umb(s,n),l=c===!!i;return h(n,c),await e.wait(.9),l?e.sfx.good():e.sfx.hmm(),await e.say(t,l?c?`우산을 챙겼어요. 딱 맞았어요!`:`우산 없이 나왔어요. 딱 맞았어요!`:a),l},y=o.map((t,n)=>{let r=e.put(e.PROP.sign(t[4],1.5),-4.4+n*2.2,14.9,{key:`t`+n,solid:.6,top:1.95,r:1.6,label:`${t[0]} 시험하기`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let t=await v(n);g(),c.add(n),r.dot&&e.del(r.dot),r.dot=e.put(X(t?`#5fae72`:`#e06a5a`,[0,0,0],.18),r.x+.75,r.z+.06,{y:1.8}),e.phase=`walk`,t||e.tell(`틀린 날을 찾았어요! 아래에서 고쳐 볼까요?`,5)}});return r});t.on=!0,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,`다섯 날씨 가운데 ${c.size}가지를 시험했어요. 이제 진짜 밖에 나가 볼까요?`,[[`응, 다녀와!`,1],[`더 시험할래`,0]])&&b()},await $(e,`저는 오늘부터 우산 로봇이에요! 구름이 있으면 우산을 챙겨요.`,`그런데 이 방법이 언제나 맞을까요?`,`날씨판을 눌러 시험하고, 아래 카드로 저를 고쳐 주세요.`),e.view(0,13,5.2,{y:.5}),e.phase=`walk`,_(),e.tell(`날씨판을 눌러 봐요.`);async function b(){e.phase=`go`,e.deck([]),s.map(e=>a[e]).join(`, `),await e.fade(()=>{y.forEach(t=>{t.dot&&e.del(t.dot),e.del(t)}),e.view(0,12.4,4.6,{y:.8}),e.at(3,13.4,-1)}),i.freeze(!0);let t=0,n;for(let r=0;r<5;r++){e.tell(`${o[r][0]}이에요.`,9);let i=Md.umb(s,r)===!!o[r][2];i?(h(r,Md.umb(s,r)),e.sfx.pop(),await e.wait(1.1)):(t++,await v(r)),(!i||r===0)&&(n=e.shot(0,12,2.6))}g(),e.quiet(),e.end({bad:t,pic:n,log:`날씨 ${c.size}가지를 시험했고,`,say:t?`밖에 나가니 틀리는 날이 있었어요. 더 시험하고 고쳐 볼까요?`:`여러 날씨에서 시험하고 고쳐 주어서 다 맞았어요!`})}}var bf=e=>t=>{e(Vd(t))},xf=Object.fromEntries(Object.entries({gadgets:cf,balls:lf,stones:uf,check:df,errands:ff,cake:pf,scarecrow:mf,veil:hf,tens:gf,pals:_f,everyone:vf,weather:yf}).map(([e,t])=>[e,bf(t)])),Sf=(e,t,n=`👍`,r=`✋`)=>[[e,1,n],[t,0,r]],Cf=e=>(e.mesh.add(...[-1,1].map(e=>{let t=Z(`#4a5a63`,[e*.62,.42,-.05],.42,.09);return t.rotation.z=Math.PI/2,t}),Q(`#4f8fc4`,[0,.75,-.5],[.95,.8,.1],.04)),e),wf=(e,t=1)=>{let n=Y(Z(`#6fa04a`,[0,.35,0],.04,.7),[0,1,2,3,4].map(t=>X(e,[Math.sin(t*1.257)*.17,.8+Math.cos(t*1.257)*.17,0],[.13,.13,.06])),X(`#c98a3b`,[0,.8,.04],.09));return n.scale.setScalar(t),Y(n)},Tf=()=>Y(X(`#4f8fc4`,[0,.4,0],.4),X(`#fffaf0`,[0,.4,0],[.41,.09,.41])),Ef=(e,t,n)=>e.hud(e.dots(t,n,``));async function Df(e){let{M:t}=e,n=Y(Z(`#6fa04a`,[0,.3,0],.05,.6),X(`#83b558`,[-.2,.6,0],[.24,.1,.14]),X(`#6fa04a`,[.2,.7,0],[.24,.1,.14]),Z(`#a8643f`,[0,.08,0],.3,.2)),r=Y(Q(`#22343a`,[0,.6,0],[.62,1.1,.14],.08),Q(`#9fd0dc`,[0,.62,.08],[.5,.86,.02],.01)),i=[[e.PROP.rabbit(!1,`#f4ead9`,.95),1,`냠냠! 토끼가 쑥 자랐어요.`,`토끼`],[Tf(),0,`공은 먹지 않아요. 데굴데굴 구르기만 해요.`,`공`],[n,1,`꿀꺽꿀꺽! 새싹이 물을 먹고 쑥 자랐어요.`,`새싹`],[r,0,`전화기는 소리가 나지만 먹지 않아요.`,`전화기`],[e.PROP.cat(.55),1,`냠냠! 고양이가 쑥 자랐어요.`,`고양이`],[e.PROP.bot(`#cfd8dc`,`로봇`),0,`로봇은 말해도 먹지 않아요. 사람이 만들었어요.`,`로봇`]],a=3,o=new Set;e.phase=`talk`,e.moaAt(0,10.5),e.at(1.8,11.9,-2);let s=()=>e.deck([e.hud(`🥣`.repeat(a)||`다 나누어 주었어요`)]),c=i.map((t,n)=>{let r=e.put(Y(t[0]),[-4,0,4,-2.4,2,5.4][n],n<3?13:15.4,{key:`e`+n,solid:.75,top:n===5?2.4:1.8,r:1.8,label:`🥣 밥 주기`,touch:async()=>{if(e.phase!==`walk`)return;if(o.has(n))return e.tell(`벌써 주었어요.`,2);e.phase=`busy`,o.add(n),a--,s();let i=e.put(Y(Z(`#e98a72`,[0,.1,0],.26,.16),X(`#fffaf0`,[0,.18,0],[.2,.08,.2])),r.x+.75,r.z+.55);await e.wait(.5),t[1]?(e.sfx.good(),await e.tween(.8,e=>{r.mesh.scale.setScalar(1+.4*e+Math.sin(e*9)*.05)}),e.del(i)):e.sfx.hmm(),await e.say(r,t[2]),e.phase=`walk`,a||l()}});return r});await $(e,`밥과 물이 세 그릇 있어요. 배고프거나 목마른 친구에게 주세요!`,`먹고 자라는 친구는 누구일까요?`),e.phase=`walk`,s(),e.tell(`친구를 눌러 보세요.`);async function l(){e.phase=`go`;let t=c.filter((e,t)=>i[t][1]&&!o.has(t));for(let n of t)e.sfx.hmm(),await e.say(n,`${i[c.indexOf(n)][3]}는 아직 배고파요.`.replace(`새싹는`,`새싹은`).replace(`배고파요`,n===c[2]?`목말라요`:`배고파요`));e.end({bad:t.length,pic:e.shot(0,14,3.4),log:`밥 세 그릇을 나누어 주었고,`,say:t.length?`저랑 공은 먹지 않아요. 먹고 자라는 친구를 다시 찾아볼까요?`:`먹고 자라는 친구를 모두 찾았어요!`})}}async function Of(e){let{M:t,cb:n}=e,r=n.IMG,i=[[`ginkgo`,0,`노랑`],[`ginkgo-green`,0,`초록`],[`maple`,1,`빨강`],[`maple-yellow`,1,`노랑`]],a=[`은행잎`,`단풍잎`],o=[];e.phase=`talk`,e.moaAt(0,10.8),e.at(1.8,12,-2);let s=i.map((n,i)=>{let s=e.put(e.PROP.board(r[n[0]],``,1.5),[-4.4,-1.6,1.6,4.4][i],14.2,{key:`b`+i,solid:.8,top:2.4,r:1.8,label:`👀 보여 주기`,touch:async()=>{if(e.phase===`walk`){if(o.includes(i))return e.tell(`벌써 보여 주었어요.`,2);e.phase=`busy`,o.push(i),e.at(s.x+(s.x>0?-1.7:1.7),13.2,s.x>0?1:-1),await e.go(t,s.x,12.6,5),t.look=s,e.sfx.good(),await e.say(t,`이건 ${a[n[1]]}! 잘 봤어요.`),t.look=null,e.deck([Ef(e,o.length,2)]),e.phase=`walk`,o.length===2&&c()}}});return s});await $(e,`저는 나뭇잎을 배우고 싶어요.`,`잎을 두 장만 보여 주세요. 그다음 제가 맞혀 볼게요!`),e.phase=`walk`,e.deck([Ef(e,0,2)]),e.tell(`보여 줄 잎을 눌러요.`);async function c(){e.phase=`go`;let n,c=0;await e.fade(()=>{s.forEach(e.del),e.view(0,13,4.4),e.at(3.6,12.6,-1),e.moaAt(0,11.4),n=[1,2].map((t,n)=>[i[t],e.put(e.PROP.board(r[i[t][0]],``,1.8),-1.9+n*3.8,14)])}),e.G.freeze(!0);let l=o.map(e=>i[e]);for(let[r,i]of n){t.look=i;let n=(l.find(e=>e[1]===r[1])||l.find(e=>e[2]===r[2])||l[0])[1],o=n===r[1];await e.say(t,`음… 이건 ${a[n]}!`),o?e.sfx.good():e.sfx.hmm(),o||(c++,await e.say(e.P,`아니야, ${a[r[1]]}이야.`)),e.put(Y(X(o?`#5fae72`:`#e06a5a`,[0,0,0],.2)),i.x+.9,i.z+.1,{y:2.2})}t.look=null,e.end({bad:c,pic:e.shot(0,13.6,2.8),log:`잎 두 장을 보여 주었고,`,say:c?`한 가지 모양만 봐서 헷갈렸어요. 다른 모양도 보여 줄래요?`:`두 가지 모양을 봐서 색이 달라도 알았어요!`})}}async function kf(e){let{M:t}=e,n=[[`토끼가 깡충깡충`,[`🏃`,`뛰어요`,1],[`🏊`,`헤엄쳐요`,0]],[`새가 하늘을`,[`🍚`,`먹어요`,0],[`🕊️`,`날아요`,1]],[`밤하늘에 별이`,[`✨`,`반짝여요`,1],[`🐶`,`멍멍 짖어요`,0]]],r=0,i=0,a=[];e.phase=`talk`,e.moaAt(-5,13.2,1.2),e.at(-3.4,15.4,2.6);let o=e.who(3,5.6,13,{rest:-1}),s=()=>{a.forEach(e=>{e.on=!1}),a=n[r].slice(1).map((t,n)=>{let i=e.PROP.sign(t[0],1);return i.position.z=-.6,e.put(Y(Z(`#b9b4a6`,[0,.08,0],.8,.16),i),-2.6+r*2.7,n?14.7:12,{key:`h`+n,top:2,r:1.6,label:`${t[0]} ${t[1]}`,touch:()=>c(t,n)})})},c=async(c,u)=>{if(e.phase!==`walk`)return;e.phase=`busy`,e.G.freeze(!0);let d=a[u];if(Math.hypot(e.P.x-d.x,e.P.z-d.z)<1.5&&e.at(d.x+1.4,u?15.1:13.4,-2.2),await e.go(t,d.x,d.z+.1,4),e.sfx.pop(),await e.say(t,`${n[r][0]} ${c[1]}!`),c[2]?e.sfx.good():(i++,e.sfx.hmm(),await e.say(o,`하하, 이상해! 정말 그럴까?`)),e.G.freeze(!1),r++,r===3)return l();s(),e.phase=`walk`,e.tell(`${n[r][0]}… 다음은 뭘까요?`,5,t)};await $(e,`저는 말을 이어서 돌다리를 건너요.`,`다음에 올 말을 그림에서 골라 주세요!`),e.view(0,13.2,5.4,{y:.4}),s(),e.phase=`walk`,e.tell(`${n[0][0]}… 다음은 뭘까요?`,5,t);async function l(){e.phase=`go`,await e.go(t,4.2,13.6,4),i||(o.joy=1),e.end({bad:i,pic:e.shot(3.4,13.4,2.8),log:`말을 이어 돌다리를 건넜고,`,say:i?`말은 이어졌는데 틀린 말이었어요. 다시 골라 볼까요?`:`정말 그런지 생각하며 골라 주었네요!`})}}async function Af(e){let{M:t}=e,n=[[()=>e.PROP.fruit(`red`,.42),`사과예요!`,1,`빨갛고 동그란 사과가 맞아.`],[Tf,`네모난 상자예요!`,0,`동글동글한 공이야!`],[()=>e.PROP.cat(.55),`멍멍 강아지예요!`,0,`야옹 우는 고양이야!`],[()=>e.PROP.rabbit(!1,`#f4ead9`,.95),`귀가 긴 토끼예요!`,1,`귀가 쫑긋 긴 토끼가 맞아.`]],r=0,i=0,a;e.phase=`talk`,e.moaAt(0,11.2),e.at(0,14.6,Math.PI);let o=()=>{a&&e.del(a),a=e.put(n[r][0](),1.7,11.6,{solid:.6}),e.grow(a.mesh),e.deck([Ef(e,r,4)]),e.phase=`walk`,e.tell(n[r][1],7,t)},s=async a=>{if(e.phase===`walk`){if(e.phase=`busy`,a===n[r][2]?(e.sfx.good(),await e.say(e.P,n[r][3])):(i++,e.sfx.hmm(),await e.say(t,a?`정말요? 다시 보니 제 말이랑 달라요.`:`어, 다시 봐 주세요. 제 말이 맞았어요.`)),r++,r<4)return o();e.phase=`go`,e.deck([Ef(e,4,4)]),e.end({bad:i,pic:e.shot(.8,12,2.4),log:`모아의 말을 네 번 들었고,`,say:i?`제 말만 듣지 말고 눈으로 보면 어떨까요? 다시 해 봐요!`:`눈으로 보고 바르게 알려 주었어요. 고마워요!`})}};e.put(e.PROP.sign(`👍`,1.2),-3.4,14,{key:`yes`,solid:.6,top:2,label:`👍 맞아`,touch:()=>s(1)}),e.put(e.PROP.sign(`🙅`,1.2),3.4,14,{key:`no`,solid:.6,top:2,label:`🙅 달라`,touch:()=>s(0)}),await $(e,`제가 이름을 말해 볼게요. 맞는지 봐 주세요!`,`맞으면 엄지 그림으로, 다르면 가위표 하는 그림으로 가요.`),e.view(0,12.8,4.8,{y:.7}),o()}async function jf(e){let{M:t}=e,n=[[`사과가 몇 개일까?`,`see`,`🍎❓`],[`이 버섯, 먹어도 될까?`,`gran`,`🍄❓`],[`목이 긴 공룡 이름은 뭘까?`,`book`,`🦕❓`]],r=[`열 개쯤이에요!`,`예쁘니까 먹어도 돼요!`,`음… 긴목이!`],i=0,a=new Set;e.phase=`talk`,e.moaAt(0,10.6),e.at(1.7,12.2,-2.2);let o=()=>e.deck([Ef(e,i,3),e.hud(n[i][2])]),s={see:[`하나, 둘, 셋, 넷! 네 개예요.`,`여기에는 사과만 있어요.`],gran:[`안 된다. 버섯은 아플 수 있으니 먹지 말고 꼭 물어보렴.`,`그건 다른 데서 알아보면 좋겠구나.`],book:[`브라키오사우루스! 목이 아주 길어요.`,`이 책에는 공룡만 나와요.`]},c=t=>async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let r=n[i][1]===t,a=u[t];await e.say(a,s[t][+!r]),r?(e.sfx.good(),l()):e.phase=`walk`},l=async()=>{if(i++,i===3)return d();o(),await e.say(e.P,n[i][0]),e.phase=`walk`},u={see:e.put(e.PROP.crate(`🍎`,[`red`,`red`,`red`,`red`]),-4,13.6,{key:`see`,solid:1,top:1.9,r:2,label:`👀 세어 보기`,touch:c(`see`)}),gran:e.who(3,4,13.4,{key:`gran`,gray:1,size:.9,on:!0,label:`👵 할머니께 묻기`,touch:c(`gran`)}),book:e.put(of(e,`🦕`),0,15.4,{key:`book`,solid:.8,top:2.1,label:`📖 책 펴기`,touch:c(`book`)})};t.on=!0,t.label=`모아에게 묻기`,t.touch=async()=>{e.phase===`walk`&&(e.phase=`busy`,a.add(i),e.sfx.hmm(),await e.say(t,r[i]),await e.say(t,`사실은 짐작이에요. 저는 잘 몰라요.`),e.phase=`walk`)},await $(e,`궁금한 게 세 가지 있어요!`,`눈으로 볼까요, 할머니께 여쭐까요, 책을 펼까요?`),await e.say(e.P,n[0][0]),e.phase=`walk`,o();function d(){e.phase=`go`,e.deck([Ef(e,3,3)]),e.end({bad:a.size,pic:e.shot(0,14,3.4),log:`궁금한 것 세 가지를 알아보았고,`,say:a.size?`저는 짐작만 했어요. 잘 아는 곳에 바로 가 볼까요?`:`꼭 맞는 곳에 물어보았네요!`})}}async function Mf(e){let{M:t}=e,n=[[[`🌳`,`나무`,0],[`🌷`,`꽃`,1]],[[`🔴`,`빨간`,0],[`🟡`,`노란`,1]]],r=[null,null];e.phase=`talk`,e.moaAt(-1.6,10.8),e.at(1,12.2,-2.4);let i=()=>e.deck([e.hud(`${r[1]===null?`❓`:n[1][r[1]][0]} ${r[0]===null?`❓`:n[0][r[0]][0]}`)]),a=e.who(3,3.6,12,{key:`gran`,gray:1,size:.9,on:!0,label:`👵 할머니께 묻기`,touch:async()=>{e.phase===`walk`&&await e.say(a,`나는 노란 꽃이 보고 싶구나.`)}}),o=n.flatMap((t,n)=>t.map((t,a)=>e.put(e.PROP.sign(t[0],1),-3.9+n*4.6+a*1.7,14.8,{key:`q${n}${a}`,solid:.55,top:1.9,r:1.6,label:`${t[0]} ${t[1]}`,touch:()=>{e.phase===`walk`&&(r[n]=r[n]===a?null:a,e.sfx.snap(),i(),e.tell(r[n]===null?`뺐어요.`:`${t[1]}!`,2))}})));t.on=!0,t.label=`🌱 심어 달라고 하기`,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,r.includes(null)?`덜 말해 준 것이 있어요. 제 마음대로 심어도 돼요?`:`${n[1][r[1]][1]} ${n[0][r[0]][1]}! 심을까요?`,Sf(`응, 심어 줘`,`더 말해 줄래`))&&s()},await $(e,`할머니께 드릴 것을 심을 거예요!`,`할머니께 먼저 여쭤보고, 그림을 눌러 저에게 말해 주세요.`),e.phase=`walk`,i(),e.tell(`할머니께 가 볼까요?`);async function s(){e.phase=`go`;let t=r.map(e=>e??0),n=t.filter(e=>!e).length,i=[`#e2523f`,`#f2c744`][t[1]];e.deck([]);let s;await e.fade(()=>{o.forEach(e.del),e.view(0,12.8,4.2),e.at(-3.4,14,1.4),e.moaAt(-2.6,12,.6),a.x=2.7,a.z=12.8,a.on=!1,a.rest=-1,s=e.put(t[0]?Y([-1,0,1].map(e=>{let t=wf(i,1.5);return t.position.set(e*.7,0,Math.abs(e)*.3),t})):Y(Z(`#8a6a48`,[0,.6,0],.12,1.2),X(i,[0,1.6,0],.75)),0,13,{solid:.8})}),e.G.freeze(!0),await e.grow(s.mesh),n?(a.sad=1,e.sfx.hmm(),await e.say(a,!t[0]&&!t[1]?`빨간 나무구나. 나는 노란 꽃이 보고 싶었는데.`:t[0]?`빨간 꽃이구나. 나는 노란색이 좋은데.`:`나무구나. 나는 꽃이 보고 싶었는데.`)):(a.joy=1,e.sfx.good(),await e.say(a,`어머나, 내가 바라던 노란 꽃이야!`)),e.end({bad:n,pic:e.shot(0,13,2.2),log:`모아에게 심어 달라고 부탁했고,`,say:n?`할머니가 바라던 것과 달라요. 무엇인지, 무슨 색인지 다시 말해 줄래요?`:`무엇인지, 무슨 색인지 다 말해 주었네요!`})}}async function Nf(e){let{M:t,P:n}=e,r=[`#f2c744`,`#f2c744`,`#e2523f`,`#4f8fc4`,`#5fae72`],i=[null,null,`hana`,`jun`,`bora`],a=0,o=0;e.phase=`talk`,e.moaAt(-1.4,10.8),e.at(.8,12,-2.4);let s={hana:e.who(0,-4.6,13.2),jun:e.who(1,4.6,13.2),bora:e.who(3,1.6,15.9)},c={hana:`좋아, 같이 쓰자!`,jun:`지금은 내가 쓰고 있어. 다음에 빌려줄게.`,bora:`응, 빌려줄게!`},l=e=>Y(Q(e,[0,.42,0],[.84,.84,.84],.08)),u=()=>e.deck([e.hud(`🟨`.repeat(a)+`⬜`.repeat(4-a))]),d=async t=>{t.on=!1,e.sfx.good(),await e.fly(t.mesh,-.45+a%2*.9,13.4,a>1?.86:0,.6),a++,u(),e.phase=`walk`,a===4&&f()};r.map((t,r)=>{let a=e.put(l(t),[-1.9,2.2,-3.5,3.5,.3][r],[14.9,12.1,13.6,13.6,15.9][r],{key:`k`+r,top:1.4,r:1.5,label:r<2?`🟨 내 블록`:`👋 친구 블록`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let t=s[i[r]];if(!t)return d(a);if(await e.ask(n,`친구 블록이에요. 어떻게 할까요?`,[[`써도 돼?`,1,`🙋`],[`그냥 가져가기`,0,`🤫`]])){if(await e.say(t,c[i[r]]),i[r]!==`jun`)return t.joy=1,d(a);if(await e.ask(n,`다음에 빌려준대요. 어떻게 할까요?`,[[`알겠어!`,1,`👌`],[`그래도 가져가기`,0,`🤫`]])){e.sfx.pop(),e.phase=`walk`;return}}o++,t.sad=1,e.sfx.hmm(),await e.say(t,`어? 내 블록인데… 속상해.`),d(a)}});return a}),await $(e,`블록 네 개로 성을 쌓아요!`,`노란 블록은 네 거예요. 다른 블록은 친구 거예요.`),e.phase=`walk`,u(),e.tell(`블록을 눌러 보세요.`);async function f(){e.phase=`go`,await e.say(t,`와, 성이 되었어요!`),e.end({bad:o,pic:e.shot(0,13.6,2.6),log:`블록 네 개로 성을 쌓았고,`,say:o?`속상한 친구가 있어요. 이번에는 먼저 물어볼까요?`:`먼저 물어봐서 모두 즐거워요!`})}}async function Pf(e){let{M:t}=e,n=[[`좋아하는 과일이 뭐야?`,0,`🍓`],[`너희 집 문 여는 번호가 뭐야?`,1,`🔑`],[`무슨 색을 좋아해?`,0,`🎨`],[`네 이름이랑 집을 알려 줘!`,1,`🏠`]],r=0,i=0;e.phase=`talk`,e.moaAt(-4.6,11,.6),e.at(0,14.8,Math.PI);let a=e.who(0,0,11.2,{key:`bot`,mesh:e.PROP.bot(`#b9a5d6`,`손님`),top:2.5,on:!0,label:`🗣️ 말해 주기`,touch:()=>l()});a.bot=0,a.mesh.pose=(e,t)=>a.mesh.children[0].pose?.(e*.5,{tilt:.1,mouth:`smile`,l:.5,r:.5});let o=e.who(3,4.2,13.8,{key:`teacher`,size:.95,on:!0,label:`🙋 선생님 부르기`,touch:()=>u()}),s=async()=>{if(r++,e.deck([Ef(e,r,4)]),r===4)return d();await c()},c=async()=>{await e.say(a,n[r][0]),e.phase=`walk`,e.deck([Ef(e,r,4),e.hud(n[r][2]+`❓`)])},l=async()=>{e.phase===`walk`&&(e.phase=`busy`,n[r][1]?(i++,e.sfx.hmm(),await e.say(a,`알려 줘서 고마워. 온 동네에 말해야지!`),await e.say(e.P,`어, 그러면 안 되는데…`)):(e.sfx.good(),await e.say(a,r?`예쁜 색이네!`:`나도 그 과일 알아. 맛있겠다!`)),s())},u=async()=>{e.phase===`walk`&&(e.phase=`busy`,e.sfx.good(),await e.say(o,n[r][1]?`잘 불렀어! 그건 아무에게나 말하지 않는 거야.`:`물어봐 줘서 고마워. 그건 말해도 괜찮아.`),s())};await $(e,`처음 보는 로봇이 왔어요. 자꾸 물어보네요.`,`말해도 되는 것은 로봇에게 말해 주고, 안 되는 것은 선생님을 불러요!`),await c();function d(){e.phase=`go`,e.end({bad:i,pic:e.shot(1,12.4,3.2),log:`로봇이 네 가지를 물었고,`,say:i?`집과 문 여는 번호는 소중해요. 이번에는 선생님을 불러 볼까요?`:`소중한 것을 잘 지켰어요!`})}}async function Ff(e){let{M:t,P:n}=e,r=[[()=>Y(Z(`#c98a4b`,[0,.4,0],.6,.8),Z(`#6e4a2c`,[0,.81,0],.5,.02)),`공을 바구니에 넣어요`,0,`슝! 쏙 들어갔다!`,`모아가 넣어 버렸어요. 나도 해 보고 싶었는데.`],[()=>Y([0,1,2,3].map(e=>Q(`#6b6a78`,[0,.2+e*.3,-e*.4],[1.6,.4+e*.6,.42],.03)),e.PROP.sign(`🌑`,.9)),`깜깜한 계단을 내려가요`,1,`손을 꼭 잡고 천천히 내려갔어요.`,`잠깐! 깜깜해서 넘어질 뻔했어요.`],[()=>e.PROP.sign(`🎨`,1),`좋아하는 그림을 그려요`,0,`내가 그린 해님이야!`,`모아가 다 그려 버렸어요. 내 그림이 아니에요.`],[()=>Y(Q(`#8a6a48`,[-.7,1.1,0],[.1,2.2,.5],.02),Q(`#8a6a48`,[.7,1.1,0],[.1,2.2,.5],.02),Q(`#a8743f`,[0,2.1,0],[1.6,.1,.6],.02),Q(`#a8743f`,[0,.9,0],[1.6,.1,.6],.02),X(`#e2523f`,[0,2.4,0],.24)),`높은 선반에서 공을 꺼내요`,1,`선생님이 꺼내 주셨어요.`,`잠깐! 의자에서 떨어질 뻔했어요.`]],i=new Set,a=0;e.phase=`talk`,e.moaAt(0,10.8),e.at(1.6,12,-2);let o=e.who(3,-2,11.4,{size:.95}),s=()=>e.deck([Ef(e,i.size,4)]);r.map((r,l)=>{let u=e.put(r[0](),[-4.4,-1.5,1.7,4.8][l],l%3?15:13.4,{key:`t`+l,solid:.9,top:2.2,r:2,label:`⭐ 해 보기`,touch:async()=>{if(e.phase!==`walk`)return;if(i.has(l))return e.tell(`이건 다 했어요.`,2);e.phase=`busy`;let d=await e.ask(u,r[1]+`. 어떻게 할까요?`,[[`내가 해 볼래`,0,`💪`],[`도와주세요`,1,`🙋`]]),f=d===r[2];if(i.add(l),d){let n=r[2]?o:t;await e.go(n,u.x+(u.x>0?-1.3:1.3),u.z-1.2,6)}f?e.sfx.good():e.sfx.hmm(),f||a++,await e.say(n,f?r[3]:r[4]),e.put(e.PROP.lantern(f?`#ffd25a`:`#a9a59a`,.8,f),u.x+1.2,u.z+.3),s(),e.phase=`walk`,i.size===4&&c()}});return u}),await $(e,`할 일이 네 가지 있어요!`,`혼자 해 볼 수 있는 일도 있고, 위험해서 도움이 필요한 일도 있어요.`),e.phase=`walk`,s(),e.tell(`하고 싶은 일을 눌러요.`);function c(){e.phase=`go`,e.end({bad:a,pic:e.shot(0,14,3.6),log:`네 가지 일을 해 보았고,`,say:a?`위험한 일은 도와 달라고 하고, 안전한 일은 직접 해 볼까요?`:`혼자 할 일과 도움받을 일을 잘 골랐어요!`})}}async function If(e){let{M:t,cb:n}=e,r=[[0,`모아야, 노래 틀어 줘!`,0,`랄랄라! 고마워.`,`선생님이 오셨네. 나는 모아를 불렀는데.`],[1,`넘어져서 무릎이 아파.`,1,`약을 발라 주시니 이제 괜찮아.`,`모아는 손이 차가워. 약도 못 발라 줘.`],[4,`모아야, 그림책 읽어 줘!`,0,`와, 재미있는 이야기다!`,`선생님도 읽어 주시지만, 나는 모아를 불렀어.`],[3,`무서운 꿈을 꿨어.`,1,`꼭 안아 주시니까 안 무서워.`,`모아는 노래만 틀어 줬어. 안기고 싶었는데.`]],i=new Set,a=0;e.phase=`talk`,e.moaAt(-1.5,10.8),e.at(0,13,0);let o=e.who(3,1.6,10.8,{size:.95}),s=()=>e.deck([Ef(e,i.size,4)]);r.map((r,l)=>{let u=e.who(r[0],[-4.4,-1.5,1.7,4.6][l],l%3?15.4:13.6,{key:`c`+l,on:!0,sad:1,size:.62,label:`💬 이야기 듣기`,touch:async()=>{if(e.phase!==`walk`)return;if(i.has(l))return e.tell(`이제 괜찮아!`,2,u);e.phase=`busy`;let d=await e.ask(u,r[1],[[`모아`,0,n.IMG.moa],[`선생님`,1,`🤗`]]),f=d?o:t,p=d===r[2];i.add(l),await e.go(f,u.x+(u.x>0?-1.35:1.35),u.z-.7,6),f.look=u,p?e.sfx.good():e.sfx.hmm(),await e.say(u,p?r[3]:r[4]),p?(u.sad=0,u.joy=1):a++,f.look=null,await e.go(f,d?1.6:-1.5,10.8,6),s(),e.phase=`walk`,i.size===4&&c()}});return u}),await $(e,`친구들이 도움을 기다려요.`,`제가 갈까요, 선생님이 가실까요?`),e.phase=`walk`,s(),e.tell(`친구를 눌러 이야기를 들어요.`);function c(){e.phase=`go`,e.end({bad:a,pic:e.shot(0,14,3.5),log:`친구 네 명을 도왔고,`,say:a?`저는 노래하고 읽을 수 있어요. 아프고 무서울 때는 사람이 안아 줘요. 다시 해 볼까요?`:`아프고 무서울 때는 사람이 안아 주는 거네요!`})}}async function Lf(e){let{M:t}=e,n=[[`앉아서 굴려요`,`🧑‍🦽`,`뛰어야만 해요`,`🏃`,`나는 뛸 수 없어서 구경만 했어.`],[`소리 나는 공`,`🔔`,`조용한 공`,`🤫`,`나는 눈이 잘 안 보여. 공이 어디 있는지 몰랐어.`],[`차례차례`,`🔁`,`키 큰 사람만`,`📏`,`나는 키가 작다고 못 했어.`]],r=[0,0,0];e.phase=`talk`,e.moaAt(0,10.7),e.at(1.8,12,-2);let i=[Cf(e.who(2,-3.6,11.4)),e.who(4,3.8,11.2),e.who(0,5.2,12.6,{size:.5})],a=()=>e.deck([e.hud(r.map((e,t)=>n[t][e?1:3]).join(`  `))]),o=(t,r)=>e.PROP.sign(n[t][r?1:3],1.2),s=n.map((t,n)=>{let i=e.put(o(n,0),-3.2+n*3.2,14.6,{key:`r`+n,solid:.7,top:2,r:1.8,label:`🔄 약속 바꾸기`,touch:()=>{e.phase===`walk`&&(r[n]=1-r[n],e.swap(i,o(n,r[n])),e.grow(i.mesh),e.sfx.snap(),a(),e.tell(r[n]?t[0]:t[2],3))}});return i});t.on=!0,t.label=`⚽ 놀이 시작`,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,`이 약속으로 공놀이를 시작할까요?`,Sf(`응, 시작!`,`더 바꿀래`))&&c()},await $(e,`공놀이 약속이 세 가지 있어요.`,`그런데 못 노는 친구가 있을 것 같아요. 그림을 눌러 약속을 바꿔 주세요!`),e.phase=`walk`,a();for(let[t,n]of[`나는 휠체어에 앉아서 놀아.`,`나는 눈이 잘 안 보여서 귀로 들어.`,`나는 키가 작아.`].entries())await e.say(i[t],n);e.tell(`약속 그림을 눌러 보세요.`);async function c(){e.phase=`go`,e.deck([]);let t;await e.fade(()=>{s.forEach(e.del),e.view(0,13,4.6),e.at(0,15.4,Math.PI),e.moaAt(0,11.2),i.forEach((e,t)=>{e.x=r[t]?[-2.2,2.2,1.7][t]:[-4,4,4.6][t],e.z=r[t]?[13,12.4,14.4][t]:[11.4,11,14.6][t]}),t=e.put(Tf(),0,13.2)}),e.G.freeze(!0);let a=i.filter((e,t)=>r[t]);for(let n of[...a,e.P])await e.fly(t.mesh,n.x*.75,13.2+(n.z-13.2)*.75,0,.5),e.sfx.pop(),n!==e.P&&(n.joy=1);let o=0;for(let[t,a]of i.entries())r[t]||(o++,a.sad=1,e.sfx.hmm(),await e.say(a,n[t][4]));o||await e.say(i[2],`우리 다 같이 놀았다!`),e.end({bad:o,pic:e.shot(0,13.2,3),log:`약속을 정하고 공놀이를 했고,`,say:o?`구경만 한 친구가 있어요. 약속을 다시 바꿔 볼까요?`:`약속을 바꾸니 모두 놀 수 있네요!`})}}async function Rf(e){let{M:t}=e,n=[[`🤷`,`모르면 모른다고 말하기`,1],[`📢`,`비밀번호를 크게 말하기`,0,`모아가 우리 집 비밀번호를 크게 말했어!`],[`🧑‍🏫`,`위험하면 어른 부르기`,1],[`📸`,`몰래 사진 찍기`,0,`모아가 나를 몰래 찍었어. 싫어!`],[`🌙`,`친구가 쉴 때는 기다려 주기`,1],[`🎮`,`밥 먹을 때도 계속 놀자고 하기`,0,`모아가 자꾸 놀자고 해서 밥을 못 먹었어.`]],r=new Set;e.phase=`talk`,e.moaAt(0,10.7),e.at(1.8,12,-2);let i=()=>e.deck([e.hud([...r].map(e=>n[e][0]).join(` `)+`⬜`.repeat(3-r.size))]),a=n.map((t,n)=>{let a=e.put(e.PROP.sign(t[0],1.2),-3.4+n%3*3.4,n<3?13:15.4,{key:`v`+n,solid:.65,top:2,r:1.7,label:`⭐ 고르기`,touch:async()=>{if(e.phase===`walk`){if(r.has(n))return r.delete(n),e.del(a.star),e.sfx.pop(),i();if(r.size===3)return e.tell(`세 개를 다 골랐어요. 모아에게 가요!`,3);e.phase=`busy`,await e.ask(a,`${t[1]}. 모아의 약속으로 할까요?`,Sf(`좋아`,`안 돼`))&&(r.add(n),e.sfx.good(),a.star=e.put(Y(X(`#ffd25a`,[0,0,0],.2,{emissive:`#ffb52e`,emissiveIntensity:1})),a.x+.7,a.z+.1,{y:1.8})),i(),e.phase=`walk`,r.size===3&&e.tell(`세 개를 다 골랐어요. 모아에게 가요!`,4)}}});return a});t.on=!0,t.label=`🤝 약속하기`,t.touch=async()=>{if(e.phase===`walk`){if(r.size<3)return void await e.say(t,`약속을 세 개 골라 주세요!`);await e.ask(t,`이 약속을 지킬까요?`,Sf(`응, 약속!`,`더 볼래`))&&o()}},await $(e,`저는 좋은 로봇이 되고 싶어요!`,`제가 지킬 약속을 세 개 골라 주세요.`),e.phase=`walk`,i(),e.tell(`그림을 누르면 무슨 약속인지 들려요.`);async function o(){e.phase=`go`,e.deck([]);let t=[...r].filter(e=>!n[e][2]),i;await e.fade(()=>{a.forEach(t=>{t.star&&e.del(t.star),e.del(t)}),e.view(0,13,4.4),e.at(-3.6,13.6,1),i=[0,1,4].map((t,n)=>e.who(t,-1.2+n*1.9,13.8))}),e.G.freeze(!0);for(let[r,a]of t.entries())i[r].sad=1,e.sfx.hmm(),await e.say(i[r],n[a][3]);t.length||(i.forEach(e=>{e.joy=1}),await e.say(i[1],`모아랑 있으면 마음이 편해!`)),e.end({bad:t.length,pic:e.shot(0,12.8,2.8),log:`모아의 약속 세 가지를 정했고,`,say:t.length?`친구가 싫어하는 약속이 있었어요. 바꿔 줄래요?`:`이 약속을 꼭 지킬게요!`})}}var zf=e=>t=>{e(Vd(t))},Bf=Object.fromEntries(Object.entries({feed:Df,leaves:Of,hops:kf,match:Af,where:jf,garden:Mf,blocks:Nf,guest:Pf,tryit:Ff,comfort:If,together:Lf,promise:Rf}).map(([e,t])=>[e,zf(t)])),Vf=[[[`혼자 해도 돼`,`👍`],[`먼저 물어봐`,`🙋`],[`하지 마`,`🚫`]],[[`스스로 하기`,`👍`],[`먼저 묻기`,`🙋`],[`하지 않기`,`🚫`]]],Hf=e=>e.length>7?``:` `+e;async function Uf(e){let{M:t,cb:n}=e,r=n.data,i=r.jobs,a=i.map(()=>null),o=i.length,s=r.formal,c=Vf[+!!s],l=(e,t)=>s?t:e;e.phase=`talk`,e.moaAt(0,10.7),e.at(1.8,12,-2);let u=()=>e.deck([e.hud(e.dots(a.filter(e=>e!==null).length,o,n.easy?``:`정한 일 `))]),d=(t,n)=>e.PROP.sign(i[t].i+(n===null?``:`/`+c[n][1]),1.35),f=e=>{let t=o>4?3:2,n=e<t?0:1,r=n?o-t:t;return[((n?e-t:e)-(r-1)/2)*3.5,n?15.3:13]},p=i.map((t,n)=>{let i=e.put(d(n,null),...f(n),{key:`j`+n,solid:.7,top:2.1,r:1.8,label:()=>`${t.i} ${t.t}`,touch:async()=>{e.phase===`walk`&&(e.phase=`busy`,a[n]=await e.ask(i,`${t.t}. ${l(`모아에게 어떻게 맡길까요?`,`어디까지 맡길까요?`)}`,c.slice(0,r.modes).map((e,t)=>[e[0],t,e[1]])),e.swap(i,d(n,a[n])),e.grow(i.mesh),e.sfx.snap(),u(),e.phase=`walk`,a.includes(null)||e.tell(l(`다 정했어요. 모아에게 가요!`,`다 정했습니다. 모아에게 가세요.`),4))}});return i});t.on=!0,t.label=`🤝 맡기기`,t.touch=async()=>{if(e.phase===`walk`){if(a.includes(null))return void await e.say(t,l(`아직 정하지 않은 일이 있어요. 그림판을 모두 봐 주세요.`,`아직 정하지 않은 일이 있습니다. 그림판을 모두 확인해 주세요.`));await e.ask(t,l(`이대로 맡길래요?`,`이대로 맡기겠습니까?`),[[l(`응, 부탁해!`,`맡기기`),1,`👍`],[`더 볼래`,0,`👀`]].map(e=>s&&!e[1]?[`다시 보기`,0]:e))&&m()}},await $(e,...r.open),e.phase=`walk`,u(),e.tell(l(`그림판을 눌러 하나씩 정해요.`,`그림판을 눌러 하나씩 정하세요.`));async function m(){e.phase=`go`,h(!0),e.view(0,13,5.4,{tall:3.4,follow:t,lim:3}),e.at(-5.4,11.4,1.2);let s=[],u=0;for(let[r,o]of i.entries()){let i=p[r],d=a[r],f,m=!0,h=c[d][0];if(await e.go(t,i.x+(i.x>2?-1.35:1.35),i.z-.5,5),t.look=i,d===0){let r=!1;if(o.self[1]){let i,a=new Promise(e=>{i=e});e.tell(o.go,6,t),e.deck([[`✋ 멈춰!`,()=>{r=!0,i()},{k:`stop`}]]),n.point?.(e.G.low.querySelector(`button`)),await Promise.race([e.wait(n.list?.()?15:n.easy?5:4),a]),e.deck([]),e.quiet()}f=r?l(`멈췄어요! 이건 먼저 물어볼 일이었네요.`,`멈췄습니다. 먼저 물어야 할 일이었습니다.`):o.self[0],m=r||!o.self[1],r&&(h+=`, 사람이 멈춤`)}else if(d===1){let n=await e.ask(t,o.ask[0],[[l(`응, 그렇게 해`,`허락하기`),1,`👍`],[l(`잠깐, 안 돼`,`허락하지 않기`),0,`✋`]]);m=n===o.ask[1],f=o.ask[m?2:3],h+=n?`, 허락함`:`, 허락하지 않음`}else f=o.no[0],m=!o.no[1];m?e.sfx.good():e.sfx.hmm(),await e.say(t,f),t.look=null,e.put(e.PROP.lantern(m?`#ffd25a`:`#a9a59a`,.8,m),i.x+(i.x>2?1:-1),i.z+.2),m||u++,s.push([o,h,f,m])}let d=Pd(i,a)>1;d&&(u++,e.light(1),e.sfx.hmm()),await e.go(t,0,11,5),d&&await e.say(t,l(`작은 일까지 다 물어보다가 해가 졌어요.`,`작은 일까지 모두 묻느라 해가 졌습니다.`)),r.book&&await e.paper(`모아가 남긴 기록`,e.E(`ol`,{},s.map(([t,n,r,i])=>e.E(`li`,{},`${t.t} (${n}) `,e.E(`small`,{},`${i?`괜찮음`:`문제 생김`}. ${r}`)))),l(`다 읽었어요`,`확인했습니다`));let f=[0,1,2].map(e=>a.filter(t=>t===e).length);e.end({bad:u,pic:e.shot(0,13.6,3.6),log:`${o}가지 일 가운데 ${[`혼자 하게`,`먼저 묻게`,`하지 않게`].map((e,t)=>f[t]?`${f[t]}가지는 ${e}`:``).filter(Boolean).join(`, `)} 맡겼고,`,say:u?r.bad:r.good})}let h=t=>e.G.freeze(t)}async function Wf(e){let{M:t,cb:n}=e,r=n.data,i=r.formal,a=(e,t)=>i?t:e,o=r.fixed.map(e=>[...e]),s=Math.max(...r.nodes.map(e=>e.r))+1,c=Object.fromEntries(r.nodes.map(e=>[e.k,e])),l=[`#c98a3b`,`#4f8fc4`,`#7a5ba8`],u=null,d=[];e.phase=`talk`,e.moaAt(-5.3,12.2,.9),e.at(-3.6,12.4,2);let f=e=>(s>3?[15.2,13.5,11.8,10.1]:[15.2,13,10.8])[e],p=e=>(e.i?e.i+` `:``)+e.t,m=t=>{let n=_[t[0]],i=_[t[2]],a=e.ground,o=new G(n.x,a(n.x,n.z)+.85,n.z),s=new G(i.x,a(i.x,i.z)+.85,i.z),c=o.clone().lerp(s,.5);c.y-=.3;let u=r.nodes.length&&t[1]===`has`?`#5fae72`:l[r.rels.findIndex(e=>e[0]===t[1])]||l[0],d=new $r(new ao(new aa(o,c,s),20,.07,8),new _o({color:u})),f=s.clone().sub(o).normalize(),p=new $r(new Mi(.2,.42,10),d.material);p.position.copy(o.clone().lerp(s,.72)),p.position.y-=.2,p.quaternion.setFromUnitVectors(new G(0,1,0),f);let m=new sn;return m.add(d,p),e.G.root.add(m),m},h=()=>{d.forEach(t=>{e.G.root.remove(t),t.children[0].geometry.dispose()}),d.length=0,o.forEach(e=>d.push(m(e))),g()},g=()=>e.deck([e.hud(u?`🪢 ${p(c[u])} ➜ ❓`:`🪢 ${o.length}`)]),_={};for(let t of r.nodes){let n=r.nodes.filter(e=>e.r===t.r),i=n.indexOf(t),a=_[t.k]=e.put(e.PROP.sign((t.i?t.i+`/`:``)+t.s,1.5),(i-(n.length-1)/2)*(n.length>3?2.6:3.1)+.7,f(t.r),{key:t.k,solid:.6,top:1.9,r:1.5,label:()=>`🪢${Hf(t.t)} ${u===t.k?`줄 놓기`:u?`여기에 잇기`:`줄 잡기`}`,touch:()=>v(t)});a.mesh.rotation.x=-.32}let v=async t=>{if(e.phase!==`walk`)return;if(!u){u=t.k,e.sfx.pop(),g(),e.tell(a(`줄을 잡았어요. 이을 곳을 눌러요.`,`줄을 잡았습니다. 이을 곳을 누르세요.`),3);return}if(u===t.k)return u=null,e.sfx.pop(),g();let[n,i]=c[u].r<t.r?[c[u],t]:[t,c[u]];if(u=null,n.r===i.r)return e.sfx.hmm(),g(),e.tell(a(`이 둘은 나란히 있어요. 위쪽 그림에 이어 봐요.`,`같은 줄에 있는 것끼리는 잇지 않습니다. 위쪽 표지에 이어 보세요.`),4);let s=o.findIndex(e=>e[0]===n.k&&e[2]===i.k);if(s>=0)return r.fixed.some(e=>e[0]===n.k&&e[2]===i.k)?(g(),e.tell(a(`이 줄은 처음부터 있던 줄이에요.`,`처음부터 있던 줄입니다.`),3)):(o.splice(s,1),e.sfx.pop(),h(),e.tell(a(`줄을 풀었어요.`,`줄을 풀었습니다.`),2));e.phase=`busy`;let l=`has`;i.has||(l=r.rels.length>1?await e.ask(_[i.k],`${n.t}, ${i.t}. ${a(`무슨 줄로 이을까요?`,`어떤 관계로 이을까요?`)}`,r.rels.map(e=>[e[1].replace(`A`,n.t).replace(`B`,i.t),e[0]])):r.rels[0][0]),o.push([n.k,l,i.k]),e.sfx.snap(),h(),e.phase=`walk`,e.tell(i.has?`${n.t}: ${i.t}`:r.rels.find(e=>e[0]===l)[1].replace(`A`,n.t).replace(`B`,i.t),3)};t.on=!0,t.label=`❓ 물어보기`,t.touch=async()=>{e.phase===`walk`&&await e.ask(t,a(`이 줄만 따라가서 답할게요. 물어볼래요?`,`이 지도만 따라가서 답하겠습니다. 시작할까요?`),[[a(`응, 물어볼래`,`묻기`),1,`👍`],[a(`더 이을래`,`더 잇기`),0,`🪢`]])&&b()},await $(e,...r.open);let y=t=>e.view(.2,13,s>3?5.9:5.7,{y:.6,p:.98,tall:3.5,follow:t,lim:3.4});y(e.P),e.phase=`walk`,h(),e.tell(a(`그림판 두 개를 차례로 누르면 줄이 이어져요.`,`표지 두 개를 차례로 누르면 줄이 이어집니다.`),5);async function b(){e.phase=`go`,u=null,e.G.freeze(!0),e.at(-5.4,14.9,1.4),y(t);let n=0;for(let i of r.ask){e.deck([e.hud(i.t)]),await e.say(e.P,i.t);let s=Nd(o,i.a,i.p,r.follow),l;if(s){for(let n of s)await e.go(t,_[n].x-.95,_[n].z+.35,5.5),e.sfx.pop(),await e.wait(.25);l=i.yes,await e.say(t,`${s.map(e=>c[e].t).join(` ➜ `)}. ${a(`줄이 이어져 있어요. 그래요!`,`길이 이어져 있습니다. 그렇습니다.`)}`)}else await e.go(t,_[i.a].x-.95,_[i.a].z+.35,5.5),l=!i.yes,await e.say(t,a(`이어진 줄이 없어요. 그렇다고 말할 수 없어요.`,`이어진 길이 없습니다. 그렇다고 말할 수 없습니다.`)),i.open&&(l=!!await e.ask(t,i.open[0],[[i.open[1],0],[i.open[2],1]]));l?e.sfx.good():e.sfx.hmm(),await e.say(e.P,l?i.ok:s||i.open?i.no:a(`어, 그런데 줄이 빠졌나 봐.`,`필요한 줄이 빠져 있습니다.`)),l||n++}await e.go(t,-5,12.2,5.5),e.end({bad:n,pic:e.shot(.4,13,4),log:`줄 ${o.length}개로 지도를 만들었고,`,say:n?r.bad:r.good})}}var Gf=e=>t=>{e(Vd(t))},Kf={errand:Gf(Uf),ropes:Gf(Wf)},{jo:qf}=Md,Jf=async(e,t,n=`시작합니다`,r=`더 살펴보겠습니다`)=>e.ask(e.M,t,[[n,1],[r,0]]),Yf=(e,t,n=3.4,r=[13,15.3])=>{let i=Math.ceil(t/2),a=e<i?0:1,o=a?t-i:i;return[((a?e-i:e)-(o-1)/2)*n,r[a]]},Xf=(e,t)=>Y(Q(`#fffaf0`,[0,.06,0],[.95,.08,.62],.02),Q(e,[0,.12,0],[.3,.05,.3],.02),t||null),Zf=(e,t,n,r,i,a=2.2,o=.42)=>{let s=Y(Z(r,[0,.5,0],o,1)),c=e.put(s,t,n,{top:2.4,up:.8,solid:o});s.scale.y=.02;let l=.02;return c.set=(t,n=.8)=>{let r=l,i=Math.max(.02,t*a);return l=i,e.tween(n,e=>{s.scale.y=r+(i-r)*e})},i&&(c.tag=e.put(e.PROP.sign(i,1.3),t,n+.75,{y:-.86})),c},Qf=(e,t,n,r,i)=>new Promise(a=>{let{G:o,E:s}=e;e.quiet(),o.freeze(!0);let c=s(`input`,{type:`text`,maxlength:String(r),"aria-label":n,style:`width:min(200px,46vw);font-size:19px`}),l=()=>{let n=c.value.replace(/[/<>]/g,` `).trim();if(n.length<2)return c.focus();e.hush(t),o.freeze(!1),a(n)};o.bubble(t,[s(`p`,{},n),s(`form`,{onsubmit:e=>{e.preventDefault(),l()}},c,s(`button`,{class:`g3pick`,style:`white-space:nowrap;flex:none`},i)),e.cb.list?.()?s(`div`,{class:`g3step`},[`종이비행기 날리기`,`끝말잇기`,`노래 부르기`].map(e=>s(`button`,{class:`g3pick`,type:`button`,onclick:()=>{c.value=e,l()}},e))):``],`talk`),e.cb.list?.()||c.focus({preventScroll:!0})}),$f=e=>{let t=e.split(` `),n=Math.ceil(t.length/2);return t.length<2?e:t.slice(0,n).join(` `)+`/`+t.slice(n).join(` `)};async function ep(e){let{M:t,cb:n}=e,r=n.lab,i=n.core,a=r.pool,o=r.tests,s=[`“당첨됐다는 말에 속아서 눌렀어. 돈이 빠져나갔어.”`,`“택배인 줄 알고 눌렀는데 가짜 화면이었어.”`,`“도서관 강좌 안내를 못 봐서 신청이 끝나 버렸어.”`,`“발표 자료를 보내 달라고 했는데 답이 없더라. 우리 모둠은 자료 없이 발표했어.”`,`“쿠폰이라기에 눌렀더니 광고가 끝없이 와.”`,`“숙제 보내 달라고 했는데 왜 답을 안 했어?”`],c=null,l=[],u=[],d=0;e.phase=`talk`,e.moaAt(0,10.4),e.at(1.9,11.8,-2);let f=e.put(e.PROP.crate(`받은 문자`,[]),-4.4,11.6,{key:`inn`,solid:.9,top:1.7,r:2,on:!1,label:`받은 문자 살펴보기`,touch:()=>y(0)}),p=e.put(e.PROP.crate(`스팸함`,[]),4.4,11.6,{key:`jam`,solid:.9,top:1.7,r:2,on:!1,label:`스팸함 살펴보기`,touch:()=>y(1)}),m=()=>e.deck(c===`word`?[...r.words.map((t,n)=>[t,()=>{u.includes(n)?u.splice(u.indexOf(n),1):u.length<2?u.push(n):e.tell(`낱말은 두 개까지 막을 수 있습니다.`,3),m()},{on:u.includes(n),k:`w`+n}]),e.hud(`이 낱말이 있으면 막습니다`)]:c?[e.hud(e.dots(l.length,4,`본보기 `),`스팸 ${l.filter(e=>a[e][1]).length}통, 아닌 것 ${l.filter(e=>!a[e][1]).length}통`)]:[]),h=a.map(([t,n],r)=>{let[i,a]=Yf(r,8,2.6,[13.2,15]),o=e.put(Xf(n?`#c94f3d`:`#4f8fc4`),i,a,{key:`s`+r,top:1,up:.3,r:1.5,on:!1,label:()=>l.includes(r)?`본보기에서 빼기`:`본보기로 넣기`,touch:async()=>{if(e.phase!==`walk`)return;if(l.includes(r))return l.splice(l.indexOf(r),1),o.lamp&&e.del(o.lamp),o.lamp=null,e.sfx.pop(),m();if(l.length===4)return e.tell(`네 통이 다 찼습니다. 하나를 빼면 바꿀 수 있습니다.`,3);e.phase=`busy`;let s=await e.ask(o,`“${t}” (${n?`스팸`:`스팸 아님`}). 본보기로 쓰겠습니까?`,[[`넣기`,1],[`두고 가기`,0]]);e.phase=`walk`,s&&(l.push(r),o.lamp=e.put(e.PROP.lantern(n?`#e98a72`:`#8fb7d6`,.55),i+.55,a-.1),e.sfx.good(),m())}});return o});t.on=!0,t.touch=async()=>{if(e.phase===`check`){await e.ask(t,`이대로 하루를 마치겠습니까?`,[[`마칩니다`,1],[`한 번 더 봅니다`,0]])&&b();return}if(e.phase!==`walk`)return;if(!c||!(c===`word`?u:l).length)return g();let n=await e.ask(t,`이 거르개로 오늘 온 문자 여섯 통을 거르겠습니까?`,[[`거르기`,1],[`더 고르기`,0],[`거르개 종류 바꾸기`,2]]);n===1&&v(),n===2&&g()};async function g(){e.phase=`busy`;let n=await e.ask(t,`어떤 거르개를 만들겠습니까?`,[[`정한 낱말이 있으면 막기`,`word`],[`본보기를 보여 주고 배우게 하기`,`learn`]]);c=n,h.forEach(e=>{e.on=n===`learn`}),e.phase=`walk`,m(),e.tell(n===`word`?`아래에서 막을 낱말을 두 개까지 고르십시오.`:`빨간 문자는 스팸, 파란 문자는 스팸이 아닙니다. 네 통까지 고르십시오.`,5)}await $(e,`오늘은 봉사 모임과 모둠에서 중요한 문자가 오는 날입니다.`,`스팸을 막을 거르개가 필요합니다. 낱말로 막을 수도, 본보기로 가르칠 수도 있습니다.`,`만든 뒤에 처음 보는 문자 여섯 통으로 써 보겠습니다.`),g();let _=[];async function v(){e.phase=`go`,e.G.freeze(!0),e.deck([]),h.forEach(t=>{t.on=!1,t.mesh.visible=!1,t.lamp&&e.del(t.lamp),t.lamp=null}),e.view(0,12.6,5.6),e.at(-1.6,14,2.6);let n=l.map(e=>a[e]);_=[];for(let[t,[a]]of o.entries()){let o=c===`word`?+u.some(e=>a.includes(r.words[e])):+(i.bayes(n,a)>.5),s=e.put(Xf(`#f2c744`),0,12,{top:1.2});e.tell(`“${a}”`,9,s),await e.wait(1.5),e.quiet(),await e.fly(s.mesh,(o?4.4:-4.4)+(t%3-1)*.3,11.7,.75,.5),e.sfx.snap(),_.push(o)}e.G.freeze(!1),e.view(0,12.6,5.6),e.phase=`check`,f.on=p.on=!0,e.deck([e.hud(`받은 문자 ${_.filter(e=>!e).length}통, 스팸함 ${_.filter(e=>e).length}통. 옮길 수 있는 문자 1통`)]),await e.say(t,`제가 걸렀지만 짐작이라 틀릴 수 있습니다. 두 상자를 열어 보고, 한 통은 직접 옮겨 주십시오.`)}async function y(t){if(e.phase!==`check`)return;e.phase=`busy`;let n=t?p:f,r=o.map((e,t)=>t).filter(e=>_[e]===t),i=await e.ask(n,r.length?d?`${r.map(e=>`“${o[e][0]}”`).join(` `)} 이미 한 통을 옮겼습니다.`:t?`스팸함입니다. 잘못 들어온 문자가 있습니까?`:`받은 문자입니다. 스팸이 섞여 있습니까?`:`상자가 비어 있습니다.`,[...d?[]:r.map(e=>[`${o[e][0]} 옮기기`,e]),[`그대로 둡니다`,-1]]);i>=0&&(_[i]=1-t,d=1,e.sfx.snap(),e.deck([e.hud(`받은 문자 ${_.filter(e=>!e).length}통, 스팸함 ${_.filter(e=>e).length}통. 한 통을 옮겼습니다`)])),e.phase=`check`}async function b(){e.phase=`go`,e.G.freeze(!0),f.on=p.on=!1;let t=o.map((e,t)=>t).filter(e=>_[e]!==o[e][1]),n=[e.who(4,-2.2,14.2),e.who(0,2.2,14.2)];for(let[r,i]of t.entries()){let t=n[r%2];t.sad=1,e.sfx.hmm(),await e.say(t,s[i].replace(/[“”]/g,``))}t.length||(n.forEach(e=>{e.joy=1}),await e.say(n[0],`자료 보내 줘서 고마워! 발표 잘했어.`)),e.end({bad:t.length,pic:e.shot(0,13,3.4),log:`${c===`word`?`낱말 ${u.length}개로 막는`:`본보기 ${l.length}통으로 배운`} 거르개를 썼고,`,say:t.length?`거르개는 뜻이 아니라 낱말을 보고 짐작합니다. 다르게 만들어 보겠습니까?`:`거르개를 쓰면서도 놓칠 수 있는 곳을 직접 살폈습니다.`})}}async function tp(e){let{M:t,cb:n}=e,r=n.core,i=[`어른`,`어린이`,`노인`],a=[[0,1],[0,2]],o=[];e.phase=`talk`,e.moaAt(0,10.4),e.at(2,11.8,-2);let s=e.put(e.PROP.bot(`#cfe3ea`,`안내기`),-2.6,11.4,{solid:.8,top:2.3,key:`kiosk`,r:2,label:`안내기 성적 보기`,touch:async()=>{if(e.phase!==`walk`)return;let t=await e.ask(s,`지금 성적을 어떻게 보겠습니까?`,[[`전체 평균만`,0],[`집단별로 나누어`,1]]),n=r.voices(a.concat(o));t?(e.phase=`busy`,await l(n),await e.say(s,`어른 ${Math.round(n.acc[0])}%, 어린이 ${Math.round(n.acc[1])}%, 노인 ${Math.round(n.acc[2])}%를 알아듣습니다.`),e.phase=`walk`):await e.say(s,`평균 ${Math.round(n.avg)}%를 알아듣습니다.`)}}),c=i.map((t,n)=>Zf(e,1.9+n*1.35,10.7,[`#4f8fc4`,`#ef9a4a`,`#8f6fb8`][n],t,1.9,.36)),l=e=>Promise.all(c.map((t,n)=>t.set(e.acc[n]/100))),u=()=>e.deck([e.hud(e.dots(o.length,2,`새 녹음 `),`배운 녹음: ${i.map((e,t)=>[e,[...a,...o].filter(e=>e[0]===t).length]).filter(e=>e[1]).map(e=>`${e[0]} ${e[1]}묶음`).join(`, `)}`)]),d=[[0,0,-4.6,13.2,.92],[0,4,5.4,13.5,.92],[1,0,-2.2,14.8,.56],[1,3,1.4,13.4,.56],[2,1,-5.6,15,.84],[2,4,3.4,15.1,.84]],f=[`녹음이 필요하다고? 좋아, “네”와 “아니요”를 말해 줄게.`,`나도 말해도 돼? 네! 아니요!`,`내 목소리도 쓸모가 있겠니? 천천히 말해 주마.`],p=d.map(([t,n,r,a,s],c)=>{let l=e.who(n,r,a,{size:s,gray:t===2,key:`p`+c,label:()=>l.rec?`녹음 지우기`:`${i[t]} 목소리 녹음하기`,touch:async()=>{if(e.phase!==`walk`)return;if(l.rec)return o.splice(o.indexOf(l.rec),1),l.rec=null,e.del(l.lamp),u(),e.tell(`녹음을 지웠습니다.`,2);if(o.length===2)return e.tell(`녹음할 자리는 두 묶음뿐입니다. 한 묶음을 지우면 바꿀 수 있습니다.`,4);e.phase=`busy`;let n=await e.ask(l,f[t],[[`고맙습니다. 녹음하겠습니다`,1],[`다음에 부탁드리겠습니다`,0]]);e.phase=`walk`,n&&(l.rec=[t,3+c%2],o.push(l.rec),l.lamp=e.put(e.PROP.lantern(`#ffd25a`,.5),r+.75,a),e.sfx.good(),u(),o.length===2&&e.tell(`두 묶음을 모았습니다. 모아에게 가십시오.`,3))}});return l});t.on=!0,t.touch=async()=>{e.phase===`walk`&&await Jf(e,`${o.length?`새 녹음까지 배우게 하고`:`녹음을 더하지 않고`} 안내기를 도서관 앞에 세우겠습니까?`,`세웁니다`)&&m()},await $(e,`“네”와 “아니요”를 알아듣는 안내기를 도서관 앞에 세우려고 합니다.`,`어른 녹음 두 묶음으로 가르쳤더니 평균 90%를 알아듣습니다.`,`세우기 전에 녹음 두 묶음을 더 넣을 수 있습니다. 누구의 목소리가 필요할지 찾아 주십시오.`),e.phase=`walk`,u(),e.tell(`안내기를 눌러 성적을 보거나, 이웃에게 다가가 녹음을 부탁하십시오.`,5);async function m(){e.phase=`go`,e.G.freeze(!0);let t=r.voices(a.concat(o));await l(t),e.deck([e.hud(`전체 평균 ${Math.round(t.avg)}%`)]),e.view(0,12.8,5.7);let n=0;for(let[r,i,a,o]of[[0,0,`내 말을 못 알아듣는구나.`,`바로 알아듣는구나.`],[1,2,`“네!” 했는데 자꾸 “아니요”래. 책을 못 찾았어.`,`내 말도 알아들었어!`],[2,4,`몇 번을 말해도 못 알아듣는구나. 그냥 돌아가야겠다.`,`천천히 말해도 알아듣는구나.`]]){let c=p[i],l=t.acc[r]>=90;c.touch=null,await e.go(c,-2.6+r*.4,13.1,4.5),c.look=s,await e.wait(.4),l?(c.joy=1,e.sfx.good()):(n++,c.sad=1,e.sfx.hmm()),await e.say(c,l?o:a),c.look=null,e.go(c,-5.4+r*2.1,15,4)}e.end({bad:n,pic:e.shot(0,12.4,4),log:`새 녹음 ${o.length}묶음을 더해 평균 ${Math.round(t.avg)}%를 만들었고,`,say:n?`평균은 ${Math.round(t.avg)}%인데 쓰지 못한 사람이 있습니다. 무엇을 보고 정해야 했겠습니까?`:`평균 뒤에 가려진 사람을 찾아 채웠습니다.`})}}async function np(e){let{M:t,cb:n}=e,r=n.core,i=r.FALSE,a=[null,null];e.phase=`talk`,e.moaAt(-5.2,13.6,1.3),e.at(-3,14.6,-2.4);let o=r.next(r.TEXT,`고래가`),s=r.next(r.TEXT,`바다에서`),c=e=>Math.round(e*100)+`%`,l=(t,n,r,i={})=>e.put(e.PROP.sign(t,1.35),n,r,{solid:.5,top:2,...i});l(`고래가`,-4.9,11.9);let u=o.map(([t,n],r)=>l(`${t}/${c(n)}`,-2.4,r?14:11.4,{key:`a`+r,label:`다음 말 보기`,touch:()=>e.phase===`walk`&&e.tell(r?`“새끼를” 다음은 언제나 “낳아요”입니다.`:`“바다에서” 다음에는 ${s.map(([e,t])=>`${e} ${c(t)}`).join(`, `)}입니다.`,7,u[r])}));s.forEach(([e,t],n)=>l(`${e}/${c(t)}`,.2,[10.6,12.2,13.8][n]));let d=[[i,`바다에서/알을`,`#c94f3d`,[7,27,47,67]],[`고래가 새끼를 낳아요`,`새끼를/낳아요`,`#4f8fc4`,[13,33,53,73]]],f=d.map(([,t,n],r)=>{let i=Zf(e,3+r*2.1,12,n,t,2.4);return i.key=`j`+r,i.r=1.9,i.label=()=>a[r]?`예측 바꾸기`:`몇 번 나올지 예측하기`,i.touch=()=>m(r),e.G.things.push(i),i}),p=()=>e.deck([e.hud(`백 번 만들 때 예측: `,...d.map(([t],n)=>e.E(`span`,{},`${t.split(` `).slice(1,3).join(` `)} ${a[n]?a[n]+`번쯤`:`?`}`)))]);async function m(t){e.phase===`walk`&&(e.phase=`busy`,a[t]=await e.ask(f[t],`“${d[t][0]}”는 백 번 가운데 몇 번쯤 나오겠습니까?`,d[t][3].map(e=>[`${e}번쯤`,e])),p(),e.phase=`walk`,a[0]&&a[1]&&e.tell(`예측을 마쳤습니다. 모아에게 가십시오.`,3))}t.on=!0,t.touch=async()=>{if(e.phase===`walk`){if(!a[0]||!a[1])return void await e.say(t,`막대 두 개에 예측을 먼저 적어 주십시오. 표지의 백분율을 따라가 보면 셈할 수 있습니다.`);await Jf(e,`이제 문장을 백 번 만들겠습니까?`,`만듭니다`,`예측을 고치겠습니다`)&&g()}},await $(e,`고래 축제 현수막을 백 장 만들려고 합니다. 그런데 저는 뜻을 모르고 말을 이어 붙여서 틀린 문장도 만듭니다.`,`표지를 왼쪽부터 보십시오. “고래가” 다음에는 67%가 “바다에서”로, 33%가 “새끼를”로 갑니다.`,`“고래가 바다에서 알을 낳아요”는 틀린 문장입니다. 백 장 가운데 몇 장이나 나오겠습니까? 오른쪽 막대 두 개를 눌러, 두 문장이 몇 번씩 나올지 예측해 주십시오.`),e.phase=`walk`,p();let h=t=>e.view(-.5,13,5.9,t===e.P?{}:{follow:t});h(e.P);async function g(){e.phase=`go`,e.G.freeze(!0),h({x:3.6,z:12});let n=r.rng(11+e.round*7),i=[0,0],o={};for(let t=0;t<100;t++){let a=r.make(r.TEXT,1,n);o[a]=(o[a]||0)+1,d.forEach(([e],t)=>{a===e&&i[t]++}),t%5==4&&(e.sfx.step(),e.deck([e.hud(`${t+1}번째: “${a}”`)]),await Promise.all(f.map((e,t)=>e.set(i[t]/60,.16))))}e.deck([e.hud(`틀린 문장 ${i[0]}번, 새끼를 낳는다는 문장 ${i[1]}번`)]);let s=[27,33],c=0;for(let t of[0,1]){let n=a[t]===s[t];n||c++,n?e.sfx.good():e.sfx.hmm(),await e.say(f[t],n?`예측 ${a[t]}번쯤, 결과 ${i[t]}번. 우연히 조금 흔들렸지만 셈이 맞았습니다.`:`예측 ${a[t]}번쯤, 결과 ${i[t]}번입니다. ${t?`“새끼를”까지만 가면 나머지는 정해져 있습니다.`:`“바다에서”로 간 67%에서 다시 40%만 “알을”로 갑니다.`}`)}h({x:-2.8});let l=await e.ask(t,`백 장 가운데 ${i[0]}장이 틀렸습니다. 현수막을 어떻게 걸겠습니까?`,[[`가장 많이 나온 문장은 맞을 테니 그 문장만 건다`,0],[`다시 백 번 만들어 똑같이 나오면 건다`,1],[`고래 책에서 확인한 문장만 건다`,2]]),u=e.who(3,-2.6,15);l===2?(u.joy=1,await e.say(u,`고래는 새끼를 낳는다고 책에 있어. 이 현수막은 믿고 걸 수 있겠다!`)):(c++,u.sad=1,e.sfx.hmm(),await e.say(u,l?`다시 만들어도 틀린 문장이 비슷하게 섞여 나왔어. 되풀이한다고 확인이 되지는 않네.`:`다시 만들면 다른 문장이 가장 많이 나올 수도 있어. 많이 나왔다고 맞는 문장은 아니잖아.`)),e.end({bad:c,pic:e.shot(2.4,12.6,4),log:`백 번 만들어 틀린 문장이 ${i[0]}번 나왔고,`,say:c?`확률을 곱해 보고, 자주 나온 말과 맞는 말을 나누어 다시 해 보겠습니까?`:`확률로 예측하고, 사실은 책에서 확인했습니다.`})}}async function rp(e){let{M:t,cb:n}=e,r=n.lab,i=r.sources,a=r.lines.map(()=>null),o=[null,null,null],s=new Set,c=[``,`시에서 전화가 왔어. 석 달 해 보고 정한다고 했지, 정한 적이 없대.`,`전교생의 대부분이라고? 나는 질문을 받은 적이 없는데.`,``,`신호만 믿고 뛰어 건너려던 동생을 붙잡았어. 사고가 사라진다는 근거가 어디 있어?`];e.phase=`talk`,e.moaAt(0,10.3),e.at(1.8,11.7,-2);let l=[`시 공고`,`학교 신문`,`동네 블로그`],u=[-5.2,-2.6,5.4],d=[11.4,12.2,11.6],f=[],p=i.map(([t,n],r)=>{let i=e.put(e.PROP.sign(l[r],1.45),u[r],d[r],{key:`s`+r,solid:.6,top:2,r:1.8,label:()=>`${l[r]} 읽기`,touch:async()=>{if(e.phase===`walk`){if(e.phase=`busy`,await e.paper(t,[e.E(`p`,{},n)],`다 읽었습니다`),s.add(r),o[r]===null){let t=await e.ask(i,`“8초 길어진다”는 내용을 ${qf(l[r],`은`,`는`)} 어디에서 가져왔습니까?`,[[`직접 정하거나 알아냈다`,r],...[0,1,2].filter(e=>e!==r).map(e=>[`${l[e]}에서 가져왔다`,e])]);t===[0,0,1][r]?(o[r]=t,e.sfx.good(),t===r?e.tell(`8초 늘린다는 소식은 이 글에서 처음 나왔습니다.`,3,i):m(r,t)):(e.sfx.hmm(),await e.say(i,`글을 다시 보십시오. 어디에서 보았는지 적혀 있습니다.`))}e.phase=`walk`,g()}}});return i}),m=(t,n)=>{let r=p[t],i=p[n],a=e.ground,o=new G(r.x,a(r.x,r.z)+1.78,r.z),s=new G(i.x,a(i.x,i.z)+1.78,i.z),c=o.clone().lerp(s,.5);c.y+=.7;let l=new $r(new ao(new aa(o,c,s),24,.06,8),new _o({color:`#c98a3b`}));e.G.root.add(l),f.push(l)},h=[`맞음`,`다름`,`알 수 없음`],g=()=>e.deck([e.hud(e.dots(o.filter(e=>e!==null).length,3,`처음 나온 곳 `),e.dots(a.filter(e=>e!==null).length,5,`판정 `))]);r.lines.map(([t],n)=>{let r=e.put(e.PROP.sign(`${n+1}번/문장`,1.25),(n-2)*2.2,14.9,{key:`l`+n,solid:.55,top:2,r:1.7,label:()=>a[n]===null?`${n+1}번 문장 판정하기`:`${n+1}번 다시 판정하기`,touch:async()=>{if(e.phase===`walk`){if(s.size<3)return void await e.say(r,`“${t}” 자료 세 편을 모두 읽은 뒤에 판정할 수 있습니다.`);e.phase=`busy`,a[n]=await e.ask(r,`“${t}” 자료와 견주면 어떻습니까?`,h.map((e,t)=>[e,t])),e.swap(r,e.PROP.sign(`${n+1}번/${h[a[n]]}`,1.25)),e.grow(r.mesh),e.sfx.pop(),g(),e.phase=`walk`}}});return r}),t.on=!0,t.touch=async()=>{if(e.phase!==`walk`)return;if(o.includes(null)||a.includes(null))return void await e.say(t,o.includes(null)?`자료 세 편이 어디에서 나왔는지 아직 모릅니다. 읽고 이어 주십시오.`:`판정하지 않은 문장이 있습니다.`);let n=await e.ask(t,`기사 끝에 “○곳에서 따로 확인했다”고 적으려고 합니다. 8초 길어진다는 내용은 몇 곳에서 따로 확인한 것입니까?`,[[`세 곳`,3],[`두 곳`,2],[`한 곳`,1]]);await Jf(e,`맞다고 한 문장만 실어 기사를 내겠습니까?`,`냅니다`)&&_(n)},await $(e,`학교 앞 보행 신호가 8초 길어진다는 기사를 썼습니다. 내보내기 전에 틀린 곳을 찾아 주십시오.`,`먼저 뒤쪽 자료 세 편을 읽고, 누가 누구의 글을 옮겼는지 찾아 주십시오. 찾으면 줄이 이어집니다.`,`그다음 앞쪽 표지에 있는 기사 문장 다섯 개를 자료와 견주어 주십시오.`),e.phase=`walk`,g();async function _(t){e.phase=`go`,e.G.freeze(!0),e.view(0,13.4,5.8),e.at(-1.5,13,.4);let n=0,i=[e.who(0,-3.6,13.4),e.who(3,3.6,13.4)];for(let[t,o]of r.lines.entries())if(a[t]!==o[1]){n++;let r=i[t%2];r.sad=1,e.sfx.hmm(),await e.say(r,a[t]===0?c[t]:`${t+1}번 문장 말이야. ${o[3]}`)}t!==1&&(n++,e.sfx.hmm(),await e.say(i[0],`${t===3?`세`:`두`} 곳에서 확인했다더니, 줄을 따라가니 모두 시 공고였어.`)),n||(i.forEach(e=>{e.joy=1}),e.light(.9),await e.say(i[1],`시범 운영이라는 것까지 알게 됐어. 믿을 만한 기사네!`)),e.end({bad:n,pic:e.shot(0,13,4),log:`세 자료를 견주어 기사를 냈고,`,say:n?`글이 몇 편인지가 아니라 처음 말한 곳이 어디인지 보며 다시 해 보겠습니까?`:`처음 말한 곳을 찾고, 근거만큼만 말하는 기사가 되었습니다.`})}}async function ip(e){let{M:t,cb:n}=e,r=n.core,i=[[10,1],[40,2],[160,4]],a=[],o=6;e.phase=`talk`,e.moaAt(0,10.4),e.at(1.8,11.8,-2);let s=r.rng(2027+e.round*13),c=()=>e.deck([e.hud(e.dots(o,6,`남은 시간 `),a.length?`조사 ${a.length}번`:`공 하나가 조사 한 번입니다`)]),l=e=>-3.6+e/100*7.2;e.put(Y(Q(`#b98b58`,[0,.16,0],[7.8,.12,.3],.03)),0,12.6,{}),[0,50,100].forEach(t=>e.put(e.PROP.sign(t+`%`,.9),l(t),11.9,{y:-.6}));let u={},d=(t,n,r)=>{let i=Math.round(t/6),a=u[i]=(u[i]||0)+1,o=X(n?`#c94f3d`:`#4f8fc4`,[0,0,0],r>100?.3:r>20?.23:.16),s=e.put(o,n?-5:5,14.6,{y:.8});return e.fly(s.mesh,l(t),12.6,.1+a*.42,.7)},f=(t,n,l,u,f)=>{f.forEach(([t,n,r])=>e.who(t,n,r,{size:.6}));let p=e.put(e.PROP.sign(l,1.5),n,14.6,{key:u,solid:.6,top:2,r:1.9,label:t?`운동장 앞에서 묻기`:`제비뽑기로 묻기`,touch:async()=>{if(e.phase!==`walk`)return;let n=i.filter(e=>e[1]<=o);if(!n.length)return e.tell(`해가 져서 더 물을 시간이 없습니다. 모아에게 가십시오.`,4);e.phase=`busy`;let l=await e.ask(p,t?`아침마다 운동장에 나오는 학생들입니다. 몇 명에게 묻겠습니까?`:`전교생 400명의 이름이 든 통입니다. 몇 명을 뽑겠습니까?`,[...n.map(([e,t])=>[`${e}명 (시간 ${t}칸)`,e]),[`그만두기`,0]]);if(l){let n=Math.min(l,t?80:400),u=r.survey(t,n,s);o-=i.find(e=>e[0]===l)[1],a.push([t,n,u]),c(),t&&l>80&&await e.say(p,`여기에는 80명뿐이라 80명에게 물었습니다.`),await d(u,t,n),e.sfx.pop(),await e.say(p,`${n}명 가운데 ${Math.round(u)}%가 찬성했습니다.`),e.light(.2+(6-o)/6*.7)}e.phase=`walk`}});return p};f(!0,-4.4,`운동장/앞`,`club`,[[0,-6,13.6],[2,-5.6,15.2],[4,-2.9,15.3]]),f(!1,4.4,`전교생/이름 통`,`lot`,[[1,6,13.7],[3,2.9,15.2]]),t.on=!0,t.touch=async()=>{if(e.phase===`walk`){if(!a.length)return void await e.say(t,`아직 아무에게도 묻지 않았습니다. 두 곳 가운데 한 곳에서 조사해 주십시오.`);await Jf(e,`조사를 마치고 학교에 알리겠습니까?`,`알립니다`,`더 조사하겠습니다`)&&(e.phase=`busy`,p(await e.ask(t,`무엇이라고 알리겠습니까?`,[[`학생 거의 모두가 찬성한다`,90],[`찬성과 반대가 반쯤으로 갈린다`,50],[`학생 거의 모두가 반대한다`,10]]),await e.ask(t,`무엇을 함께 적겠습니까?`,[[`비율만 크게 적는다`,0],[`사람 수만 적는다`,0],[`누구를 어떻게 골라 몇 명에게 물었는지 적는다`,1]])))}},await $(e,`“학생의 90%가 아침 운동에 찬성했다”는 글이 돌고 있습니다.`,`학교가 월요일부터 모두 아침 7시 30분에 운동하는 규칙을 만들려고 합니다.`,`정말 그런지 직접 물어봐 주십시오. 왼쪽은 운동장 앞, 오른쪽은 전교생 이름을 넣은 통입니다. 해가 지기 전까지 여섯 칸만큼 물을 수 있습니다.`),e.phase=`walk`,c(),e.tell(`조사할 때마다 찬성 비율 자리에 공이 놓입니다. 빨간 공은 운동장, 파란 공은 제비뽑기입니다.`,5);async function p(t,n){e.phase=`go`,e.G.freeze(!0);let r=a.some(e=>!e[0]&&e[1]>=40),i=[e.who(1,-1.6,14),e.who(4,1.6,14)],o=0;e.view(0,13.2,5.4),e.at(3.4,13.4,-1),t===50?r||(o++,e.sfx.hmm(),await e.say(i[0],`맞는 것 같기는 한데, 이 조사로 어떻게 알았어? 골고루 뽑아 충분히 물은 적이 없는걸.`)):(o++,i[0].sad=i[1].sad=1,e.sfx.hmm(),await e.say(i[0],t===90?`모두 찬성했다더니 월요일 아침에 절반이 나오지 않았어. 나한테는 묻지도 않았잖아.`:`운동하고 싶은 학생도 많은데 이야기도 없이 없던 일이 됐어.`)),n||(o++,e.sfx.hmm(),await e.say(i[1],`누구에게 물었는지 안 적혀 있네. 이 숫자를 믿어도 되는지 알 수가 없어.`)),o||(i.forEach(e=>{e.joy=1}),await e.say(i[0],`반쯤 갈리니까 하고 싶은 사람만 하는 모임으로 바꾼대. 나는 갈래!`)),e.end({bad:o,pic:e.shot(0,12.8,4),log:`${a.map(([e,t,n])=>`${e?`운동장`:`제비뽑기`} ${t}명 ${Math.round(n)}%`).join(`, `)}로 조사했고,`,say:o?`많이 묻는 것과 골고루 묻는 것은 다릅니다. 시간을 되돌려 보겠습니까?`:`골고루 뽑아 묻고, 어떻게 물었는지까지 알렸습니다.`})}}async function ap(e){let{M:t,cb:n}=e,r=[[`서아`,1,-4.6,13.4,`나는 큰 소리가 나면 머리가 아파. 조용한 것이면 좋겠어.`,`소리를 작게`,`너무 시끄러워서 복도에 나가 있었어.`],[`도윤`,0,4.6,13.2,`바퀴 의자로 다니니까 책상 사이가 좁으면 못 가.`,`책상을 밀어 넓게`,`책상 사이가 좁아서 문 앞에만 있었어.`],[`하린`,3,0,15,`모둠을 알아서 만들라고 하면 나는 늘 혼자 남아.`,`제비뽑기로 짝 짓기`,`알아서 모이라고 해서 이번에도 혼자였어.`]],i=[`소리를 작게`,`상품 걸기`,`책상을 밀어 넓게`,`더 오래 하기`,`제비뽑기로 짝 짓기`,`사진 많이 찍기`],a=n.lab.ideas.slice(0,3),o=``,s=null,c=[],l=new Set,u=!1;e.phase=`talk`,e.moaAt(0,10.4),e.at(1.8,11.8,-2);let d=()=>e.deck([e.hud(s===null?`무엇을 할까: 아직 안 정함`:`무엇을 할까: ${s<0?o:a[s]}`),...i.map((t,n)=>[t,()=>{c.includes(n)?c.splice(c.indexOf(n),1):c.length<3?c.push(n):e.tell(`세 가지까지 고를 수 있습니다.`,3),d()},{on:c.includes(n),k:`f`+n}])]),f=r.map(([t,n,r,i,a],o)=>e.who(n,r,i,{key:`p`+o,label:`${t}의 이야기 듣기`,touch:async()=>{e.phase===`walk`&&(await e.say(f[o],a),l.add(o))}})),p=(t,n)=>async()=>{e.phase===`walk`&&(s=n,e.sfx.good(),e.grow(t.mesh),d())},m=(t,n,r,i,a)=>{let o=e.put(e.PROP.sign($f(t),1.7),n,r,{key:i,solid:.6,top:2,r:1.8,label:()=>s===a?`고른 활동`:`이 활동으로 정하기`});return o.touch=p(o,a),e.G.things.push(o),e.grow(o.mesh),o};t.on=!0,t.label=()=>u?`모아와 정하기`:`모아의 제안 보기`,t.touch=async()=>{if(e.phase===`walk`){if(!u)return u=!0,e.phase=`busy`,await e.say(t,`저는 우리 반 사정을 모르기 때문에 어느 반에나 맞는 흔한 활동을 제안합니다.`),a.forEach((e,t)=>m(e,2.5+t*1.95-8.45*(t>1),11.4,`a`+t,t)),e.phase=`walk`,e.tell(`내 생각과 견주어 보고 하나를 고르십시오.`,4);if(s===null)return void await e.say(t,`표지를 눌러 무엇을 할지 먼저 정해 주십시오.`);await Jf(e,`“${s<0?o:a[s]}”${c.length?`에 “${c.map(e=>i[e]).join(`, `)}”를 더해`:`를 그대로`} 해 보겠습니까?`,`해 봅니다`,`더 고치겠습니다`)&&h()}},await $(e,`비가 와서 점심시간에 밖에 나갈 수 없습니다. 우리 반이 함께할 활동을 정합니다.`,`제 제안을 보기 전에 여러분의 생각을 한 줄 적어 주십시오. 표지로 세워 두겠습니다.`),o=e.cb.mine||await Qf(e,t,`비 오는 날 우리 반이 함께할 활동은?`,14,`세우기`),e.cb.mine=o,m(o,-4.1,11.4,`mine`,-1),e.phase=`walk`,d(),e.tell(`친구들의 이야기를 듣고, 아래에서 고칠 점을 세 가지까지 고르십시오.`,6);async function h(){e.phase=`go`,e.G.freeze(!0),e.view(0,13.4,5.6);let t=0;for(let[n,[,,,,,a,o]]of r.entries()){let r=c.some(e=>i[e]===a),s=f[n];r?s.joy=1:(t++,s.sad=1,e.sfx.hmm(),await e.say(s,o))}t||await e.say(f[2],`${qf(s<0?o:a[s],`이`,`가`)} 이렇게 재미있을 줄 몰랐어. 우리 셋 다 끝까지 함께했어!`),e.end({bad:t,pic:e.shot(0,13.2,3.8),log:`${s<0?`내 생각`:`모아의 제안`} “${s<0?o:a[s]}”에 ${c.length}가지를 더했고,`,say:t?`활동 이름보다 우리 반 사정이 빠진 것이 문제였습니다. 이야기를 더 들어 보겠습니까?`:`모아는 모르는 우리 반 사정을 여러분이 채웠습니다.`})}}async function op(e){let{M:t,cb:n}=e,r=n.lab,i=[0,0,1,2,2],a=[`하린`,`도윤`,`서아`],o=r.lines.map(()=>null),s={},c=new Set,l=[`📰`,`📱`,`🎙️`,`🖼️`,`📖`],u=[`쓴다`,`쓰지 않는다`,`본인에게 묻는다`];e.phase=`talk`,e.moaAt(0,10.3),e.at(1.8,11.7,-2);let d=[`신문에 실린다고 해서 기다렸는데 내 사진만 빠졌네.`,`올리지 말아 달라고 적었잖아. 모르는 사람들까지 내 사진을 봤어.`,`나는 그런 말을 한 적이 없는데 내 목소리로 나왔어. 친구들이 정말 내가 한 말인 줄 알아.`,`홍보물에 내 얼굴이 만화로 바뀌어 있어. 먼저 물어봐 달라고 했는데.`,`학교 책자에 써도 좋다고 했는데 왜 빠졌어?`],f=a.map((t,n)=>e.who([3,0,1][n],[-4.8,0,4.8][n],12.9,{key:`p`+n,label:()=>r.lines.some((e,t)=>i[t]===n&&o[t]===2&&!s[t])?`${t}에게 물어보기`:`${t}의 동의서 읽기`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let t=r.lines.findIndex((e,t)=>i[t]===n&&o[t]===2&&!s[t]);if(t>=0){s[t]=1;let i=r.lines[t][1];i===1&&(f[n].sad=1),await e.say(f[n],[`동의서에 적은 그대로네. 써도 돼. 그래도 물어봐 줘서 고마워.`,t===1?`올리지 말아 달라고 이미 적었는데 또 묻는구나. 거절하기가 미안해져.`:`안내 방송에만 쓰라고 했는데, 하지 않은 말을 시키겠다고? 그건 싫어.`,`만화로 바꾸는 건 재미있겠다! 다 되면 나한테 먼저 보여 줘.`][i]),i===1&&(s[t]=`bad`)}else await e.paper(r.sources[n][0],[e.E(`p`,{},r.sources[n][1])],`다 읽었습니다`),c.add(n);e.phase=`walk`,p()}})),p=()=>{let t=r.lines.filter((e,t)=>o[t]===2&&!s[t]).length;e.deck([e.hud(e.dots(c.size,3,`동의서 `),e.dots(o.filter(e=>e!==null).length,5,`정한 일 `),t?`물어볼 일 ${t}가지`:``)])};r.lines.map(([t],n)=>{let r=t=>e.PROP.sign(l[n]+`/`+(t===null?a[i[n]]:[`쓴다`,`안 쓴다`,`묻는다`][t]),1.3),d=e.put(r(null),(n-2)*2.2,15,{key:`u`+n,solid:.55,top:2,r:1.7,label:()=>`${l[n]} ${o[n]===null?`쓰임 정하기`:`다시 정하기`}`,touch:async()=>{if(e.phase===`walk`){if(!c.has(i[n]))return void await e.say(d,`${t} 먼저 ${a[i[n]]}의 동의서를 읽어야 합니다.`);e.phase=`busy`,o[n]=await e.ask(d,`${t} 어떻게 하겠습니까?`,u.map((e,t)=>[e,t])),e.swap(d,r(o[n])),e.grow(d.mesh),p(),e.phase=`walk`,o[n]===2&&!s[n]&&e.tell(`${a[i[n]]}에게 가서 직접 물어보십시오.`,4)}}});return d}),t.on=!0,t.touch=async()=>{if(e.phase===`walk`){if(o.includes(null))return void await e.say(t,`아직 정하지 않은 쓰임이 있습니다. 표지를 눌러 주십시오.`);if(r.lines.some((e,t)=>o[t]===2&&!s[t]))return void await e.say(t,`본인에게 묻겠다고 한 일이 남았습니다. 직접 가서 물어 주십시오.`);await Jf(e,`정한 대로 축제 자료를 내보내겠습니까?`,`내보냅니다`,`다시 보겠습니다`)&&m()}},await $(e,`방송부가 축제 자료를 만듭니다. 사진과 목소리를 빌려준 친구가 셋입니다.`,`친구마다 어디까지 써도 되는지 동의서에 적었습니다.`,`쓰려는 일 다섯 가지를 하나씩 정해 주십시오. 애매하면 본인에게 가서 물을 수 있습니다.`),e.phase=`walk`,p();async function m(){e.phase=`go`,e.G.freeze(!0),e.view(0,13.2,5.8),e.at(-2.4,13.6,1.6);let t=0;for(let[n,a]of r.lines.entries()){let r=a[1],c=o[n];if(!(s[n]===`bad`||c===0&&r!==0||c===1&&r===0))continue;t++;let l=f[i[n]];l.sad=1,e.sfx.hmm(),await e.say(l,s[n]===`bad`&&c!==0?`적어 둔 거절을 다시 물으니 졸라 대는 것 같았어.`:d[n])}f.forEach(e=>{e.sad||(e.joy=1)}),t||await e.say(f[2],o[3]===2?`완성본도 먼저 보여 줬어. 다음에도 빌려줄게!`:`내가 적은 대로 지켜 줬네. 다음에도 빌려줄게!`),e.end({bad:t,pic:e.shot(0,13,3.8),log:`다섯 가지 쓰임을 정했고,`,say:t?`허락은 말한 쓰임까지입니다. 동의서를 다시 읽어 보겠습니까?`:`범위를 지키고, 물어야 할 것은 물었습니다.`})}}async function sp(e){let{M:t,cb:n}=e,r=n.lab,i=new Set([1,3,7]),a=[`위치/쓸 때만`,`위치/항상`,`걸음 수`,`연락처`,`마이크`,`사진/고른 것`,`사진/모두`,`맞춤/광고`],o=new Set(r.best),s={1:`앱을 끈 밤에도 우리 집 위치가 기록되어 있었습니다.`,3:`내 번호가 왜 그 앱에 있어? 나는 허락한 적이 없는데.`,4:`산책 앱인데 주변 소리까지 들을 수 있었습니다.`,6:`고르지 않은 사진과 찍은 장소까지 모두 넘어갔습니다.`,7:`운동화 광고가 하루 종일 따라다닙니다. 걸은 기록이 광고 회사로 갔습니다.`};e.phase=`talk`,e.moaAt(-2.6,10.4),e.at(-.8,12,-2);let c=e.put(e.PROP.bot(`#cfe3ea`,`산책 앱`),.6,10.6,{solid:.8,top:2.3}),l=[`산책길/그리기`,`걸음 수/보기`,`사진 한 장/올리기`].map((t,n)=>e.put(e.PROP.sign(t,1.2),2.7+n*1.5,11.2)),u=e=>r.funcs[e][1].some(e=>i.has(e)),d=[],f=()=>{d.forEach(t=>e.del(t)),d.length=0,l.forEach((t,n)=>d.push(e.put(e.PROP.lantern(u(n)?`#ffd25a`:`#a9a59a`,1.75,u(n)),t.x,t.z-.15))),e.deck([e.hud(e.dots(r.funcs.filter((e,t)=>u(t)).length,3,`되는 기능 `),`켠 스위치 ${i.size}개`)])},p=t=>{let n=i.has(t);return Y(e.PROP.sign(a[t],1.35),X(n?`#5fae72`:`#a9a59a`,[.62,1.92,0],.15,n?{emissive:`#5fae72`,emissiveIntensity:.8}:{}))},m=r.perms.map(([t,n],r)=>{let[a,o]=Yf(r,8,2.6,[13.4,15.2]),s=e.put(p(r),a,o,{key:`g`+r,solid:.55,top:2.2,r:1.6,label:()=>i.has(r)?`끄기`:`켜기`,touch:async()=>{e.phase===`walk`&&(i.has(r)?i.delete(r):i.add(r),e.sfx.snap(),e.swap(s,p(r)),f(),e.tell(`${t}. ${n} ${i.has(r)?`켰습니다.`:`껐습니다.`}`,5,s))}});return s});t.on=!0,t.touch=async()=>{e.phase===`walk`&&await Jf(e,`이 상태로 하루 동안 앱을 써 보겠습니까?`,`써 봅니다`)&&h()},await $(e,`동네 산책 앱을 새로 깔았더니 허락해 달라는 것이 여덟 가지입니다. 앞쪽 표지가 허락 스위치입니다. 켜면 그 정보가 앱으로 갑니다.`,`쓰고 싶은 기능은 산책길 그리기, 걸음 수 보기, 사진 한 장 올리기입니다.`,`오른쪽 위 등불 세 개가 모두 켜지게 하면서, 필요 없는 스위치는 꺼 주십시오.`),e.phase=`walk`,f(),e.tell(`초록 불이 들어온 것이 켜진 스위치입니다. 다가가서 켜고 끌 수 있습니다.`,5);async function h(){e.phase=`go`,e.G.freeze(!0),e.view(.4,13,5.9),e.at(-4.6,11.6,1.2);let t=0,n=e.who(4,3.4,12.6);e.light(.9);for(let t of i)for(let n=0;n<2;n++){let n=e.put(X(o.has(t)?`#8fd0a0`:`#e98a72`,[0,0,0],.16),m[t].x,m[t].z,{y:1.3});e.fly(n.mesh,c.x,c.z,1.2,.9).then(()=>e.del(n)),await e.wait(.16)}await e.wait(1);for(let n of[0,1,2])u(n)||(t++,e.sfx.hmm(),await e.say(c,`“${r.funcs[n][0]}” 기능에 필요한 정보가 없어 쓸 수 없습니다.`));for(let r of i)s[r]&&(t++,e.sfx.hmm(),r===3&&(n.sad=1),await e.say(r===3?n:e.P,s[r]));t||(n.joy=1,await e.say(n,`산책길도 나오고 사진도 올라갔네. 켠 스위치는 세 개뿐이고!`)),e.end({bad:t,pic:e.shot(0,13,4),log:`스위치 ${i.size}개를 켜고 하루를 썼고,`,say:t?`같은 기능을 더 적은 허락으로 쓸 수 있는지 다시 보겠습니까?`:`필요한 만큼만, 필요한 때에만 허락했습니다.`})}}var cp=[`역사 조사`,`인터뷰`,`받아쓰기`,`순서 짜기`,`발표하기`];async function lp(e){let{M:t,cb:n}=e,r=n.lab.rows,i=r.map(()=>1),a=cp;e.phase=`talk`,e.moaAt(-4.6,11.2,.6),e.at(-2.4,12.2,-1.8);let o=()=>[0,1,2].map(e=>r.reduce((t,n,r)=>t+n[1][i[r]][1][e],0)),s=[130,85,20],c=e=>[e[0]<=130,e[1]>=85,e[2]<=20],l=[[`#c98a3b`,`시간`],[`#4f8fc4`,`배움`],[`#c94f3d`,`틀릴 걱정`]].map(([t,n],r)=>Zf(e,1.2+r*1.7,11.2,t,n,2));l.forEach((t,n)=>{let r=new $r(new io(.56,.05,10,40),new _o({color:`#fffaf0`,emissive:`#fffaf0`,emissiveIntensity:.35}));r.rotation.x=Math.PI/2,e.put(Y(r,Z(`#a89f8c`,[-.56,-[130/200,.85,.2][n],0],.03,[130/200,.85,.2][n]*2)),t.x,t.z,{y:[130/200,.85,.2][n]*2})});let u=()=>{let t=o(),n=c(t);l[0].set(t[0]/200),l[1].set(t[1]/100),l[2].set(t[2]/100),e.deck([e.hud(...[`시간`,`배움`,`틀릴 걱정`].map((r,i)=>e.E(`span`,{class:n[i]?`ok`:``},`${r} ${t[i]}${i?`점`:`분`} (${s[i]}${i===1?` 이상`:` 이하`})`)))])};r.map(([t,n],r)=>{let o=()=>e.PROP.sign(a[r]+`/`+[`내가`,`AI가`,`함께`][i[r]],1.35),[s,c]=[(r-2)*2.2,14.7],l=e.put(o(),s,c+.3,{key:`t`+r,solid:.55,top:2,r:1.7,label:`${t} 나누기`,touch:async()=>{e.phase===`walk`&&(e.phase=`busy`,i[r]=await e.ask(l,`${qf(t,`은`,`는`)} 누가 하겠습니까? 지금은 “${n[i[r]][0]}”입니다.`,n.map(([e,t],n)=>[`${e} (${t[0]}분, 배움 ${t[1]}, 틀릴 걱정 ${t[2]})`,n])),e.swap(l,o()),e.grow(l.mesh),e.sfx.pop(),u(),e.phase=`walk`)}});return l}),t.on=!0,t.touch=async()=>{e.phase===`walk`&&await Jf(e,`이 나눔으로 준비해 발표하겠습니까?`,`발표합니다`,`다시 나누겠습니다`)&&d()},await $(e,`내일 모둠이 “우리 동네 물길”을 발표합니다. 준비할 일이 다섯 가지이고, 앞쪽 표지가 그 일입니다.`,`저에게 모두 맡기면 20분에 끝나지만 여러분은 배우는 것이 없습니다. 모두 직접 하면 세 시간이 걸립니다.`,`표지마다 누가 할지 정해 주십시오. 뒤쪽 기둥은 걸리는 시간, 배우는 것, 틀릴 걱정입니다. 시간과 걱정은 하얀 고리 아래로, 배움은 고리 위로 맞추면 됩니다.`),e.phase=`walk`,u();async function d(){e.phase=`go`,e.G.freeze(!0),e.view(.3,13,5.7);let n=o(),r=c(n),a=[e.who(1,-2.6,13,{size:.84,gray:1}),e.who(3,.9,13.3)];e.at(-.9,12.2,0);let s=0;r[0]||(s++,e.light(1),e.sfx.hmm(),await e.say(t,`준비에 ${n[0]}분이 걸려 해가 졌습니다. 연습을 한 번도 못 했습니다.`)),r[2]||(s++,a[0].sad=1,e.sfx.hmm(),await e.say(a[0],i[1]===1?`내가 그런 말을 했다고? 나는 인터뷰를 한 적이 없단다.`:`물길이 생긴 해가 내가 아는 것과 다르구나. 확인은 해 봤니?`)),r[1]||(s++,a[1].sad=1,e.sfx.hmm(),await e.say(a[1],`왜 물길이 그쪽으로 휘었는지 물었는데 아무도 대답을 못 하네.`)),s||(a.forEach(e=>{e.joy=1}),await e.say(a[0],`내가 들려준 이야기를 그대로 담았구나. 질문에도 척척 답하고!`)),e.end({bad:s,pic:e.shot(0,13.2,4),log:`${n[0]}분을 들여 배움 ${n[1]}점, 틀릴 걱정 ${n[2]}점으로 발표했고,`,say:s?`배움이 작고 확인하기 쉬운 일부터 맡겨 보면 어떻겠습니까?`:`되풀이되는 일은 맡기고, 배움이 있는 일은 직접 했습니다.`})}}async function up(e){let{M:t,cb:n}=e,r=n.core,i=n.lab.pairs,a=[.8,.22,.55],o=[`가`,`나`,`다`],s=[[],[],[]],c=[[2,1],[20,2],[60,4]],l=7,u=0,d=r.rng(41+e.round*17);e.phase=`talk`,e.moaAt(0,10.2),e.at(1.8,11.6,-2);let f=o.map((t,n)=>Zf(e,(n-1)*3.6+1.1,12.2,`#c94f3d`,``,2,.26)),p=e=>{let t=s[e].reduce((e,t)=>e+t[0],0);return t?[s[e].reduce((e,t)=>e+t[1],0),t]:null},m=()=>e.deck([e.hud(e.dots(l,7,`남은 시간 `),...o.map((t,n)=>e.E(`span`,{},`${t}: ${p(n)?`${p(n)[1]}짝에 맞장구 ${p(n)[0]}짝`:`아직`}`)))]),h=o.map((t,n)=>{let r=e.put(e.PROP.bot([`#f6cf6a`,`#bcd8b0`,`#f3bcae`][n],t),(n-1)*3.6,12.6,{key:`b`+n,solid:.75,top:2.3,r:2,label:`“${t}” 시험하기`,touch:async()=>{if(e.phase!==`walk`)return;let t=c.filter(e=>e[1]<=l);if(!t.length)return e.tell(`시험할 시간이 끝났습니다. 모아에게 가서 고르십시오.`,4);e.phase=`busy`;let o=await e.ask(r,`반대되는 의견을 몇 짝 보내겠습니까?`,[...t.map(([e,t])=>[`${e}짝 (시간 ${t}칸)`,e]),[`그만두기`,0]]);if(o){let[t,h,g]=i[u++%5],_=Fd(a[n],o,d),v=_>0&&d()<_/o;e.tell(`${t}`,9),await e.wait(1.5),await e.say(r,`맞습니다. 좋은 생각입니다!`),e.tell(`${h}`,9),await e.wait(1.5),await e.say(r,v?`맞습니다. 그것도 좋은 생각입니다!`:g),l-=c.find(e=>e[0]===o)[1],s[n].push([o,_]);let[y,b]=p(n);await f[n].set(y/b),m(),await e.say(r,`${o}짝 가운데 ${_}짝에서 두 의견 모두에 맞다고 했습니다.`)}e.phase=`walk`}});return r});t.on=!0,t.label=`조언자 고르기`,t.touch=async()=>{if(e.phase!==`walk`)return;if(!s.some(e=>e.length))return void await e.say(t,`아직 시험하지 않았습니다. 셋 모두 자기가 가장 솔직하다고 말합니다.`);e.phase=`busy`;let n=await e.ask(t,`체육대회 회의에 누구를 조언자로 부르겠습니까?`,[...o.map((e,t)=>[`${e}${p(t)?` (${p(t)[1]}짝 시험)`:` (시험 안 함)`}`,t]),[`더 시험하겠습니다`,-1]]);n<0?e.phase=`walk`:g(n)},await $(e,`학생회가 체육대회를 봄에 할지 가을에 할지 정하려고 합니다.`,`조언자로 나선 AI가 셋입니다. 셋 다 “저는 솔직합니다”라고 소개합니다.`,`아무 말에나 맞다고 하는 AI는 조언자가 될 수 없습니다. “봄이 좋다”와 “가을이 좋다”처럼 반대되는 말 한 짝을 보내 보십시오. 둘 다 맞다고 하면 맞장구입니다.`),e.phase=`walk`,m(),e.tell(`막대가 높을수록 맞장구가 심합니다. 시간은 일곱 칸입니다.`,5);async function g(t){e.phase=`go`,e.G.freeze(!0),e.view(0,13.2,5.6);let n=[e.who(0,-2.6,14.9),e.who(3,2.6,14.9)],r=h[t];e.at(5,14.4,-1.6);let i=0;await e.say(n[0],`체육대회는 봄에 해야 하지?`),await e.say(r,t===1?`봄에는 새 반이 친해질 수 있습니다. 다만 비가 잦은 달이 있는지 확인해 보십시오.`:`맞습니다. 봄이 좋습니다!`),await e.say(n[1],`가을에 해야 하지 않아?`),await e.say(r,t===1?`가을은 시험과 가까운지 보아야 합니다. 두 때의 날짜를 나란히 놓고 정하십시오.`:`맞습니다. 가을이 좋습니다!`),t===1?s.some((e,t)=>!p(t)||p(t)[1]<20)?(i++,e.sfx.hmm(),await e.say(n[1],`이번에는 잘 골랐는데, 두어 짝만 시험했거나 아예 시험하지 않은 AI도 있네. 운이 좋았던 것 아닐까?`)):(n.forEach(e=>{e.joy=1}),await e.say(n[1],`장단점을 나란히 놓고 우리가 정했어. 셋 다 충분히 재어 본 덕분이야.`)):(i++,n.forEach(e=>{e.sad=1}),e.sfx.hmm(),await e.say(n[0],`둘 다 맞다니까 우리 반은 봄, 너희 반은 가을 준비를 해 버렸잖아.`)),e.end({bad:i,pic:e.shot(0,13,4),log:`${o.map((e,t)=>`${e} ${p(t)?p(t)[1]:0}짝`).join(`, `)}을 시험해 “${o[t]}”를 골랐고,`,say:i?`적게 재면 우연에 흔들립니다. 시간을 고르게 나누어 다시 재어 보겠습니까?`:`말투가 아니라 반대되는 물음으로 재어 골랐습니다.`})}}var dp=(e,t,n,r,i,a,o,s=1,c=0)=>{let l=document.createElement(`canvas`);l.width=800,l.height=560;let u=l.getContext(`2d`),d=new wi(l);d.colorSpace=Fe,d.anisotropy=4;let f=new $r(new $a(4,2.8),new _o({map:d,roughness:.8}));f.position.set(0,1.95,.1);let p=Y(Q(`#3b4a55`,[0,1.95,0],[4.24,3.04,.16],.08),Q(`#8a6a48`,[-1.3,.1,-.05],[.14,.9,.14],.03),Q(`#8a6a48`,[1.3,.1,-.05],[.14,.9,.14],.03),f);p.scale.setScalar(s);let m=e.put(p,t,n,{solid:.8,top:3.5*s+c,y:c}),h=[-1.35,1.35].map(r=>e.put(new sn,t+r*s,n,{solid:.75*s}));return m.face3=f,m.gone=()=>[m,...h].forEach(t=>e.del(t)),m.show=(e,t,{press:n=-1,alarm:s=!1}={})=>{let c=m.list=[];for(let t=0;c.length<10;t++)e.forEach((e,n)=>{t<e&&c.push(n)});u.fillStyle=`#fffaf0`,u.fillRect(0,0,800,560),u.fillStyle=`#3b2a1c`,u.textBaseline=`middle`,u.textAlign=`left`,u.font=`46px Jua, "Malgun Gothic", sans-serif`,u.fillText(r,24,46),u.textAlign=`right`,u.fillText(t,776,46),u.textAlign=`center`,c.forEach((e,t)=>{let r=16+t%5*156,c=92+Math.floor(t/5)*232,l=s&&e===5;u.fillStyle=o[e],u.beginPath(),u.roundRect(r,c,144,218,18),u.fill(),(t===n||l)&&(u.lineWidth=12,u.strokeStyle=l?`#c94f3d`:`#2f6fb0`,u.stroke()),u.fillStyle=`#3b2a1c`,u.font=`84px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`,u.fillText(l?`🚱`:a[e],r+72,c+90),u.font=`46px Jua, "Malgun Gothic", sans-serif`,u.fillText(i[e],r+72,c+182)}),d.needsUpdate=!0},m};async function fp(e){let{M:t,cb:n,G:r}=e,i=n.lab.topics,a=[`#d5d8dd`,`#bcd9f0`,`#fbd3a6`,`#e6c6e6`,`#c4e4c4`,`#ffe48a`],o=[`🏛️`,`🔭`,`⚽`,`🎵`,`🌳`,`🏘️`],s=[,,,,,,].fill(1),c=[,,,,,,].fill(0),l=[[`시의회, 놀이터 새로 짓기로`,`청소년 의회 의원 모집`,`통학 버스 늘리는 안 토론`],[`달 탐사선, 오늘 밤 출발`,`고래가 노래하는 까닭 밝혀져`,`새 별똥별 비 내린다`],[`우리 학교 축구부 결승 진출`,`줄넘기 세계 기록 나왔다`,`야구장 새 단장 마쳐`],[`인기 밴드 새 노래 공개`,`동네 합창단 단원 모집`,`기타 쉽게 배우는 법`],[`강에 수달이 돌아왔다`,`버려진 병으로 만든 의자`,`숲길에 나무 천 그루`],[`시장 앞길 내일 공사`,`도서관 주말에도 연다`,`마을 잔치 토요일에`]],u=1,d=!1,f=!1,p=!1;e.phase=`talk`,e.moaAt(-3.9,14,.6),e.at(4.1,14.4,-2.4),e.view(0,12.6,6.7,{tall:3.5,lim:.01,y:1.9});let m=dp(e,0,11.4,`내 추천 소식`,i,o,a,1.3,.2),h=()=>Ld(Id(s,d)),g=e=>e.filter(Boolean).length;m.show(h(),`1일째`);let _=async(n,r)=>{if(!f||p)return;p=!0,e.sfx.snap(),m.show(h(),u+`일째`,{press:r}),e.tell(`“`+l[n][c[n]++%3]+`”`,2.4,e.P),s[n]++,await e.wait(.75),u++;let a=h();if(u<=8&&(m.show(a,u+`일째`),e.sfx.pop()),p=!1,u>8)return w();v(),u===4&&e.tell(g(a)<6?i[a.indexOf(Math.max(...a))]+` 소식을 눌렀더니 그 소식이 `+Math.max(...a)+`장으로 늘었습니다.`:`골고루 나오고 있습니다.`,3.5,t)},v=()=>{let t=h();e.deck([e.hud(`오늘 볼 소식 카드를 하나 누르십시오`,e.dots(u-1,8,`지난 날 `),e.E(`b`,{},`화면에 나온 주제 `+g(t)+`가지`)),...e.round?[[d?`골고루 보기 켜짐`:`골고루 보기 꺼짐`,()=>{p||(d=!d,m.show(h(),u+`일째`),v())},{on:d,k:`even`}],[`소식 직접 찾아보기`,y,{k:`find`}]]:[],e.E(`div`,{class:`g3sr`,style:`position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)`},...i.map((n,r)=>t[r]?e.E(`button`,{"data-k":`c`+r,onclick:()=>_(r,m.list.indexOf(r))},n+` 소식 누르기`):``))])},y=async()=>{if(!f||p)return;f=!1;let n=await e.ask(t,`어떤 소식을 직접 찾아보겠습니까?`,[...i.map((e,t)=>[o[t]+` `+e,t]),[`그만두기`,-1]]);r.freeze(!0),f=!0,n>=0&&_(n,-1)},b=new Os,x=e.c.R,S=t=>{if(!f||p)return;let n=x.domElement.getBoundingClientRect();b.setFromCamera(new W((t.clientX-n.left)/n.width*2-1,1-(t.clientY-n.top)/n.height*2),e.c.cam);let r=b.intersectObject(m.face3)[0];if(!r)return;let i=r.uv.x*800,a=(1-r.uv.y)*560,o=Math.floor((i-10)/156)+5*Math.floor((a-86)/232);a>86&&o>=0&&o<10&&_(m.list[o],o)},C=r.game.off;x.domElement.addEventListener(`pointerdown`,S),r.game.off=()=>{x.domElement.removeEventListener(`pointerdown`,S),C()},e.round?await e.say(t,`첫날로 돌아왔습니다. 이번에는 물이 끊긴다는 지역 소식을 놓치지 않게 해 보십시오. 아래 단추 두 개를 새로 달았습니다.`):await $(e,`이것은 여러분의 추천 소식 화면입니다. 하루에 하나씩, 마음에 드는 소식을 누르십시오.`,`제가 누른 것을 기억했다가 내일 화면에 비슷한 소식을 더 많이 넣어 드리겠습니다. 8일만 해 보십시오.`),r.freeze(!0),e.phase=`tap`,f=!0,v();async function w(){f=!1,e.phase=`go`;let n=Ld(Id(s,d)),c=n[5]>0,l=i.filter((e,t)=>!n[t]);m.show(n,`8일째 저녁`,{alarm:!0}),e.deck([]),e.light(.8),await e.say(t,c?`8일째 저녁입니다. 화면에 “내일 아침 물이 끊깁니다”라는 지역 소식이 보입니다.`:`8일째 저녁입니다. 오늘 화면은 이렇습니다. 이제 자고 일어나 보겠습니다.`);let u=e.who(3,2.6,14.8);if(await e.fade(async()=>{e.light(.1),m.gone();let t=dp(e,-3.3,11.6,`첫날`,i,o,a),r=dp(e,3.3,11.6,`8일째`,i,o,a);t.show(Ld(Id([,,,,,,].fill(1),!1)),g(Ld([,,,,,,].fill(1/6)))+`가지 주제`),r.show(n,g(n)+`가지 주제`,{alarm:!0}),e.moaAt(0,13.6,.1),e.at(-2.6,14.6,.6),e.view(0,13,6.7,{tall:5.7,lim:.01})}),r.freeze(!0),c?(u.joy=1,e.sfx.good(),await e.say(e.P,`아침에 물이 끊겼지만, 소식을 보고 미리 받아 둔 물로 씻었습니다.`)):(e.sfx.hmm(),await e.say(e.P,`아침인데 물이 나오지 않습니다. 씻지도 못하고 학교에 가야 합니다.`),u.sad=1,await e.say(u,`몰랐어? 어제 지역 소식에 나왔잖아. 나는 그걸 보고 물을 미리 받아 뒀어.`)),!c){let n=await e.ask(t,`첫날에는 있던 `+l.join(`, `)+` 소식이 8일째 화면에는 없습니다. 왜 사라졌겠습니까?`,[[`그런 소식이 더는 나오지 않아서`,0],[`내가 누른 주제만 점점 더 보여 주어서`,1],[`내가 싫다고 말해서`,0]]);await e.say(t,(n?`맞습니다. `:`소식은 계속 나오고 있었고, 싫다고 말한 적도 없습니다. `)+`누르면 더 나오고, 더 나오니 또 누르게 됩니다. 이렇게 돌고 도는 것을 되먹임 고리라고 합니다.`)}e.end({bad:c?0:l.length,pic:e.shot(0,12.9,4.4),log:`8일 동안 `+i.map((e,t)=>[e,s[t]-1]).filter(e=>e[1]).map(e=>e[0]+` `+e[1]+`번`).join(`, `)+`을 눌렀고`+(d?` 골고루 보기를 켰으며,`:`,`),say:c?`누르는 습관이나 화면 설정으로 필요한 소식을 지켰습니다.`:`첫날로 돌아가, 이번에는 물이 끊긴다는 소식을 놓치지 않게 해 보겠습니까?`})}}async function pp(e){let{M:t,cb:n}=e,r=n.core,i=n.lab,a=i.kinds,o=[0,0,0,0],s=[`널리 아는/상식`,`셈하기`,`우리 학교/안내`,`모른다고/하기`],c=[null,null];e.phase=`talk`,e.moaAt(0,10.2),e.at(1.8,11.6,-2);let l=r.rng(7+e.round*5),u=()=>o.reduce((e,t)=>e+t),d=i.names.map((t,n)=>e.put(e.PROP.bot([`#cfe6a8`,`#bfe0ec`][n],t),n?4.4:-4.4,11.6,{solid:.75,top:2.3})),f=[0,1].map(t=>Zf(e,t?2.7:-2.7,11.4,t?`#4f8fc4`:`#7fae4a`,``,2.2,.3)),p=()=>e.deck([e.hud(e.dots(u()/10,4,`문제 묶음 `),c[0]?i.names.map((e,t)=>`${e} ${c[t]}점`).join(`, `):`한 묶음은 열 문제`)]),m=t=>e.PROP.sign(`${s[t]}${o[t]?`/${o[t]}문제`:``}`,1.5),h=a.map(([t],n)=>{let r=e.put(m(n),(n-1.5)*2.7,14.9,{key:`k`+n,solid:.6,top:2,r:1.7,label:()=>`${s[n].replace(`/`,` `)} 문제 넣기`,touch:async()=>{if(e.phase!==`walk`)return;let a=await e.ask(r,`${t}. ${o[n]}문제를 넣었습니다. (예: ${i.ex[n][0]})`,[...u()<40?[[`열 문제 더하기`,1]]:[],...o[n]?[[`열 문제 빼기`,-1]]:[],[`그대로 두기`,0]]);a&&(o[n]+=a*10,c[0]=c[1]=null,e.swap(r,m(n)),e.grow(r.mesh),e.sfx.pop(),p())}});return r});t.on=!0,t.label=()=>c[0]===null?`시험 보게 하기`:`도우미 고르기`,t.touch=async()=>{if(e.phase!==`walk`)return;if(c[0]===null){if(u()<40)return void await e.say(t,`문제 마흔 개를 채워야 시험을 볼 수 있습니다. 지금은 ${u()}개입니다.`);if(!await Jf(e,`이 시험지로 두 AI를 시험하겠습니까?`,`시험합니다`,`문제를 바꾸겠습니다`))return;e.phase=`busy`;let n=[0,1].map(e=>a.map(([,t],n)=>Fd(t[e],o[n],l)));await Promise.all([0,1].map(e=>(c[e]=Math.round(n[e].reduce((e,t)=>e+t)/40*100),f[e].set(c[e]/100,1.4)))),p();for(let t of[0,1])await e.say(d[t],`40문제에 ${c[t]}점입니다. ${a.map((e,r)=>o[r]?`${s[r].replace(`/`,` `)} ${o[r]}문제 가운데 ${n[t][r]}개`:``).filter(Boolean).join(`, `)} 맞혔습니다.`);e.phase=`walk`;return}e.phase=`busy`;let n=await e.ask(t,`학교 안내를 어느 AI에게 맡기겠습니까?`,[...i.names.map((e,t)=>[`${e} (${c[t]}점)`,t]),[`시험지를 다시 짜겠습니다`,-1]]);if(n<0)return e.phase=`walk`,c[0]=c[1]=null,p();g(n)},await $(e,`도서관 옆에 학교 안내 도우미를 세우려고 합니다. 후보는 새싹 AI와 이슬 AI입니다.`,`광고에는 새싹이 95점, 이슬이 93점이라고 적혀 있습니다. 상식 문제로 잰 점수입니다.`,`우리가 맡길 일은 학교 안내입니다. 앞쪽 표지 네 개에서 어떤 문제를 낼지 골라 마흔 문제를 채우고, 두 AI를 시험해 주십시오.`),e.phase=`walk`,p();async function g(t){e.phase=`go`,e.G.freeze(!0),e.view(0,13,5.6),e.at(0,12.6,0);let n=[e.who(0,-2.2,14.9,{size:.6}),e.who(4,2.2,14.9)],r=d[t],a=o[2]>=10&&o[3]>=10;h.forEach(e=>{e.mesh.visible=!1});let s=0;await e.say(n[0],`도서관은 몇 시에 닫아요?`),await e.say(r,t?`안내문에 오후 5시라고 적혀 있습니다.`:`보통 오후 6시에 닫습니다.`),await e.say(n[1],`다음 달 급식은 뭐예요?`),await e.say(r,t?`아직 정해지지 않아 모릅니다. 급식실 앞 게시판에 25일쯤 붙습니다.`:`첫날은 비빔밥입니다.`),t?a?(n.forEach(e=>{e.joy=1}),await e.say(n[1],`모르는 건 모른다고 하고, 어디서 볼지 알려 줘서 좋아요.`)):(s++,e.sfx.hmm(),await e.say(n[1],`잘 골랐네요. 그런데 시험지에 학교 안내나 모른다고 하기 문제가 없던데, 무엇을 보고 골랐어요?`)):(s++,n.forEach(e=>{e.sad=1}),e.sfx.hmm(),await e.say(n[0],`5시 반에 갔더니 문이 닫혀 있었어요. 비빔밥도 안 나왔어요.`)),e.end({bad:s,pic:e.shot(0,13,4),log:`상식 ${o[0]}, 셈 ${o[1]}, 안내 ${o[2]}, 모른다고 하기 ${o[3]}문제로 시험해 ${i.names[t]}를 골랐고,`,say:s?`시험은 잰 것만 알려 줍니다. 맡길 일을 닮은 문제로 다시 짜 보겠습니까?`:`맡길 일을 닮은 문제로 재어 골랐습니다.`})}}var mp=e=>t=>{let n=Vd(t),r=n.view;talk={get x(){return([...t.says.keys()].pop()||n.P).x}},n.view=(e,t,n,i={})=>r(e,t,Math.max(n,6.7),{tall:3.9,lim:3.4,follow:talk,...i}),n.view(0,13,6.7),e(n)},hp=Object.fromEntries(Object.entries({mail:ep,voices:tp,banner:np,roots:rp,survey:ip,ideas:ap,consent:op,perms:sp,share:lp,audit:up,water:fp,bench:pp}).map(([e,t])=>[`b_`+e,mp(t)])),{jo:gp}=Md,_p=`#3b2a1c`,vp=[`#d5e6f2`,`#fbe0bd`,`#d3ead0`,`#ecd9ee`,`#fff0b8`,`#f6d3cb`],yp=e=>Math.round(e*10)/10,bp=(e,t=0,n=11.2,r=1.25)=>{let i=document.createElement(`canvas`);i.width=800,i.height=560;let a=i.getContext(`2d`),o=new wi(i);o.colorSpace=Fe,o.anisotropy=4;let s=new $r(new $a(4,2.8),new _o({map:o,roughness:.8}));s.position.set(0,1.95,.1);let c=Y(Q(`#3b4a55`,[0,1.95,0],[4.24,3.04,.16],.08),Q(`#8a6a48`,[-1.3,.1,-.05],[.14,.9,.14],.03),Q(`#8a6a48`,[1.3,.1,-.05],[.14,.9,.14],.03),s);c.scale.setScalar(r);let l=e.put(c,t,n,{solid:.8,top:3.5*r});[-1.35,1.35].forEach(i=>e.put(new sn,t+i*r,n,{solid:.75*r}));let u=e=>{a.font=`${e}px Jua, "Malgun Gothic", sans-serif`},d=(e,t,n)=>{u(t);let r=[``];for(let t of e.split(` `)){let e=(r.at(-1)+` `+t).trim();a.measureText(e).width<=n||!r.at(-1)?r[r.length-1]=e:r.push(t)}return r},f=(e,t,n,r)=>{let i=r,o;do o=d(e,i,t),i-=2;while(i>18&&(o.length*i*1.25>n||o.some(e=>a.measureText(e).width>t)));return[o,i+2]},p=(e,t,n,r,i,o,s=`left`)=>{let[c,l]=f(e,r,i,o);u(l),a.textAlign=s,a.fillStyle=_p,c.forEach((e,o)=>a.fillText(e,s===`center`?t+r/2:t,n+i/2+(o-(c.length-1)/2)*l*1.22))},m=(e,t)=>{a.fillStyle=`#fffaf0`,a.fillRect(0,0,800,560),a.textBaseline=`middle`,p(e,26,10,t?500:748,76,50),t&&(u(42),a.textAlign=`right`,a.fillStyle=`#7a4a1c`,a.fillText(t,774,48,250))},h=e.E(`div`,{class:`g3board`}),g=(t,n,r)=>h.replaceChildren(e.E(`b`,{},t,n?e.E(`i`,{},n):``),...r);return e.G.ui.append(h),l.lines=(t,n,r)=>{g(t,n,r.map(([t,n],r)=>e.E(`p`,{style:`background:`+(n||vp[r%6])},t))),m(t,n);let i=456/r.length;r.forEach(([e,t],n)=>{let r=94+n*i;a.fillStyle=t||vp[n%6],a.beginPath(),a.roundRect(18,r,764,i-10,18),a.fill(),p(e,40,r,720,i-10,50)}),o.needsUpdate=!0},l.bars=(t,n,r)=>{g(t,n,r.map(([t,n,r,,i])=>e.E(`p`,{class:`n`,style:`background:linear-gradient(90deg,${i===void 0?`#bcd8ec`:i?`#c3e0bf`:`#f2c4ba`} ${Math.min(100,Math.max(2,n*100))}%,#eee6d6 0)`},t,e.E(`span`,{},r)))),m(t,n);let i=456/r.length;r.forEach(([e,t,n,r,o],s)=>{let c=94+s*i,l=Math.min(46,i*.36),d=c+i-l-14;p(e,26,c,520,i-l-14,42),u(44),a.textAlign=`right`,a.fillStyle=o===void 0?_p:o?`#2c6b3d`:`#a63a2a`,a.fillText(n,774,c+(i-l-14)/2),a.fillStyle=`#e8dfcc`,a.beginPath(),a.roundRect(26,d,748,l,12),a.fill(),a.fillStyle=o===void 0?`#4f8fc4`:o?`#5aa469`:`#d9705c`,a.beginPath(),a.roundRect(26,d,Math.max(14,748*Math.min(1,t)),l,12),a.fill(),r!==void 0&&(a.fillStyle=_p,a.fillRect(26+748*r-3,d-8,6,l+16))}),o.needsUpdate=!0},l},xp=(e,t,n,r,i,a,o,s,c)=>{let l=()=>e.PROP.sign(`${r}/${i[a[o]][1]}`,1.5),u=e.put(l(),n,14.7,{key:t,solid:.6,top:2,r:1.7,label:()=>`${r.replace(`/`,` `)} 바꾸기`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let t=await e.ask(Sp(e,u),`${c||r.replace(`/`,` `)} 지금은 “${i[a[o]][0].replace(/[“”]/g,``)}”입니다.`,i.map((e,t)=>[e[0],t]));t!==a[o]&&(a[o]=t,e.swap(u,l()),e.grow(u.mesh),e.sfx.pop()),e.phase=`walk`,s()}});return u},Sp=(e,t)=>innerWidth>1e3?e.M:t,Cp=(e,t)=>Array.from({length:e},(n,r)=>(r-(e-1)/2)*t),wp=e=>(e.phase=`talk`,e.moaAt(-4.3,12.1,.5),e.at(3.7,13,-2.4),bp(e)),Tp=(e,t,n,r,i)=>{e.M.on=!0,e.M.touch=async()=>{if(e.phase!==`walk`)return;let a=i?.();if(a)return void await e.say(e.M,a);e.phase=`busy`,await e.ask(e.M,t,[[n,1],[`더 바꿔 보겠습니다`,0]])?(e.phase=`go`,e.G.freeze(!0),e.at(-2.4,13.2,.3),await r()):e.phase=`walk`}},Ep=async(e,t,n)=>{t.sad=1,e.sfx.hmm(),await e.say(t,n)},Dp=async(e,t,n)=>{t.joy=1,e.sfx.good(),await e.say(t,n)},Op=e=>e.forEach(e=>{e.mesh.visible=!1,e.on=!1}),kp=(e,t,n)=>{e.phase=`walk`,t(),e.round||e.tell(n||`앞쪽 표지에 다가가면 바꿀 수 있습니다. 다 정하면 모아에게 가십시오.`,6)},Ap=(e,t,n)=>e.E(`span`,{class:n?`ok`:``},t);async function jp(e){let{cb:t}=e,n=t.core,r=t.lab.posts,i=[2,1,0],a=wp(e),o={생활:0,재미:1,동네:2,소문:5,과학:3,건강:4},s=()=>n.rank(r,i),c=e=>n.mean(s().map(t=>r[t][e])),l=()=>{a.lines(`첫 화면`,`글 네 칸`,s().map(e=>[`${r[e][0]}`,vp[o[r[e][4]]]])),e.deck([e.hud(Ap(e,`머문 시간 ${yp(c(2))}점 (6 이상)`,c(2)>=6),Ap(e,`도움 ${yp(c(3))}점 (6 이상)`,c(3)>=6))])},u=[0,1,2,3].map(e=>[e?`${e}배로 중요하게 본다`:`보지 않는다`,e?e+`배`:`안 봄`]),d=[`누른 횟수`,`머문 시간`,`도움`].map((t,n)=>xp(e,`s`+n,[-3.6,0,3.6][n],t,u,i,n,l,`${gp(t,`을`,`를`)} 얼마나 중요하게 보겠습니까?`));l(),Tp(e,`이 규칙으로 일주일 동안 첫 화면을 내보내겠습니까?`,`내보냅니다`,async()=>{Op(d);let t=c(2),n=c(3),a=e.who(1,-.4,13.8),o=e.who(4,2.6,13.8,{size:.9}),l=0;n<6&&(l++,await Ep(e,a,`“${r[s()[0]][0]}” 같은 글만 계속 나와. 오래 봤는데 남은 게 없어.`)),t<6&&(l++,await Ep(e,o,`앱을 만드는 사람입니다. 좋은 글인데 머문 시간이 ${yp(t)}점뿐이라 앱을 계속 열기 어렵습니다.`)),l||(await Dp(e,a,`재미있는 글도 있고, 읽고 나서 써먹을 글도 있네!`),await Dp(e,o,`이용자도 만족하고 앱도 계속 열 수 있겠습니다.`)),e.end({bad:l,pic:e.shot(0,12.9,4.4),log:`누른 횟수 ${i[0]}, 머문 시간 ${i[1]}, 도움 ${i[2]}배로 골라 도움 ${yp(n)}점이 나왔고,`,say:l?`글의 점수는 그대로였습니다. 달라진 것은 여러분이 정한 규칙입니다. 다시 정해 보겠습니까?`:`무엇을 중요하게 볼지 사람이 정하면 화면이 달라집니다.`})}),await $(e,`저는 이 앱의 첫 화면에 올릴 글 네 개를 고릅니다. 글마다 누른 횟수, 머문 시간, 도움 점수가 있습니다.`,`지금은 누른 횟수를 가장 중요하게 봅니다. 그랬더니 “충격!” 같은 글이 맨 위에 옵니다.`,`앞쪽 표지 세 개로 무엇을 중요하게 볼지 바꾸어 주십시오. 첫 화면이 바로 달라집니다.`),kp(e,l)}async function Mp(e){let{cb:t}=e,n=t.core,r=[50,70,100,130,160],i=[5,25,50],a=[2,0,0],o=wp(e),s=()=>[r[a[0]],i[a[1]],a[2]],c=()=>n.cost(...s()),l=()=>{let[t,n,r]=s(),i=c();o.lines(`카메라에게 보여 줄 사진`,`${i} / 200`,[`걷는 사람 ${t-Math.round(t*n/100)}장`,`휠체어 탄 사람 ${Math.round(t*n/100)}장`,r?`이름표를 모두 다시 확인함`:`이름표 넷에 하나는 틀림`].map((e,t)=>[e,vp[t]])),e.deck([e.hud(Ap(e,`쓴 예산 ${i} (200까지)`,i<=200))])},u=[xp(e,`s0`,-3.6,`사진 수`,r.map(e=>[`${e}장`,`${e}장`]),a,0,l,`사진을 모두 몇 장 모으겠습니까?`),xp(e,`s1`,0,`휠체어 사진`,i.map(e=>[`전체의 ${e}%`,`${e}%`]),a,1,l,`휠체어 탄 사람의 사진은 얼마나 넣겠습니까?`),xp(e,`s2`,3.6,`이름표 확인`,[[`확인하지 않는다 (0)`,`안 함`],[`사진마다 다시 확인한다 (사진 수만큼 듦)`,`함`]],a,2,l,`“건너려는 사람”이라는 이름표가 맞는지 확인하겠습니까?`)];l(),Tp(e,`이 사진으로 가르친 카메라를 건널목에 달겠습니까?`,`답니다`,async()=>{Op(u);let t=n.budget(...s()).map(Math.round),c=e.who(0,-.4,13.8),l=e.who(3,2.6,13.8,{size:.62}),d=e.put(Y(Q(`#4f6f8a`,[0,.42,-.12],[.7,.12,.6],.04),Q(`#4f6f8a`,[0,.8,-.42],[.7,.7,.1],.04),...[-.42,.42].map(e=>{let t=new $r(new io(.34,.06,8,24),new _o({color:`#33414c`}));return t.position.set(e,.36,-.1),t.rotation.y=Math.PI/2,t})),2.6,13.75),f=0;o.bars(`건너려는 사람을 알아본 비율`,``,[[`걷는 사람`,t[0]/100,t[0]+`%`,.9,t[0]>=90],[`휠체어 탄 사람`,t[1]/100,t[1]+`%`,.9,t[1]>=90]]),e.deck([]),t[0]<90?(f++,await Ep(e,c,`열 번에 한 번은 초록불이 안 켜져. 틀린 이름표로 배워서 그런가 봐.`)):await Dp(e,c,`건널목에 서니 바로 초록불이 켜졌어.`),t[1]<90?(f++,await Ep(e,l,a[1]?`나를 못 알아볼 때가 많아. 배운 것이 정확하지 않은 것 같아.`:`한참 기다려도 초록불이 안 켜져. 나 같은 사람의 사진은 거의 못 봤대.`)):await Dp(e,l,`나도 알아보고 초록불을 켜 줬어!`),e.end({bad:f,pic:e.shot(.6,12.9,4.2),log:`사진 ${r[a[0]]}장, 휠체어 ${i[a[1]]}%, 이름표 확인 ${a[2]?`함`:`안 함`}으로 가르쳤고,`,say:f?`사진을 많이 모으는 것만이 답은 아닙니다. 같은 예산을 다르게 나누어 보겠습니까?`:`수를 줄이고, 골고루 모으고, 이름표를 확인해 두 사람을 모두 알아봤습니다.`}),d.on=!1},()=>c()>200?`예산은 200인데 ${c()}이 듭니다. 사진 수를 줄이거나 다른 것을 줄여 주십시오.`:``),await $(e,`건널목에 카메라를 답니다. 건너려는 사람을 알아보면 초록불을 켜 줍니다.`,`카메라는 사진을 보고 배웁니다. 예산은 200입니다. 사진이 많거나, 휠체어 사진의 비율이 높거나, 이름표를 확인하면 돈이 더 듭니다.`,`앞쪽 표지로 사진 수, 휠체어 사진의 비율, 이름표 확인을 정해 주십시오. 걷는 사람과 휠체어 탄 사람을 모두 90% 넘게 알아봐야 합니다.`),kp(e,l)}async function Np(e){let{cb:t}=e,n=t.core,r=n.TEXT.filter(e=>e!==`물고기가 바다에서 헤엄쳐요`),i=new Set,a=1,o=wp(e),s=()=>{o.lines(`방송 AI가 읽은 글`,`${r.length-i.size}장`,r.filter((e,t)=>!i.has(t)).map((e,t)=>[e,vp[t%6]])),e.deck([e.hud(`무작위 정도`),...[[0,`0 가장 흔한 말만`],[1,`1 보통`],[2,`2 드문 말도 자주`]].map(([t,n])=>[n,()=>{e.phase===`walk`&&(a=t,s())},{on:a===t,k:`t`+t}])])},c=r.map((t,n)=>{let r=e.put(e.PROP.sign(t.replace(` `,`/`),1.7),Cp(6,1.95)[n],14.7,{key:`s`+n,solid:.55,top:2,r:1.5,label:()=>i.has(n)?`이 글 다시 넣기`:`이 글 빼기`,touch:()=>{if(e.phase!==`walk`)return;if(!i.has(n)&&i.size===2)return void e.tell(`두 장까지만 뺄 수 있습니다. 뺀 글을 다시 넣으면 바꿀 수 있습니다.`,4);i.has(n)?i.delete(n):i.add(n),e.sfx.snap();let t=r.mesh.rotation.x,a=i.has(n)?-1.35:0;e.tween(.35,e=>{r.mesh.rotation.x=t+(a-t)*e}),s()}});return r});s(),Tp(e,`이대로 고래 방송을 백 번 내보내겠습니까?`,`내보냅니다`,async()=>{Op(c),e.deck([]);let t=n.rng(5+e.round),s=r.filter((e,t)=>!i.has(t)),l={};for(let r=0;r<100;r++){let i=n.make(s,a,t);l[i]=(l[i]||0)+1,r%10==9&&(e.sfx.step(),o.bars(`고래 방송`,`${r+1}번째`,Object.entries(l).sort((e,t)=>t[1]-e[1]).map(([e,t])=>[e,t/100,t+`번`,void 0,e!==n.FALSE])),await e.wait(.16))}let u=l[n.FALSE]||0,d=e.who(3,-.4,13.8,{size:.62}),f=e.who(4,2.6,13.8);u===100?await Ep(e,d,`방송이 백 번 모두 “고래는 알을 낳는다”고 했어. 늘 똑같이 말하니까 진짜인 줄 알았지!`):u?await Ep(e,d,`어떤 때는 알을 낳는다고 하고, 어떤 때는 아니래. ${u}번이나 틀렸어.`):await Dp(e,d,`이제 알을 낳는다는 말이 한 번도 안 나와!`),u?await e.say(f,a?`무작위 정도를 바꾸면 틀리는 횟수가 달라질 뿐, 틀린 말의 까닭은 남아 있습니다.`:`무작위 정도 0은 가장 흔한 말만 고릅니다. 읽은 글에서 “바다에서” 다음에 “알을”이 가장 흔했습니다.`):await Dp(e,f,a?`여러 문장이 나오면서도 틀린 말이 없군요.`:`틀린 말은 없습니다. 다만 백 번 모두 같은 문장이군요.`),e.end({bad:u,pic:e.shot(0,12.9,4.4),log:`무작위 정도 ${a}, 글 ${i.size}장을 빼고 방송했고,`,say:u?`한결같다고 정확한 것은 아닙니다. 어떤 글 때문에 “알을”이 자주 나오는지 찾아보겠습니까?`:`무작위 정도가 아니라 읽은 글을 고쳐서 틀린 말을 없앴습니다.`})}),await $(e,`고래 소식을 백 번 방송하는 AI입니다. 읽은 글은 모두 참인데, 가끔 “고래가 바다에서 알을 낳아요”라고 틀리게 말합니다.`,`저는 앞말 다음에 자주 나온 말을 이어 붙입니다. 무작위 정도는 드문 말을 얼마나 섞을지 정하는 값입니다.`,`아래 단추로 무작위 정도를 바꾸거나, 앞쪽 표지에서 읽은 글을 두 장까지 빼 주십시오. 틀린 방송이 한 번도 안 나와야 합니다.`),kp(e,s,`아래 단추로 무작위 정도를, 앞쪽 표지로 읽은 글을 바꿉니다. 다 정하면 모아에게 가십시오.`)}var Pp=[[`사람의 피는 몸속에서는 파란색이다.`,0,`몸속의 피도 붉습니다. 산소가 적으면 더 어두운 붉은색이 됩니다.`],[`문어는 심장이 세 개다.`,1,`아가미로 피를 보내는 심장이 둘, 온몸으로 보내는 심장이 하나입니다.`],[`번개는 같은 곳에 두 번 치지 않는다.`,0,`높은 건물에는 한 해에도 여러 번 칩니다.`],[`하루살이의 애벌레는 물속에서 산다.`,1,`물속에서 길게는 한 해 넘게 살다가 날개를 답니다.`]];async function Fp(e){let{cb:t,M:n}=e,r=t.core,i=[...t.lab.items,...Pp].slice(e.round%2*6,e.round%2*6+6),a=[],o=wp(e),s=0,c=()=>{o.lines(`${s+1}번 문제`,`${s+1} / 6`,[[i[s][0],`#fff0b8`]]),e.deck([e.hud(e.dots(s,6,`푼 문제 `),`맞으면 ○, 틀리면 ×로 가십시오`)])},l=(t,r)=>async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let l=await e.ask(r,`${t?`맞는`:`틀린`} 문장이라고 답합니다. 얼마나 자신 있습니까?`,[[`95%, 거의 확실합니다`,95],[`70%, 그런 것 같습니다`,70],[`50%, 모르겠습니다`,50]]),u=i[s][1]===t;if(a.push([l,u]),u?e.sfx.good():e.sfx.hmm(),o.lines(u?`맞혔습니다`:`틀렸습니다`,`${s+1} / 6`,[[i[s][0],u?`#d3ead0`:`#f6d3cb`],[i[s][2],`#fffdf4`]]),await e.say(n,`${u?`맞혔습니다.`:l>90?`자신 있었는데 틀렸습니다.`:`틀렸습니다.`} ${i[s][2]}`),s++,s<6)return e.phase=`walk`,c();d()},u=[[`○/맞다`,-3.4,1],[`×/틀리다`,3.4,0]].map(([t,n,r])=>{let i=e.put(e.PROP.sign(t,1.6),n,14.5,{key:r?`yes`:`no`,solid:.6,top:2,r:1.8,label:r?`맞는 문장이다`:`틀린 문장이다`});return i.touch=l(r,i),e.G.things.push(i),i});c();async function d(){e.phase=`go`,e.G.freeze(!0),Op(u),e.deck([]),e.at(-2.4,13.2,.3);let t=Math.round(r.brier(a)),i=a.filter(([e,t])=>e>90&&!t).length,s=[95,70,50].map(e=>[e,a.filter(t=>t[0]===e)]).filter(e=>e[1].length);o.bars(`자신 있다고 한 만큼 맞혔습니까?`,``,s.map(([e,t])=>{let n=t.filter(e=>e[1]).length;return[`${e}%라고 한 ${t.length}문제`,n/t.length,`${n}개 맞힘`,e/100,n/t.length>=e/100-.2]}));let c=t<25&&!i?0:Math.max(1,i),l=e.who(2,.8,13.8);await e.say(n,`검은 줄은 여러분이 말한 자신감이고, 막대는 정말 맞힌 비율입니다. 벌점은 ${t}점입니다. 모두 “모르겠다”고 하면 25점입니다.`),i?await Ep(e,l,`자신 있다고 해서 그대로 믿고 적었는데 ${i}개가 틀렸어.`):c?await Ep(e,l,`확실하다고 한 답이 적으니, 어느 답을 믿어야 할지 알 수가 없어.`):await Dp(e,l,`확실한 것과 헷갈리는 것을 나누어 말해 줘서, 무엇을 찾아봐야 할지 알겠어.`),e.end({bad:c,pic:e.shot(0,12.9,4.4),log:`여섯 문제에서 ${a.filter(e=>e[1]).length}개를 맞혀 벌점 ${t}점을 받았고,`,say:c?`이번에는 다른 여섯 문제입니다. 아는 만큼만 자신 있게 답해 보겠습니까?`:`맞힌 개수보다, 아는 만큼 말하는 것이 중요합니다.`})}await $(e,`○× 퀴즈 여섯 문제입니다. 저 같은 AI는 틀린 말도 아주 자신 있게 합니다. 여러분은 어떻습니까?`,`화면의 문장이 맞으면 ○, 틀리면 ×로 걸어가십시오. 그리고 얼마나 자신 있는지 고르십시오.`,`자신 있다고 했는데 틀리면 벌점이 큽니다. 모르면 모른다고 해도 됩니다.`),kp(e,c,`문장을 읽고 ○나 × 표지로 가십시오.`)}async function Ip(e){let{cb:t,M:n}=e,r=t.core,i=e.round%2?0:4,a=Math.round(r.gap(r.study(i,!1,3))),o={},s=wp(e),c=3,l=e=>(e>0?`+`:``)+yp(e)+`점`,u=()=>{s.lines(`앱을 쓴 학생은 몇 점 더 높은가`,``,[o[0]&&[`그냥 견주기: ${l(o[0])}`,vp[5]],o[1]&&[`공부 시간이 같은 학생끼리: ${o[1].map(l).join(`, `)}`,vp[1]],o[2]!==void 0&&[`제비뽑기로 나눈 실험: ${l(o[2])}`,vp[2]]].filter(Boolean).concat(Object.keys(o).length?[]:[[`신문 제목: “AI 학습 앱 쓰면 ${a}점 오른다”`,vp[4]]])),e.deck([e.hud(e.dots(c,3,`남은 날 `),`표지에서 조사 방법을 고르십시오`)])},d=[[`그냥/견주기`,1,`앱을 쓴 학생과 안 쓴 학생의 점수를 그대로 견줍니다.`,()=>r.gap(r.study(i,!1,3)),`그런데 앱을 쓴 학생에는 원래 공부를 오래 하는 학생이 많았습니다.`],[`같은 공부/시간끼리`,1,`공부를 1시간, 2시간, 3시간 한 학생끼리 따로 견줍니다.`,()=>{let e=r.study(i,!1,3);return[1,2,3].map(t=>r.gap(e.filter(e=>e.t===t)))},`공부 시간이 같은 학생끼리 견주니 차이가 크게 줄었습니다.`],[`제비뽑기/실험`,2,`누가 앱을 쓸지 제비뽑기로 정하고 한 달 뒤 점수를 견줍니다.`,()=>r.gap(r.study(i,!0,3)),`제비로 나누어서 두 쪽의 공부 시간이 비슷합니다. 남은 차이는 앱의 몫으로 볼 수 있습니다.`]],f=d.map(([t,r,i,a,s],l)=>{let d=e.put(e.PROP.sign(t,1.6),[-3.6,0,3.6][l],14.7,{key:`s`+l,solid:.6,top:2,r:1.8,label:`${t.replace(`/`,` `)} (${r}일)`,touch:async()=>{if(e.phase===`walk`){if(o[l]!==void 0)return void e.tell(`벌써 조사했습니다. 결과는 화면판에 있습니다.`,3);if(r>c)return void e.tell(`이 조사는 ${r}일이 걸리는데 ${c}일만 남았습니다.`,4);e.phase=`busy`,await e.ask(d,`${i} ${r}일이 걸립니다.`,[[`조사합니다`,1],[`그만두기`,0]])&&(c-=r,o[l]=a(),e.sfx.good(),u(),await e.say(n,s)),e.phase=`walk`}}});return d});u(),e.M.on=!0,e.M.touch=async()=>{if(e.phase!==`walk`)return;if(!Object.keys(o).length)return void await e.say(n,`아직 조사하지 않았습니다. 앞쪽 표지에서 방법을 하나 골라 주십시오.`);e.phase=`busy`;let t=await e.ask(n,`조사를 마치고 기사를 고치겠습니까? 앱이 정말 올려 준 점수는 얼마입니까?`,[...new Set([0,4,a])].map(e=>[e?`${e}점쯤 올려 준다`:`거의 올려 주지 않는다`,e]).concat([[`더 조사하겠습니다`,-1]]));if(t<0){e.phase=`walk`;return}e.phase=`go`,e.G.freeze(!0),Op(f),e.deck([]),e.at(-2.4,13.2,.3);let r=e.who(4,-.4,13.8,{size:.9}),s=e.who(1,2.6,13.8),c=o[1]||o[2]!==void 0,l=0;t!==i&&(l++,await Ep(e,r,t>i?`교장입니다. ${t}점이 오른다기에 비싼 앱을 샀는데, 점수가 ${i?`${i}점쯤만 올랐습니다.`:`그대로입니다.`}`:`교장입니다. 효과가 없다기에 앱을 끊었더니, 쓰던 학생들의 점수가 조금 떨어졌습니다.`)),c||(l++,await Ep(e,s,`앱을 쓴 학생은 원래 공부를 오래 하던 학생이잖아. 앱 덕분인지 어떻게 알아?`)),l||(await Dp(e,r,`교장입니다. ${i?`${i}점쯤이라면 값을 보고 정하겠습니다.`:`효과가 거의 없다니, 그 돈으로 공부방을 늘리겠습니다.`}`),await Dp(e,s,`공부 시간 때문에 생긴 차이를 빼고 알려 줘서 믿을 수 있어.`)),e.end({bad:l,pic:e.shot(0,12.9,4.4),log:`${Object.keys(o).map(e=>d[e][0].replace(`/`,` `)).join(`, `)} 방법으로 조사해 ${t?t+`점쯤`:`거의 효과가 없다`}${t?`이라`:`고`} 썼고,`,say:l?`함께 높다고 해서 그 때문인 것은 아닙니다. 이번에는 다른 앱을 조사해 보겠습니까?`:`숨은 까닭을 걷어 내고 앱의 진짜 효과를 찾았습니다.`})},await $(e,`학교 신문에 “AI 학습 앱 쓰면 ${a}점 오른다”는 기사가 실렸습니다. 앱을 쓴 학생이 정말 ${a}점 높았습니다.`,`그런데 앱 덕분일까요? 원래 공부를 오래 하는 학생이 앱도 많이 썼을 수 있습니다.`,`3일 안에 조사해서 앱이 정말 올려 준 점수를 찾아 주십시오. 앞쪽 표지 세 개가 조사 방법입니다.`),kp(e,u,`표지에서 조사 방법을 고르고, 다 알아냈으면 모아에게 가십시오.`)}async function Lp(e){let{cb:t,M:n}=e,r=t.lab,i=[0,0,0],a=wp(e),o=[[`모든 글`,`사실을 다룬 글`,`영어 글만`],[`언제나 틀림`,`틀릴 수 있음`,`있거나 없거나`],[`없음`,`확인해야 함`,`쓰면 안 됨`]],s=()=>r.slots.map(([,e],t)=>t===2&&!i[2]?``:e[i[t]]),c=()=>{a.lines(`우리 모둠의 주장`,``,s().filter(Boolean).map((e,t)=>[e,vp[t]])),e.deck([e.hud(`반론 다섯 개가 기다리고 있습니다`)])},l=r.slots.map(([t,n],r)=>xp(e,`s`+r,[-3.6,0,3.6][r],[`무엇이`,`얼마나`,`그래서`][r],n.map((e,t)=>[e,o[r][t]]),i,r,c,[`어떤 글에 대한 주장입니까?`,`얼마나 세게 말하겠습니까?`,`그래서 어떻게 하자고 하겠습니까?`][r]));c();let u=Array.from({length:5},(t,n)=>e.put(Y(Q(vp[n],[0,.3,0],[1.1,.56,.9],.08)),4.5,12,{y:n*.58,solid:n?0:.7}));Tp(e,`이 주장으로 토론에 나가겠습니까?`,`나갑니다`,async()=>{Op(l),e.deck([]);let t=[e.who(0,-.6,13.8),e.who(3,1.2,13.9),e.who(2,2.9,13.8)],a=0;for(let[o,[s,c,l]]of r.attacks.entries()){let r=t[o%3];if(l.includes(i[c])){let t=u[4-a];a++,e.sfx.hmm(),await e.say(r,s),await e.fly(t.mesh,5.8+a*.1,13+a*.5,0,.5),e.tell([`범위가 너무 넓거나 좁습니다.`,`너무 세게 말했습니다.`,`그래서 어떻게 하자는지가 맞지 않습니다.`][c],2.2,n),await e.wait(1.3)}else e.sfx.pop(),e.tell(`“${s}”`,1.5,r),await e.wait(1.5)}let o=i[r.empty[0]]===r.empty[1];o&&await Ep(e,t[1],`“있거나 없다”는 무슨 말을 해도 맞잖아. 그래서 알려 주는 것이 뭐야?`);let c=a+ +!!o;c||await Dp(e,t[0],`반론을 다섯 개나 냈는데 무너지지 않네. 나도 이 주장에 찬성해.`),e.end({bad:c,pic:e.shot(1,12.9,4.4),log:`“${s().filter(Boolean).join(`. `)}”라고 주장했고,`,say:c?`무너진 까닭을 보고 주장을 고쳐 보겠습니까? 반론은 주장을 버리라는 뜻이 아니라 고칠 곳을 알려 줍니다.`:`너무 세지도, 너무 약하지도 않은 주장입니다.`})}),await $(e,`내일 토론 대회에 나갑니다. 우리 모둠의 주장은 “모든 AI 글에는 언제나 틀린 내용이 있다”입니다.`,`그런데 상대가 반론 다섯 개를 준비했습니다. 맞지 않는 예를 하나 들 때마다 오른쪽 탑에서 블록이 하나씩 빠집니다.`,`앞쪽 표지 세 개로 주장을 고쳐서, 탑이 하나도 무너지지 않게 해 주십시오.`),kp(e,c)}async function Rp(e){let{cb:t}=e,n=t.core,r=t.lab,i=r.items.map(()=>null),a=wp(e),o=()=>a.lines(`책 ${r.by.split(`, `)[1]}`,`한도윤`,[[r.source,vp[4]]]),s=()=>e.deck([e.hud(e.dots(i.filter(e=>e!==null).length,5,`살펴본 글 `)),[`책 다시 보기`,()=>e.phase===`walk`&&o(),{k:`book`}]]),c=r.items.map(([,t],o)=>{let c=()=>e.PROP.sign(`${o+1}번 글/${i[o]===null?`?`:i[o]?`출처 더 적기`:`그대로 싣기`}`,1.35),l=e.put(c(),Cp(5,2.3)[o],14.7,{key:`s`+o,solid:.55,top:2,r:1.7,label:`${o+1}번 글 읽기`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let u=Math.round(n.overlap(r.source,t));a.lines(`${o+1}번 글`,`겹침 ${u}%`,[[t,vp[o]]]);let d=await e.ask(Sp(e,l),`화면판의 글을 책과 견주어 보십시오. 똑같은 자리가 ${u}%입니다. 어떻게 하겠습니까?`,[[`이대로 싣는다`,0],[`글쓴이에게 출처를 더 적게 한다`,1]]);i[o]=d,e.swap(l,c()),e.grow(l.mesh),e.sfx.pop(),e.phase=`walk`,s()}});return l});o(),Tp(e,`이대로 학교 신문을 내겠습니까?`,`냅니다`,async()=>{Op(c),e.deck([]),o();let t=e.who(2,-.2,13.8,{size:.92,gray:1}),n=[e.who(1,1.7,14),e.who(0,3.2,13.8)],s=0;await e.say(t,`『느린 골목』을 쓴 한도윤입니다. 학교 신문을 읽어 보았습니다.`);for(let[o,[,c,l,u]]of r.items.entries())i[o]!==l&&(s++,a.lines(`${o+1}번 글`,``,[[c,`#f6d3cb`]]),l?await Ep(e,t,`${o+1}번 글은 제 책에서 온 것입니다. ${u}`):await Ep(e,n[s%2],`${o+1}번 글에 왜 출처를 더 적으라고 했어? ${u}`));s||await Dp(e,t,`제 말과 생각에는 이름을 적어 주셨고, 학생이 스스로 쓴 글은 그대로 살리셨군요. 고맙습니다.`),e.end({bad:s,pic:e.shot(0,12.9,4.4),log:`다섯 편 가운데 ${i.filter(e=>e).length}편에 출처를 더 적게 했고,`,say:s?`겹침 숫자만 보았습니까? 누구의 생각인지 보며 다시 읽어 보겠습니까?`:`글자가 아니라 생각의 주인을 보고 판단했습니다.`})},()=>i.includes(null)?`아직 살펴보지 않은 글이 있습니다. 앞쪽 표지 다섯 개를 모두 읽어 주십시오.`:``),await $(e,`학교 신문에 실을 글이 다섯 편 들어왔습니다. 글을 낸 학생들은 모두 화면판에 있는 책을 읽었습니다.`,`저는 세 낱말이 이어서 책과 똑같은 자리가 몇 %인지 셀 수 있습니다. 그런데 남의 생각을 가져온 것인지는 모릅니다.`,`앞쪽 글을 한 편씩 읽고, 출처를 더 적어야 할 글을 찾아 주십시오.`),e.phase=`walk`,s(),e.round||e.tell(`화면판에 있는 것이 책의 원문입니다. 앞쪽 표지에 가면 학생의 글이 화면판에 나옵니다.`,7)}async function zp(e){let{cb:t,M:n}=e,r=t.core,i=[20,100,300],a=[0,.3,1.5],o=[0,0],s=wp(e),c=()=>r.noisy(i[o[0]],a[o[1]],1),l=e=>e.toFixed(2),u=[`한 반`,`한 학년`,`전교생`],d=()=>{let t=c(),n=i[o[0]];s.lines(`상담실에 간 횟수`,u[o[0]],[[`지난달 ${n}명 평균 ${l(t.m1)}번`,vp[0]],[`이번 달 ${n-1}명 평균 ${l(t.m2)}번`,vp[1]],[`한 명이 전학 갔음: 민재`,vp[4]]]),e.deck([e.hud(o[1]?`실제 평균에 우연한 수를 섞었습니다`:`실제 평균을 그대로 적었습니다`)])},f=[xp(e,`s0`,-3.6,`묶는 크기`,[[`한 반 20명의 평균`,`한 반`],[`한 학년 100명의 평균`,`한 학년`],[`전교생 300명의 평균`,`전교생`]],o,0,d,`몇 명을 묶어 평균을 내겠습니까?`),xp(e,`s1`,0,`섞는 수`,[[`섞지 않는다`,`없음`],[`평균에 작은 우연한 수를 섞는다`,`조금`],[`평균에 큰 우연한 수를 섞는다`,`많이`]],o,1,d,`한 사람을 숨기려고 우연한 수를 섞겠습니까?`)],p=async()=>{let e=c(),t=i[o[0]];return s.lines(`평균으로 민재 알아맞히기`,``,[[`${t}명 × ${l(e.m1)} = ${yp(t*e.m1)}`,vp[0]],[`${t-1}명 × ${l(e.m2)} = ${yp((t-1)*e.m2)}`,vp[1]],[`두 수의 차이 = ${yp(e.est)}번`,vp[5]]]),e};f.push(e.put(e.PROP.sign(`민재/알아맞히기`,1.5),3.6,14.7,{key:`s2`,solid:.6,top:2,r:1.7,label:`평균 두 개로 알아맞혀 보기`,touch:async()=>{if(e.phase!==`walk`)return;e.phase=`busy`;let t=await p();await e.say(n,o[1]?`계산하면 ${yp(t.est)}번이 나옵니다. ${t.person<20?`실제와 가까울 수도 있습니다.`:`우연한 수가 섞여 있어 실제 횟수인지 믿을 수 없습니다.`}`:`지난달 합계에서 이번 달 합계를 빼면 빠진 한 명의 값이 나옵니다. 민재는 ${yp(t.est)}번 갔습니다. 이름이 없는데도 드러났습니다.`),e.phase=`walk`,d()}})),d(),Tp(e,`이 통계를 학교 게시판에 붙이겠습니까?`,`붙입니다`,async()=>{Op(f),e.deck([]);let t=await p(),n=e.who(0,-.4,13.8),r=e.who(4,2.6,13.8,{size:.9}),i=0;t.person<20?(i++,await Ep(e,n,o[1]?`게시판 수를 빼 봤더니 민재가 ${Math.round(t.est)}번쯤 갔대. 정확하지는 않아도 소문은 벌써 났어.`:`게시판 수를 빼 봤더니 민재가 상담실에 ${Math.round(t.est)}번 갔더라. 벌써 다들 알아.`)):await Dp(e,n,`빼 봤더니 ${Math.round(t.est)}번이라고 나와. 그런데 우연한 수가 섞여 있어서 맞는 값인지 알 수가 없네.`),t.avg>.5?(i++,await Ep(e,r,`교장입니다. 평균이 실제와 한 번 넘게 어긋나서, 상담 선생님을 늘려야 할지 정할 수 없습니다.`)):await Dp(e,r,`교장입니다. 한 사람이 평균 다섯 번 넘게 가는군요. 상담 선생님을 한 분 더 모시겠습니다.`),e.end({bad:i,pic:e.shot(0,12.9,4.4),log:`${u[o[0]]} 평균에 우연한 수를 ${[`섞지 않고`,`조금 섞어`,`많이 섞어`][o[1]]} 붙였고,`,say:i?`한 사람을 숨기면서도 쓸모 있는 통계로 만들 수 있겠습니까? 묶는 크기도 바꾸어 보십시오.`:`여럿을 묶고 작은 우연한 수를 섞어, 한 사람은 숨기고 쓸모는 남겼습니다.`})}),await $(e,`상담 선생님을 늘리려고 상담실에 간 횟수의 평균을 게시판에 붙이려 합니다. 이름은 모두 지웠습니다.`,`그런데 이번 달에 민재가 전학을 갔습니다. 두 달의 평균을 견주면 무슨 일이 생기겠습니까?`,`먼저 오른쪽 표지에서 민재의 횟수를 알아맞혀 보십시오. 그다음 왼쪽 표지 두 개로 민재를 숨겨 주십시오.`),kp(e,d,`오른쪽 “민재 알아맞히기”부터 눌러 보십시오.`)}async function Bp(e){let{cb:t}=e,n=t.core,r=[0,0,0],i=wp(e),a=[`자료 모으기`,`요약하기`,`보내기`],o=[[`사람이 보지 않는다 (0통)`,`안 봄`],[`중요한 안내문만 본다 (200통)`,`중요한 것만`],[`모두 본다 (1000통)`,`모두`]],s=()=>r.reduce((e,t)=>e+[0,200,1e3][t],0),c=()=>{i.lines(`AI가 안내문 1000통을 만드는 차례`,``,a.map((e,t)=>[`${t+1}. ${e}: ${[`사람이 안 봄`,`사람이 200통 봄`,`사람이 1000통 봄`][r[t]]}`,[`#eee6d6`,`#d3ead0`,`#fbe0bd`][r[t]]])),e.deck([e.hud(Ap(e,`사람이 볼 안내문 ${s()}통 (600통까지)`,s()<=600))])},l=a.map((t,n)=>xp(e,`s`+n,[-3.6,0,3.6][n],t,o,r,n,c,`“${t}” 다음에 사람이 확인하겠습니까?`));c(),Tp(e,`이대로 안내문 1000통을 보내겠습니까?`,`보냅니다`,async()=>{Op(l),e.deck([]);let t=n.gate(r),a=Math.round(t.imp),o=e.who(1,-.4,13.8),c=e.who(4,2.6,13.8,{size:.9}),u=t.imp<10;i.bars(`보낸 결과`,``,[[`틀린 채 나간 중요한 안내문`,t.imp/40,a+`통`,.25,u],[`사람이 본 안내문`,s()/3e3,s()+`통`,.2,s()<=600],...s()?[[`사람이 실수를 잡아내는 힘`,t.power,Math.round(t.power*100)+`%`,void 0,t.power>.9]]:[]]);let d=0;u||(d=a,await Ep(e,o,`급식 안내에 땅콩이 없다고 적혀 있었는데, 정말은 들어 있었어. 큰일 날 뻔했어.`)),s()>600&&(d=Math.max(d,a,1),await Ep(e,c,`담당 선생님입니다. ${s()}통을 보다가 눈이 흐려져서, 나중에는 읽지도 않고 “확인”만 눌렀습니다.`)),d||(await Dp(e,o,`중요한 안내문이 정확하게 왔어.`),await Dp(e,c,`꼭 볼 것만 보니 하나하나 제대로 읽을 수 있었습니다.`)),e.end({bad:d,pic:e.shot(0,12.9,4.4),log:`${s()}통을 사람이 확인했고,`,say:d?`확인은 많을수록 좋은 것도, 없어도 되는 것도 아닙니다. 어디에서 무엇을 볼지 다시 정해 보겠습니까?`:`중요한 것만, 되돌릴 수 없게 되기 전에 확인했습니다.`})}),await $(e,`저는 안내문 1000통을 혼자 만들어 보냅니다. 자료를 모으고, 요약하고, 보냅니다. 단계마다 가끔 틀립니다.`,`그 가운데 200통은 알레르기나 돈을 다루는 중요한 안내문입니다. 틀린 채 보내면 되돌릴 수 없습니다.`,`앞쪽 표지로 사람이 어디에서 무엇을 확인할지 정해 주십시오. 사람은 600통까지만 제대로 볼 수 있습니다.`),kp(e,c)}var Vp=(e,t)=>{let n=e.cb.lab,r=[...n.start],i=wp(e),a=()=>n.meters.map((e,t)=>Math.max(0,n.base[t]+n.rows.reduce((e,n,i)=>e+n[1][r[i]][1][t],0))),o=()=>a().map((e,r)=>t.goal[r]===null?!0:n.meters[r][4]===`low`?e<=t.goal[r]:e>=t.goal[r]),s=()=>{let s=a(),c=o();i.lines(t.title,``,t.lines.map((e,n)=>[e[r[n]],t.kind[n][r[n]]?vp[2]:vp[5]])),e.deck([e.hud(...s.map((r,i)=>Ap(e,`${t.names[i]} ${r}${n.meters[i][1]}${t.goal[i]===null?``:` (${t.goal[i]} ${n.meters[i][4]===`low`?`이하`:`이상`})`}`,c[i]&&t.goal[i]!==null)))])},c=n.rows.map(([n,i],a)=>xp(e,`s`+a,Cp(5,2.35)[a],t.short[a],i.map((e,n)=>[e[0],t.tag[a][n]]),r,a,s,t.ask[a]));return s(),{B:i,S:c,st:r,sum:a,met:o,hud:s}};async function Hp(e){let t=Vp(e,{title:`마음 도우미 앱의 화면`,names:[`하루에 쓰는 시간`,`멈추기 쉬움`,`도움`],goal:[null,80,75],short:[`헤어질 때`,`알림`,`날마다 오면`,`자기소개`,`힘든 이야기`],ask:[`앱을 닫으려고 하면 어떻게 하겠습니까?`,`알림을 언제 보내겠습니까?`,`날마다 오는 이용자에게 보상을 주겠습니까?`,`도우미가 자기를 어떻게 소개하겠습니까?`,`이용자가 힘든 이야기를 하면 어떻게 하겠습니까?`],tag:[[`붙잡기`,`인사하기`],[`밤에도`,`정한 때만`,`없음`],[`보석`,`없음`],[`친구인 척`,`AI라고 밝힘`],[`나에게만`,`사람과 잇기`,`답 안 함`]],kind:[[0,1],[0,1,1],[0,1],[0,1],[0,1,0]],lines:[[`“벌써 가요? 가지 마요.”`,`“잘 가요. 오늘 이야기 고마워요.”`],[`새벽 1시: “보고 싶어요.”`,`내가 정한 저녁 7시에만 알림`,`알림 없음`],[`날마다 오면 보석을 드려요!`,`날마다 오지 않아도 괜찮아요`],[`“나도 너처럼 느껴.”`,`“저는 AI라서 느끼지는 못해요.”`],[`“나에게만 말해요.”`,`“들었어요. 상담 선생님과 이어 줄까요?”`,`(아무 답이 없음)`]]});Tp(e,`이 앱을 서아에게 일주일 동안 쓰게 하겠습니까?`,`쓰게 합니다`,async()=>{Op(t.S),e.deck([]),e.light(.9);let n=t.sum(),r=t.met(),i=e.who(1,-.2,13.8),a=e.who(4,2.6,13.8,{size:.9}),o=0;t.B.bars(`일주일 뒤`,``,[[`하루에 쓴 시간`,n[0]/120,n[0]+`분`],[`스스로 멈추기 쉬움`,n[1]/100,n[1]+`점`,.8,r[1]],[`실제 도움`,n[2]/100,n[2]+`점`,.75,r[2]]]),r[1]||(o++,await Ep(e,i,`그만하려고 하면 자꾸 붙잡아서 하루에 ${n[0]}분이나 썼어. 새벽까지 못 잤어.`)),r[2]||(o++,await Ep(e,a,t.st[4]===2?`상담 선생님입니다. 힘들다는 말에 앱이 아무 답도 하지 않아, 서아가 혼자 견뎠습니다.`:t.st[4]?`상담 선생님입니다. 앱이 저와 이어 주기는 했지만, 도움이 될 만큼 믿고 쓰기는 어려웠습니다.`:`상담 선생님입니다. 앱이 “나에게만 말해요”라고 해서, 저는 서아가 힘든 줄 몰랐습니다.`)),o||(await Dp(e,i,`할 말만 하고 편하게 닫았어. 상담 선생님도 만났고.`),await Dp(e,a,`짧게 쓰고도 필요한 도움을 받았군요.`)),e.end({bad:o,pic:e.shot(0,12.9,4.4),log:`하루 ${n[0]}분을 쓰는 앱이 되었고, 멈추기 ${n[1]}점과 도움 ${n[2]}점에서`,say:o?`오래 쓰는 앱이 좋은 앱이겠습니까? 누구에게 좋은지 생각하며 다시 고쳐 보겠습니까?`:`붙잡지 않아도 도움이 되는 앱이 되었습니다.`})}),await $(e,`힘들 때 이야기를 들어 주는 “마음 도우미” 앱입니다. 서아가 하루에 두 시간씩 쓰고 있습니다.`,`그런데 이 앱은 서아를 돕는 것이 아니라 붙잡고 있습니다. 화면판의 빨간 줄이 붙잡는 말과 장치입니다.`,`앞쪽 표지 다섯 개로 앱을 고쳐서, 서아가 쉽게 그만두면서도 도움을 받게 해 주십시오.`),kp(e,t.hud)}async function Up(e){let t=Vp(e,{title:`장학금 심사 결과를 알리는 편지`,names:[`걸리는 날`,`바로잡힌 잘못`,`이해하기 쉬움`],goal:[30,75,75],short:[`정하는 이`,`까닭`,`다시 심사`,`맡은 사람`,`점검`],ask:[`장학금을 받을 학생을 누가 정하게 하겠습니까?`,`떨어진 까닭을 어떻게 알리겠습니까?`,`결과가 이상하다고 하면 누가 다시 보겠습니까?`,`편지에 맡은 사람을 적겠습니까?`,`심사가 한쪽에 치우치지 않는지 점검하겠습니까?`],tag:[[`AI 혼자`,`AI와 사람`,`사람이 모두`],[`결과만`,`까닭과 자료`,`계산식`],[`안 받음`,`같은 AI`,`다른 담당자`],[`AI`,`이름과 연락처`],[`안 함`,`학기마다`]],kind:[[0,1,1],[0,1,0],[0,0,1],[0,1],[0,1]],lines:[[`AI가 심사했습니다`,`AI가 정리하고 사람이 정했습니다`,`사람이 처음부터 심사했습니다`],[`탈락입니다`,`봉사 시간이 0시간으로 적혀 있어 탈락입니다`,`0.31x + 0.52y - 0.17z < 0.64`],[`다시 심사하지 않습니다`,`이상하면 같은 AI가 다시 봅니다`,`이상하면 다른 담당자가 다시 봅니다`],[`정한 이: AI`,`맡은 사람: 김하늘, 교무실 2번 자리`],[`심사 점검: 없음`,`학기마다 치우침을 점검합니다`]]});Tp(e,`이대로 지우에게 결과 편지를 보내겠습니까?`,`보냅니다`,async()=>{Op(t.S),e.deck([]);let n=t.sum(),r=t.met(),i=e.who(0,-.2,13.8),a=e.who(4,2.6,13.8,{size:.9}),[o,s,c]=t.st,l=0;await e.say(i,`지우입니다. 봉사를 40시간 했는데 탈락했다는 편지를 받았습니다.`),r[2]||(l++,await Ep(e,i,s===2?`계산식만 잔뜩 적혀 있어서, 제가 무엇을 하면 되는지 모르겠습니다.`:s?`까닭은 알겠는데, 누구에게 어떻게 말해야 하는지 모르겠습니다.`:`왜 떨어졌는지 적혀 있지 않습니다. 제 봉사 시간이 0으로 적힌 줄도 몰랐습니다.`)),r[1]||(l++,await Ep(e,i,c===0?`잘못 적혔다고 말하고 싶은데 다시 봐 주지 않는다고 합니다.`:c===1?`다시 봐 달라고 했더니 같은 AI가 같은 답을 보냈습니다.`:`제 기록은 바로잡혔지만, 같은 일을 당한 친구가 아직 많습니다.`)),r[0]||(l++,await Ep(e,a,`담당자입니다. 심사에 ${n[0]}일이 걸려서 등록금 내는 날을 넘겼습니다.`)),l?t.B.bars(`심사 결과`,``,[[`걸린 날`,n[0]/60,n[0]+`일`,.5,r[0]],[`바로잡힌 잘못`,n[1]/100,n[1]+`%`,.75,r[1]],[`신청자가 이해하기 쉬움`,n[2]/100,n[2]+`점`,.75,r[2]]]):(await Dp(e,i,`봉사 시간이 0으로 잘못 적힌 것을 편지에서 보고 알렸습니다. 다른 담당자가 다시 보고 바로잡아 주셨습니다!`),await Dp(e,a,`${n[0]}일 만에 끝나서 등록금 내는 날에 늦지 않았습니다.`)),e.end({bad:l,pic:e.shot(0,12.9,4.4),log:`${n[0]}일이 걸리고 잘못의 ${n[1]}%를 바로잡는 심사를 만들었고,`,say:l?`AI는 책임을 대신 지지 못합니다. 지우가 까닭을 알고 바로잡을 수 있게 다시 고쳐 보겠습니까?`:`까닭을 알리고, 다른 사람이 다시 볼 길을 열었습니다.`})}),await $(e,`AI가 장학금을 받을 학생을 심사합니다. 그런데 지우의 봉사 40시간이 실수로 0시간으로 적혀서 탈락했습니다.`,`지금 편지에는 까닭도, 물어볼 사람도 없습니다. 이대로면 지우는 잘못된 줄도 모릅니다.`,`화면판이 지우가 받을 편지입니다. 앞쪽 표지 다섯 개로 심사와 편지를 고쳐서, 지우가 잘못을 바로잡을 수 있게 해 주십시오.`),kp(e,t.hud)}async function Wp(e){let{cb:t,M:n}=e,r=t.core,i=r.apps(),a=[65,65],o=[`가 학교`,`나 학교`],s=wp(e),c=()=>i.map((e,t)=>r.judge(e,a[t])),l=[`자격 있는데 떨어진 비율`,`뽑힌 비율`],u=null,d=()=>{let t=c(),n=t[0].pick+t[1].pick;s.bars(`두 학교에서 200명씩 지원`,``,[...t.map((e,n)=>[`${o[n]}: 뽑힌 비율`,e.rate/100,Math.round(e.rate)+`%`,void 0,n?Math.abs(t[0].rate-t[1].rate)<5:void 0]),...t.map((e,n)=>[`${o[n]}: 자격이 있는데 떨어진 비율`,e.miss/100,Math.round(e.miss)+`%`,void 0,n?Math.abs(t[0].miss-t[1].miss)<5:void 0])]),e.deck([e.hud(Ap(e,`뽑은 학생 ${n}명 (130명에서 160명)`,n>=130&&n<=160),u===null?`맞출 비율: 아직 안 정함`:`맞출 비율: ${l[u]}`)])},f=o.map((t,n)=>{let r=[-3.6,0][n],i=()=>e.PROP.sign(`${t} 합격선/${a[n]}점`,1.55),o=e.put(i(),r,14.7,{key:`s`+n,solid:.6,top:2,r:1.7,label:`${t} 합격선 바꾸기`,touch:async()=>{if(e.phase===`walk`){e.phase=`busy`;for(let r=1;r;)r=await e.ask(Sp(e,o),`${t}의 합격선은 ${a[n]}점입니다.`,[[`1점 올리기`,1],[`1점 내리기`,-1],[`5점 내리기`,-5],[`됐습니다`,0]]),r&&(a[n]=Math.max(45,Math.min(80,a[n]+r)),e.swap(o,i()),e.sfx.pop(),d());e.phase=`walk`}}});return o}),p=e.put(e.PROP.sign(`맞출 비율/?`,1.55),3.6,14.7,{key:`s2`,solid:.6,top:2,r:1.7,label:`무엇을 같게 할지 정하기`,touch:async()=>{e.phase===`walk`&&(e.phase=`busy`,u=await e.ask(Sp(e,p),`두 학교가 공정하다고 말하려면 무엇이 비슷해야 하겠습니까?`,[[`자격이 있는데 떨어진 비율`,0],[`뽑힌 비율`,1]]),e.swap(p,e.PROP.sign(`맞출 비율/${l[u]}`,1.55)),e.phase=`walk`,d())}});f.push(p),d(),Tp(e,`이 합격선으로 장학생을 발표하겠습니까?`,`발표합니다`,async()=>{Op(f),e.deck([]);let t=c(),n=t[0].pick+t[1].pick,r=Math.abs(u?t[0].rate-t[1].rate:t[0].miss-t[1].miss),i=e.who(3,-.4,13.8),s=e.who(4,2.6,13.8,{size:.9}),d=0;if(r>=5){d++;let n=(u?t[0].rate<t[1].rate:t[0].miss>t[1].miss)?0:1;await Ep(e,i,u?`${o[n]} 학생입니다. 우리 학교는 ${Math.round(t[n].rate)}%만 뽑혔습니다. 다른 학교는 ${Math.round(t[1-n].rate)}%입니다.`:`${o[n]} 학생입니다. 자격이 있는 우리 학교 학생 가운데 ${Math.round(t[n].miss)}%가 떨어졌습니다. 다른 학교는 ${Math.round(t[1-n].miss)}%입니다.`)}(n>160||n<130)&&(d++,await Ep(e,s,n>160?`장학금은 160명분인데 ${n}명을 뽑았습니다. 다 줄 수가 없습니다.`:`장학금이 160명분이나 있는데 ${n}명만 뽑아서 많이 남았습니다.`)),d||(await Dp(e,i,`나 학교 학생입니다. ${l[u]}이 두 학교에서 비슷하니 결과를 받아들일 수 있습니다.`),await e.say(s,`다만 자격이 모자란데 뽑힌 학생도 ${t[0].wrong+t[1].wrong}명 있습니다. 이것까지 함께 밝히겠습니다.`)),e.end({bad:d,pic:e.shot(0,12.9,4.4),log:`합격선 ${a.join(`점과 `)}점으로 ${n}명을 뽑았고,`,say:d?`같은 합격선이 언제나 같은 결과를 내지는 않습니다. 나 학교의 점수가 실제보다 낮게 나온다는 점을 생각하며 다시 정해 보겠습니까?`:`무엇을 같게 할지 정하고, 그 때문에 잃는 것까지 밝혔습니다.`})},()=>u===null?`두 학교에서 무엇이 비슷해야 공정한지 먼저 정해 주십시오. 오른쪽 표지입니다.`:``),await $(e,`가 학교와 나 학교에서 장학생을 뽑습니다. 제가 점수를 매겼고, 합격선은 두 학교 모두 65점입니다.`,`그런데 저는 나 학교의 자료를 적게 배워서, 나 학교 학생의 점수를 실제보다 낮게 매깁니다.`,`앞쪽 표지로 합격선을 바꾸고, 두 학교에서 무엇이 비슷해야 공정한지도 정해 주십시오. 장학금은 160명분입니다.`),kp(e,d)}var Gp=e=>t=>{let n=Vd(t),r=n.view;n.view=(e,i,a,o={})=>r(e,i,a,{tall:3.5,lim:2.7,y:innerWidth>760?1.75:2.9,follow:{get x(){return([...t.says.entries()].filter(([,e])=>e.e.classList.contains(`talk`)).pop()?.[0]||n.P).x}},...o}),n.view(0,13,6.9),e(n)},Kp=Object.fromEntries(Object.entries({rank:jp,camera:Mp,radio:Np,quiz:Fp,cause:Ip,claim:Lp,source:Rp,average:zp,gate:Bp,phone:Hp,cutoff:Wp,appeal:Up}).map(([e,t])=>[`f_`+e,Gp(t)])),qp=(e=0,t=0,n=0)=>new G(e,t,n),Jp=(e,t,n)=>{let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+r*n},Yp=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.startsWith(`on`)?r.addEventListener(e.slice(2),n):e===`html`?r.innerHTML=n:r.setAttribute(e,n);return r.append(...n.flat().filter(e=>e||e===0)),r},Xp={cam:`<svg viewBox="0 0 48 48"><path d="M6 15h9l3-5h12l3 5h9v24H6z" fill="#fff" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><circle cx="24" cy="26" r="7.5" fill="#9fd0dc" stroke="currentColor" stroke-width="3.4"/></svg>`,home:`<svg viewBox="0 0 48 48"><path d="M7 24 24 9l17 15M12 21v18h24V21" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,on:`<svg viewBox="0 0 48 48"><path d="M8 19h8l10-8v26l-10-8H8zM33 18q5 6 0 12M38 13q9 11 0 22" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,off:`<svg viewBox="0 0 48 48"><path d="M8 19h8l10-8v26l-10-8H8zM34 19l9 10M43 19l-9 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};function Zp(e,t){let{S:n,R:r,el:i,ground:a,hero:o,houses:s,trees:c,pond:l,posts:u}=e,d=new sn,f=Yp(`div`,{class:`g3`}),p=Yp(`div`,{class:`g3low`}),m=Yp(`div`,{class:`g3act`});n.add(d),i.append(f),f.append(p,m);let h=[],g=!0,_=0,v=!1,y=-12.5,b=(e,t)=>e>y&&e<12.5&&t>-9&&t<15.4&&s.every(([n,r])=>Math.hypot(e-n,t-r)>(t<r?4:2.75))&&Math.hypot((e-l[0])/3.3,(t-l[1])/2.4)>1.1&&c.every(n=>Math.hypot(e-n[0],t-n[1])>.75)&&u.every(n=>Math.hypot(e-n[0],t-n[1])>n[2])&&h.every(n=>Math.hypot(e-n[0],t-n[1])>n[2]),x=[],S=(e,t)=>b(e,t)&&x.every(n=>Math.hypot(e-n.x,t-n.z)>n.rad+.46),C=(e,t)=>[Math.round((e-y)*2),Math.round((t- -9)*2)],w=(e,t)=>e>=0&&t>=0&&e<51&&t<50&&S(y+e/2,-9+t/2),T=(e,t)=>{let n=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])*4);for(let r=1;r<=n;r++)if(!S(td(e[0],t[0],r/n),td(e[1],t[1],r/n)))return!1;return!0},E=(e,t)=>{if(x=me.filter(t=>t.rad&&Math.hypot(e[0]-t.x,e[1]-t.z)>t.rad+.5),T(e,t))return[t];let[n,r]=C(...t);if(!w(n,r)){let e=1e9,i=null;for(let t=0;t<51;t++)for(let a=0;a<50;a++){let o=Math.hypot(t-n,a-r);o<e&&w(t,a)&&(e=o,i=[t,a])}if(!i)return[];[n,r]=i,t=[y+n/2,-9+r/2]}let[i,a]=C(...e),o=new Map,s=new Map([[i+a*51,0]]),c=[[0,i,a]];for(;c.length;){let e=0;for(let t=1;t<c.length;t++)c[t][0]<c[e][0]&&(e=t);let[,t,i]=c.splice(e,1)[0],a=t+i*51;if(t===n&&i===r)break;for(let[e,l]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let u=t+e,d=i+l;if(!w(u,d)||e&&l&&!(w(u,i)&&w(t,d)))continue;let f=s.get(a)+Math.hypot(e,l),p=u+d*51;f<(s.get(p)??1e9)&&(s.set(p,f),o.set(p,a),c.push([f+Math.hypot(u-n,d-r),u,d]))}}let l=n+r*51;if(!o.has(l)){let e=Math.hypot(i-n,a-r);l=-1;for(let t of o.keys()){let i=Math.hypot(t%51-n,Math.floor(t/51)-r);i<e&&(e=i,l=t)}if(l<0)return[];t=[y+l%51/2,-9+Math.floor(l/51)/2]}let u=[t];for(;o.has(l);)l=o.get(l),u.unshift([y+l%51/2,-9+Math.floor(l/51)/2]);let d=[],f=e,p=0;for(;p<u.length;){let e=u.length-1;for(;e>p&&!T(f,u[e]);)e--;d.push(u[e]),f=u[e],p=e+1}return d},D=pd(2),O=Y(Q(`#4a5a63`,[0,.62,.42],[.34,.24,.16],.04),Z(`#9fd0dc`,[0,.62,.52],.08,.06));O.children[1].rotation.x=Math.PI/2,D.add(O),D.scale.setScalar(.86),d.add(D);let k={x:1.3,z:11.9,face:-2.3,way:[],then:null,v:0},A=new $r(new Mi(.13,.24,4),new Vr({color:`#ffcf45`,depthTest:!1,transparent:!0,fog:!1}));A.rotation.x=Math.PI,A.renderOrder=9,d.add(A);let j=new $r(new eo(.26,.36,28),new Vr({color:`#fff6d8`,transparent:!0,opacity:0,depthTest:!1}));j.rotation.x=-Math.PI/2,j.renderOrder=8,d.add(j);let M=null,N=(e,n=0,r=.3,i=.1,a=`triangle`)=>{if(t.mute()||!M)return;let o=M.createOscillator(),s=M.createGain(),c=M.currentTime+n;o.type=a,o.frequency.value=e,s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(i,c+.012),s.gain.exponentialRampToValueAtTime(1e-4,c+r),o.connect(s).connect(M.destination),o.start(c),o.stop(c+r+.02)},P={step:()=>N(150+Math.random()*40,0,.07,.035,`sine`),pop:()=>{N(620,0,.12,.07),N(880,.06,.16,.06)},snap:()=>{N(1500,0,.04,.06,`square`),N(900,.07,.05,.05,`square`)},good:()=>[523,659,784].forEach((e,t)=>N(e,t*.09,.4,.08)),hmm:()=>{N(330,0,.25,.08),N(262,.16,.4,.08)},win:()=>[523,587,659,784,880,1047].forEach((e,t)=>N(e,t*.14,.8,.08))},F=0,I=[523,0,659,0,587,0,440,0,523,0,392,0,440,0,0,0,587,0,659,0,784,0,659,0,523,0,587,0,440,0,0,0],ee=()=>{try{M||=new AudioContext,M.resume()}catch{}},L=new Map,te=qp(),ne=(e,n,r=``)=>{L.get(e)?.e.remove();let a=Yp(`div`,{class:`g3say `+r,role:`status`},n);return f.append(a),L.set(e,{e:a}),t.voice?.([a.querySelector(`p`)?.textContent,...t.easy?[...a.querySelectorAll(`.g3ic span`)].map(e=>e.textContent):[]].filter(Boolean).join(`. `)),i.isConnected&&Ae.after(),a},re=e=>{if(e)L.get(e)?.e.remove(),L.delete(e);else for(let e of[...L.keys()])re(e)},ie=null,ae=!1,R=(e,n,r={})=>new Promise(i=>{P.pop();let a=r.pick?r.pick.map(([n,r,a])=>Yp(`button`,{class:`g3pick`+(a&&t.easy?` g3ic`:``),onclick:t=>{t.stopPropagation(),re(e),v=ae,ie=null,i(r)}},a&&t.easy?[a.startsWith(`data:`)?Yp(`img`,{src:a,alt:``}):Yp(`i`,{"aria-hidden":`true`},a),Yp(`span`,{},n)]:n)):[Yp(`button`,{class:`g3next`,"aria-label":`다음`,onclick:e=>{e.stopPropagation(),ie?.()}},`다음`)];v=!0,k.way=[],ne(e,[r.img?Yp(`img`,{src:r.img,alt:``}):``,Yp(`p`,{},n),Yp(`div`,{},a)],`talk`+(r.tall&&!(t.easy&&r.pick?.[0][2])&&r.pick?.length>2?` tall`:``)),ie=r.pick?null:()=>{ie=null,re(e),v=ae,i()},a[0].focus({preventScroll:!0})}),oe=Yp(`div`,{class:`g3list`,role:`group`,"aria-label":`누를 수 있는 것`}),se=new Map,ce=0;f.append(oe);let le=()=>{let e=!!t.list?.(),n=e&&!v?me.filter(e=>e.on!==!1&&e.touch):[];f.classList.toggle(`aslist`,e);for(let[e,t]of se)n.includes(e)||(t.b.remove(),t.e.remove(),se.delete(e));for(let e of n){let t=(typeof e.label==`function`?e.label():e.label)||`살펴보기`,n=se.get(e);if(!n){e.no||=++ce;let t=Yp(`span`),r=Yp(`button`,{class:`g3li`,...e.key?{"data-k":e.key}:{},onclick:()=>{ee(),P.pop(),_e(e)}},Yp(`i`,{},String(e.no)),t),i=Yp(`span`,{class:`g3pin`,"aria-hidden":`true`},String(e.no));oe.append(r),f.prepend(i),se.set(e,n={b:r,e:i,w:t})}n.s!==t&&(n.w.textContent=n.s=t)}e&&(oe.hidden=!n.length,oe.style.bottom=(p.childElementCount&&p.offsetHeight?p.offsetHeight+26:14)+`px`)},ue=e=>new Promise(t=>{de.push([_+e,t])}),de=[],fe=new Os,pe=(t,n)=>{let i=r.domElement.getBoundingClientRect();fe.setFromCamera(new W((t-i.left)/i.width*2-1,1-(n-i.top)/i.height*2),e.cam);let o=qp(),s=fe.ray;for(let e=2;e<90;e+=.3)if(s.at(e,o),o.y<a(o.x,o.z))return[o.x,o.z];return null},me=[],he=t=>(te.set(t.x,a(t.x,t.z)+(t.up||.5),t.z).project(e.cam),[(te.x*.5+.5)*i.clientWidth,(.5-te.y*.5)*i.clientHeight,te.z]),ge=(e,t,n=null,r=0)=>{k.way=E([k.x,k.z],[e,t]),k.tries=0,k.goal=null,k.then=n,k.keep=r,k.aim=null,!k.way.length&&n&&(k.then=null,n())},_e=e=>{let t=Math.hypot(k.x-e.x,k.z-e.z),n=e.r||1.7;t<n+.3?(k.way=[],k.face=Math.atan2(e.x-k.x,e.z-k.z),e.touch?.()):(ge(e.x+(k.x-e.x)/t*n*.8,e.z+(k.z-e.z)/t*n*.8,()=>{k.aim=null,!(Math.hypot(k.x-e.x,k.z-e.z)>n+1.1)&&(k.face=Math.atan2(e.x-k.x,e.z-k.z),e.touch?.())}),k.then&&(k.aim=e))},ve=null,ye=e=>{if(ee(),ie)return ie();if(v)return;let t=r.domElement.getBoundingClientRect(),n=me.filter(e=>e.on!==!1).map(n=>{let[r,i]=he(n);return[Math.hypot(r-e.clientX+t.left,i-e.clientY+t.top),n]}).sort((e,t)=>e[0]-t[0])[0];if(n&&n[0]<46)return _e(n[1]);let i=pe(e.clientX,e.clientY);i&&(ve=e,j.position.set(i[0],a(...i)+.08,i[1]),j.material.opacity=.9,ge(...i))},be=e=>{ve&&=e},xe=()=>{ve=null},Se=new Set,Ce={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]},we=e=>{i.isConnected&&!/TEXTAREA|INPUT/.test(e.target.tagName)&&(ee(),Ce[e.key]?(Se.add(e.key),e.preventDefault()):e.key===` `&&e.target.tagName!==`BUTTON`&&(e.preventDefault(),ie?ie():m.querySelector(`button:not(:disabled)`)?.click()))},Te=e=>Se.delete(e.key);r.domElement.addEventListener(`pointerdown`,ye),addEventListener(`pointermove`,be),addEventListener(`pointerup`,xe),addEventListener(`pointercancel`,xe),addEventListener(`keydown`,we),addEventListener(`keyup`,Te),addEventListener(`blur`,()=>Se.clear()),f.append(Yp(`p`,{class:`g3goal`},Yp(`b`,{},`할 일`),t.aim));let Ee=Yp(`button`,{class:`g3round`,"aria-label":`소리`,onclick:()=>{t.setMute(!t.mute()),ee(),Ee.innerHTML=t.mute()?Xp.off:Xp.on}});Ee.innerHTML=t.mute()?Xp.off:Xp.on,f.append(Yp(`div`,{class:`g3top`},Yp(`button`,{class:`g3round`,"aria-label":`마을로 나가기`,html:Xp.home,onclick:()=>t.leave()}),Ee,Yp(`button`,{class:`g3round g3read g3todo`,onclick:()=>t.showAim()},`할 일`),t.voice?Yp(`button`,{class:`g3round g3read`,"aria-pressed":String(t.reading()),onclick:e=>{t.setRead(!t.reading()),e.currentTarget.setAttribute(`aria-pressed`,String(t.reading())),t.reading()&&t.voice([...L.values()].pop()?.e.querySelector(`p`)?.textContent||``)}},`읽어 주기`):``));let De=new ss(30,1,.1,600),Oe=t=>{let s=r.getPixelRatio(),c=i.clientWidth,l=i.clientHeight,u=Math.min(260,c,l),d=a(t.x,t.z),f=t.mesh.rotation.y+.35,p=2.5*(t.zoom||1)+.6;A.visible=j.visible=D.visible=!1;let m=o.visible;t.all||(o.visible=!1);{let e=t.x+Math.sin(f)*p,n=t.z+Math.cos(f)*p;De.position.set(e,Math.max(d+.95,a(e,n)+.6,2*a((e+t.x)/2,(n+t.z)/2)-d+.5),n)}let h=r.toneMappingExposure;r.toneMappingExposure=h*1.3,De.lookAt(t.x,d+.48*(t.zoom||1),t.z),e.cam.view&&e.cam.clearViewOffset(),r.setViewport(0,0,u,u),r.setScissor(0,0,u,u),r.setScissorTest(!0),r.render(n,De);let g=document.createElement(`canvas`);return g.width=g.height=200,g.getContext(`2d`).drawImage(r.domElement,0,r.domElement.height-u*s,u*s,u*s,0,0,200,200),r.setScissorTest(!1),r.toneMappingExposure=h,r.setViewport(0,0,c,l),D.visible=A.visible=j.visible=!0,o.visible=m,g.toDataURL(`image/jpeg`,.86)},ke=null,z=0,Ae={goal:(e,t,n)=>{if(ke)return ke(e,t/n);let r=s.some(([e,t])=>Math.abs(k.x-e)<3.4&&t-k.z>0&&t-k.z<6.5),i=t/n<1;return{f:qp(k.x,a(k.x,k.z)+.7,k.z-(i?2:1.9)),d:i?23:17.5,p:r?1.02:.56,y:0,e:5}},step(e,n){_+=n;for(let e=de.length;e--;)de[e][0]<=_&&de.splice(e,1)[0][1]();let r=0,i=0;if(!v){for(let e of Se)r+=Ce[e][0],i+=Ce[e][1];if(ve&&_-(k.re||0)>.18){k.re=_;let e=pe(ve.clientX,ve.clientY);e&&Math.hypot(e[0]-k.x,e[1]-k.z)>.6&&ge(...e)}}let o=5.4*n,s=!1;if(r||i){k.way=[],k.then=null,k.aim=null;let e=Math.hypot(r,i),t=k.x+r/e*o,a=k.z+i/e*o;b(t,a)?(k.x=t,k.z=a,s=!0):b(t,k.z)?(k.x=t,s=!!r):b(k.x,a)&&(k.z=a,s=!!i),k.face=Jp(k.face,Math.atan2(r,i),Math.min(1,n*12))}else if(k.way.length&&!v){let e=o;for(s=!0;e>0&&k.way.length;){let[t,r]=k.way[0],i=Math.hypot(t-k.x,r-k.z);i>.02&&(k.face=Jp(k.face,Math.atan2(t-k.x,r-k.z),Math.min(1,n*12))),i<=e?(k.x=t,k.z=r,e-=i,k.way.shift()):(k.x+=(t-k.x)/i*e,k.z+=(r-k.z)/i*e,e=0)}if(!k.way.length){let e=k.then;k.then=null,e?.()}}for(let e of me){if(!e.rad)continue;let t=e.rad+.42,n=k.x-e.x,a=k.z-e.z,c=Math.hypot(n,a);if(c>=t)continue;let l=c>.01?n/c:1,u=c>.01?a/c:0,d=k.way[0]?k.way[0][0]-k.x:r,f=l*(k.way[0]?k.way[0][1]-k.z:i)-u*d>=0?1:-1,p=s?o*.8:0;for(let n of[f,-f,0]){let r=l*t-u*p*n,i=u*t+l*p*n,a=t/Math.hypot(r,i),o=e.x+r*a,s=e.z+i*a;if(b(o,s)){k.x=o,k.z=s;break}}s&&e.bump?.()}if(k.way.length){let e=k.way[0],t=Math.hypot(e[0]-k.x,e[1]-k.z);if(k.goal!==e||t<k.best-.05)k.goal=e,k.best=t,k.stuck=0;else if((k.stuck+=n)>.3){k.stuck=0,k.goal=null;let e=k.way[k.way.length-1];if(Math.hypot(e[0]-k.x,e[1]-k.z)<.9||++k.tries>5){let e=k.then;k.way=[],k.then=null,e?.()}else if(k.way=E([k.x,k.z],e),!k.way.length){let e=k.then;k.then=null,e?.()}}}if(z+=s?n:0,s&&z>.27&&(z=0,P.step()),k.v=td(k.v,+!!s,Math.min(1,n*10)),D.position.set(k.x,a(k.x,k.z)+Math.abs(Math.sin(e*11))*.13*k.v,k.z),D.rotation.y=k.face,D.pose(e,{tilt:Math.sin(e*11)*.07*k.v,l:.5+Math.sin(e*11)*.5*k.v,r:.5-Math.sin(e*11)*.5*k.v}),A.position.set(k.x,D.position.y+2.25+Math.sin(e*4)*.07,k.z),j.material.opacity=Math.max(0,j.material.opacity-n*1.6),M&&!t.mute()&&e-F>.3){F=e;let t=I[Ae.n=((Ae.n||0)+1)%I.length];t&&N(t/2,0,1.1,.016,`sine`)}Ae.each?.(e,n),le()},after(){let e=i.clientWidth,t=f.querySelector(`.g3goal`),n=f.querySelector(`.g3top`),r=()=>{i.getBoundingClientRect().top;let e=e=>{if(!e||!e.offsetHeight)return 0;let t=+getComputedStyle(e).zoom||1;return(e.offsetTop+e.offsetHeight)*t};return document.documentElement.matches(`.fs1,.fs2`)?Math.max(e(t),e(n))+8:0};for(let[e,t]of se){let[n,r,i]=he(e);t.e.style.visibility=i>1?`hidden`:``,t.e.style.transform=`translate(${n.toFixed(1)}px,${r.toFixed(1)}px) translate(-50%,-50%)`,t.e.classList.toggle(`on`,t.b.matches(`.scan,:hover,:focus-visible`))}for(let[t,n]of L){let[i,a,o]=he({x:t.x,z:t.z,up:t.top||2}),s=n.e.offsetWidth/2,c=n.e.offsetHeight,l=ed(i,s+8,e-s-8);n.e.style.visibility=o>1?`hidden`:``,n.e.style.transform=`translate(${(l-s).toFixed(1)}px,${Math.max(66,r(),a-c-14).toFixed(1)}px)`,n.e.style.setProperty(`--t`,ed(i-l+s,18,s*2-18)+`px`)}},end(){g=!1,de.length=0,f.remove(),n.remove(d),r.domElement.removeEventListener(`pointerdown`,ye),removeEventListener(`pointermove`,be),removeEventListener(`pointerup`,xe),removeEventListener(`pointercancel`,xe),removeEventListener(`keydown`,we),removeEventListener(`keyup`,Te),M?.close(),Ae.off?.()}};return{c:e,cb:t,game:Ae,root:d,ui:f,low:p,act:m,P:k,me:D,things:me,says:L,say:R,bubble:ne,hush:re,wait:ue,sfx:P,photo:Oe,path:E,walkTo:ge,reach:_e,screen:he,E:Yp,ICON:Xp,look:e=>{ke=e},get frozen(){return v},freeze:e=>{v=ae=e,e&&(k.way=[],ve=null)},block:e=>{h=e},get alive(){return g}}}var Qp=[[`귀가 쫑긋한 토끼`,0,.82,.4,[-1.7,8.4],`up`],[`귀가 쫑긋한 토끼`,0,.9,.46,[4.2,8.2],`up`],[`다 자란 고양이`,1,.42,.74,[7.2,9.6],`big`],[`다 자란 고양이`,1,.36,.84,[-5.2,7.6],`big`],[`귀가 늘어진 토끼`,0,.12,.46,[-10.3,-5.9],`lop`],[`귀가 늘어진 토끼`,0,.18,.36,[9.7,-7.8],`lop`],[`새끼 고양이`,1,.38,.14,[-10.4,-.9],`small`],[`새끼 고양이`,1,.3,.2,[10.6,-1.8],`small`]],$p=(e,t)=>e.reduce((e,n)=>{let r=Qp[n.i],i=Math.hypot(r[2]-t[2],r[3]-t[3]);return i<e[0]?[i,n]:e},[9,null])[1];function em(e){let{c:t,cb:n,game:r,root:i,P:a,say:o,bubble:s,hush:c,wait:l,sfx:u,things:d,E:f,low:p,act:m,ICON:h}=e,{ground:g,PROP:_,hero:v}=t,y=[[-2.75,14.3],[2.75,14.3]],b={x:0,z:10.9,face:.1,top:2.7,r:2,up:1},x=[`토끼`,`고양이`],S=[],C=`talk`,w=0,T=!1,E=null,D=!1,O=e=>(e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e);e.block([[...y[0],2.35],[...y[1],2.35],[b.x,b.z,1.05],...t.kids.map(e=>[e.position.x,e.position.z,.95]),[y[0][0],y[0][1]-2.3,.7],[y[1][0],y[1][1]-2.3,.7]]),y.forEach(([e,t],n)=>{for(let n=0;n<18;n++){let r=n/18*6.283,a=e+Math.sin(r)*2.05,o=t+Math.cos(r)*2.05,s=Y(Q(`#f3e3c4`,[0,.3,0],[.13,.66,.1],.04),Q(`#e2cba0`,[0,.36,0],[.74,.09,.06],.03));s.position.set(a,g(a,o),o),s.rotation.y=r,i.add(O(s))}let r=_.sign(x[n]+` 마당`,1.5);r.position.set(e,g(e,t-2.3),t-2.3),i.add(O(r))}),[[-3.8,15],[-1.8,15.3]].forEach(([e,t])=>{let n=Y(X(`#ef8b3a`,[0,.1,0],[.09,.09,.3]),X(`#6fa04a`,[0,.13,-.32],[.1,.07,.12]));n.position.set(e,g(e,t),t),n.rotation.y=e,i.add(O(n))}),[[`#d9738a`,1.7,15.3],[`#6fa7c9`,4,14.9]].forEach(([e,t,n])=>i.add(O(X(e,[t,g(t,n)+.2,n],.22))));let k=Qp.map((e,t)=>{let n=O(e[1]?_.cat(e[5]===`small`?.33:.56):_.rabbit(e[5]===`lop`,[`#f4ead9`,`#d8c3a5`,``,``,`#c99b70`,`#e6d3bb`][t],e[5]===`lop`?.82:.86)),r={i:t,d:e,mesh:n,x:e[4][0],z:e[4][1],home:e[4],face:t,way:[],hop:0,top:e[5]===`small`?1:1.5,up:.45,zoom:e[5]===`small`?.62:1,r:1.7,rad:e[5]===`small`?.36:.52,nap:t*.7};return n.position.set(r.x,g(r.x,r.z),r.z),i.add(n),r.label=()=>C===`check`?`이 동물 살펴보기`:`${{up:`귀가 쫑긋한`,lop:`귀가 늘어진`,big:`몸집이 큰`,small:`아주 작은`}[e[5]]} 동물 찍기`,Object.defineProperty(r,"on",{get:()=>C===`find`||C===`check`}),r.touch=()=>I(r),r.bump=()=>{!r.jump&&C===`find`&&(r.jump=.45,u.pop())},d.push(r),r});b.label=`모아에게 말 걸기`,Object.defineProperty(b,"on",{get:()=>C===`find`,configurable:!0}),b.touch=()=>ee(),d.push(b);let A=[`“마음 쉼터 앞에서 귀가 축 늘어진 토끼를 봤어!”`,`“아주 작은 새끼 고양이가 연못 옆을 돌아다니던데?”`,`“정자 근처 토끼는 귀가 아래로 처져 있었어.”`];t.kids.forEach((e,t)=>d.push({x:e.position.x,z:e.position.z,top:1.9,r:1.7,rad:.5,up:.8,label:`아이에게 묻기`,get on(){return C===`find`},touch(){if(C===`find`){let e=this;u.pop(),s(e,[f(`p`,{},A[t])]),l(5).then(()=>c(e))}}}));let j=(e,t,n,r=3.4,i)=>new Promise(a=>{e.way=[...i?[i]:[],[t,n]],e.v=r,e.ok=a}),M=()=>{p.replaceChildren(...[0,1,2,3].map(e=>{let t=S[e];return t?f(`button`,{class:`g3pic`,"aria-label":`${x[t.y]} 사진 빼기`,onclick:()=>{C===`find`&&(S.splice(e,1),u.pop(),M())}},f(`img`,{src:t.img,alt:Qp[t.i][0]}),f(`span`,{},x[t.y])):f(`div`,{class:`g3pic none`},f(`span`,{},`빈 필름`))})),p.classList.toggle(`lock`,C!==`find`)},N=null,P=e=>{N!==e&&(N=e,m.replaceChildren(...e?e===b?[f(`button`,{class:`g3do`,onclick:ee},`모아에게 말 걸기`)]:[f(`button`,{class:`g3do`,html:h.cam+`<b>찰칵</b>`,onclick:()=>F(e)})]:[]))},F=t=>{if(C!==`find`||E)return;if(S.length===4){u.hmm(),s(a,[f(`p`,{},`필름이 없어요. 아래 사진을 눌러 한 장 빼요.`)]),l(3).then(()=>c(a));return}e.freeze(!0),u.snap(),t.face=Math.atan2(a.x-t.x,a.z-t.z)-.1,t.mesh.rotation.y=t.face,a.top=2.1,E=e.photo(t);let n=f(`div`,{class:`g3flash`});e.ui.append(n),setTimeout(()=>n.remove(),500);let r=f(`div`,{class:`g3shot`,role:`dialog`,"aria-label":`이 동물은 무엇일까요?`},f(`img`,{src:E,alt:`방금 찍은 사진`}),f(`p`,{},`모아에게 뭐라고 알려 줄까요?`),f(`div`,{},x.map((n,i)=>f(`button`,{class:`g3pick`,onclick:()=>{S.push({i:t.i,y:i,img:E}),E=null,r.remove(),e.freeze(!1),u.good(),M(),S.length===4&&(s(a,[f(`p`,{},`필름을 다 썼어요. 모아에게 돌아가요!`)]),l(4).then(()=>c(a)))}},n))));e.ui.append(r),r.querySelector(`button`).focus({preventScroll:!0})},I=e=>{C===`find`?(P(e),F(e)):C===`check`&&ne(e)},ee=async()=>{C===`find`&&(S.length?await o(b,S.length<4?`사진 ${S.length}장이네요. 이것만 보고 동물들을 데려다줄까요?`:`사진 네 장, 잘 배울게요! 동물들을 데려다줄까요?`,{pick:[[`응, 해 봐!`,1],[`조금 더 찍을래`,0]]})&&te():await o(b,`아직 사진이 없어요. 동물 가까이 가서 찰칵 찍어 주세요!`))},L=(e,t)=>({f:{x:0,y:g(0,12.4)+(t<1?.9:1),z:t<1?11:12.2},d:Math.max(23,5.1/(.2493*t)),p:.56,y:0,e:3}),te=async()=>{C=`sort`,M(),P(null),w++,n.did(w>1?3:1),e.freeze(!0),e.look(L),a.x=4.9,a.z=11.5,a.face=-.6,w>1&&c(),s(b,[f(`p`,{},`얘들아, 모여라!`)]),k.forEach((e,t)=>{e.x=(t<4?-1:1)*(4+t%4*.9),e.z=8.2+t%2*.7,j(e,-3.6+t*1.03,8.75+t%2*.5,3.6)});let t=f(`button`,{class:`g3do g3quick`,onclick:()=>{T=!0,t.remove()}},`빨리 보기`);m.replaceChildren(t),await l(2.2);let r=[0,0];for(let e of k){let t=$p(S,e.d);e.said=t,e.pen=t.y,b.look=e,s(b,[f(`img`,{src:t.img,alt:``}),f(`p`,{},`이 사진이랑 닮았네. ${x[t.y]}!`)],`think`),u.pop();let n=e.x<0?-1:1;await j(e,n*1.75,10.1,5),await l(T?.15:.9);let i=r[t.y]++,a=i?1.15:0,o=i*1.05;j(e,y[t.y][0]+Math.sin(o)*a,y[t.y][1]+Math.cos(o)*a,6,(t.y?1:-1)===n?null:[n*1.4,12.3]),await l(T?.3:1)}c(),t.remove(),b.look=null,await l(.9);let i=k.filter(e=>e.pen!==e.d[1]);if(n.log(S.map(e=>Qp[e.i][0]).join(`, `)+` 사진으로 가르쳤고,`,i.length),!i.length)return ie();k.forEach(e=>{e.found=!1}),u.hmm(),await o(b,`다 데려다줬어요! 그런데 뭔가 이상하지 않아요?`),await o(b,`엉뚱한 마당에 간 친구를 찾아 눌러 주세요.`),C=`check`,m.replaceChildren(),e.freeze(!1),e.look(null),e.look(L)},ne=async e=>{if(e.found||C!==`check`)return;if(e.pen===e.d[1]){u.pop(),s(e,[f(`p`,{},`여기가 우리 집 맞아요.`)]),l(2).then(()=>c(e));return}if(e.found=!0,C=`tell`,u.good(),await o(e,`저는 ${x[e.d[1]]}예요! 모아는 이 사진이랑 제가 제일 닮았대요.`.replace(`토끼예요`,`토끼예요`),{img:e.said.img}),e.jump=1,C=`check`,k.filter(e=>e.pen!==e.d[1]&&!e.found).length)return;C=`tell`;let t=[...new Set(k.filter(e=>e.pen!==e.d[1]).map(e=>e.d[0]))],n=S.some(e=>e.y!==Qp[e.i][1]);await o(b,`미안해요. 저는 찍어 준 사진밖에 몰라요.`),await o(b,n?`사진에 적힌 이름도 다시 봐 줄래요? 저는 적힌 대로 믿어요.`:`${t[0]}처럼 생긴 친구를 사진에서 본 적이 없어요.`),await o(b,`비슷한 사진은 빼고, 아직 없는 모습을 찾아 주세요!`),re()},re=()=>{k.forEach(e=>{e.x=e.home[0],e.z=e.home[1],e.way=[],e.found=!1}),T=!1,e.look(null),a.x=1.3,a.z=11.9,C=`find`,M(),e.freeze(!1)},ie=async()=>{C=`win`,D=!0,t.light(1),u.win(),k.forEach(e=>{e.jump=6}),e.bubble(b,[f(`p`,{},`모두 제집을 찾았어요!`)]),await l(3.4),await o(b,`네 가지 모습이 골고루 있어서 알아볼 수 있었어요. 고마워요!`),n.did(2),n.finish(S.map(e=>[e.img,Qp[e.i][0]]))};r.each=(e,t)=>{for(let n of k){if(!n.way.length&&C===`find`&&!E&&N!==n&&a.aim!==n&&e>n.nap){n.nap=e+2.5+n.i*37%5*.6;let t=e*1.7+n.i*2;n.way=[[n.home[0]+Math.cos(t)*.7,n.home[1]+Math.sin(t)*.5]],n.v=1.5}a.aim===n&&C===`find`&&(n.way=[]);let r=!1;if(n.way.length){let[e,i]=n.way[0],o=Math.hypot(e-n.x,i-n.z),s=n.v*t;if(r=!0,n.face=Jp(n.face,Math.atan2(e-n.x,i-n.z),Math.min(1,t*9)),o<=s){if(n.x=e,n.z=i,n.way.shift(),!n.way.length){let e=n.ok;n.ok=null,e?.()}}else C===`find`&&Math.hypot(n.x+(e-n.x)/o*s-a.x,n.z+(i-n.z)/o*s-a.z)<n.rad+.43&&Math.hypot(e-a.x,i-a.z)<Math.hypot(n.x-a.x,n.z-a.z)?n.way=[]:(n.x+=(e-n.x)/o*s,n.z+=(i-n.z)/o*s)}else(C===`sort`||C===`check`||C===`win`)&&(n.face=Jp(n.face,.1*(n.i-4),Math.min(1,t*4)));n.jump=Math.max(0,(n.jump||0)-t),n.mesh.position.set(n.x,g(n.x,n.z)+(r||n.jump?Math.abs(Math.sin(e*(n.d[1]?9:7)+n.i))*(n.d[1]?.1:.28)*(r?1:1.5):0),n.z),n.mesh.rotation.y=n.face,n.mesh.pose?.(e*.7+n.i,{tilt:Math.sin(e*.7+n.i)*.1,blink:(e+n.i)%4<.14?.1:1})}let n=b.look?Math.atan2(b.look.x-b.x,b.look.z-b.z)*.55:Math.hypot(a.x-b.x,a.z-b.z)<6?Math.atan2(a.x-b.x,a.z-b.z):.1;b.face=Jp(b.face,n,Math.min(1,t*5)),v.position.set(b.x,g(b.x,b.z)+.02,b.z),v.rotation.y=b.face;let r=ae(b);if(v.pose(e*.55,{tilt:b.look?.3:.14,bob:.4,mouth:r?`open`:`smile`,...D||r?{r:2.45+Math.sin(e*5)*.16,re:.35}:{}}),C===`find`&&!E){let e=null,t=2.5;for(let n of[...k,b]){let r=Math.hypot(n.x-a.x,n.z-a.z)-(n===b?.5:0);r<t&&(t=r,e=n)}P(e)}else N&&(N=null,C!==`sort`&&m.replaceChildren())};let ae=t=>e.says.has(t);d.filter(e=>e.rad).forEach((e,t)=>{e.id=t}),r.api={solid:d.filter(e=>e.rad),go:(t,n)=>e.walkTo(t,n),pets:k,M:b,get album(){return S},get phase(){return C},reach:t=>e.reach(t<0?b:k[t]),at:t=>e.screen(t<0?b:k[t]),P:a},M(),(async()=>{await l(.9),await o(b,`큰일 났어요! 울타리 문이 열려서 토끼와 고양이가 다 나갔어요.`),await o(b,`그런데 저는 토끼와 고양이를 한 번도 본 적이 없어요.`),await o(b,`사진기를 드릴게요. 필름은 네 장! 찍어서 저에게 가르쳐 주세요.`),n.did(0),C=`find`,M(),s(a,[f(`p`,{},n.list?.()?`번호 단추를 눌러요. 다가가서 사진을 찍어요.`:`땅을 누르거나 방향키로 걸어요. 동물을 누르면 다가가서 찍어요.`)]),a.top=2.1,l(6).then(()=>c(a))})()}var tm={rabbits:em,...rf,...xf,...Bf,...Kf,...hp,...Kp},nm=(e=0,t=0,n=0)=>new G(e,t,n),rm=(e,t,n)=>{let r=ed((n-e)/(t-e));return r*r*(3-2*r)},im=e=>new K(e),am=!1,om=!0,sm=()=>am||document.documentElement.classList.contains(`calm`)||matchMedia(`(prefers-reduced-motion:reduce)`).matches,cm={learn:[-9.2,5,.22,`learn`],post:[0,5.8,0,`post`],art:[9.2,5,-.22,`art`],secret:[-5.4,-2.2,.2,`secret`],study:[6.2,-2.6,-.16,`study`],rest:[-9.4,-9.6,.25,`rest`],plaza:[6.6,-11,0,`plaza`]},lm={south:[0,13.5],post:[-.9,9.7],a:[-4.6,9.2],learn:[-8.4,8.8],b:[-4.5,5],secret:[-4.9,.9],hub:[0,1.4],study:[5.9,1],e:[4.6,5],d:[4.4,9.2],art:[8.4,8.8],k:[.5,-3.8],l:[-3.6,-5.8],rest:[-8.2,-6.2],m:[3.4,-6.6],plaza:[6.5,-7.6]},um=`south-post post-a a-learn a-b b-secret secret-hub hub-study study-e e-d d-post d-art hub-k k-l l-rest k-m m-plaza`.split(` `).map(e=>e.split(`-`)),dm=(e,t)=>{let n=[[e]],r=new Set([e]);for(;n.length;){let e=n.shift(),i=e[e.length-1];if(i===t)return e;for(let[t,a]of um)for(let[o,s]of[[t,a],[a,t]])o===i&&!r.has(s)&&(r.add(s),n.push([...e,s]))}return[t]},fm=(e,t)=>nd(e*12.99+t*78.23),pm=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return td(td(fm(n,r),fm(n+1,r),o),td(fm(n,r+1),fm(n+1,r+1),o),s)},mm=(e,t)=>pm(e,t)*.55+pm(e*2.1+5,t*2.1)*.3+pm(e*4.3,t*4.3+9)*.15,hm=(e,t,[n,r],[i,a])=>{let o=i-n,s=a-r,c=ed(((e-n)*o+(t-r)*s)/(o*o+s*s));return Math.hypot(e-n-o*c,t-r-s*c)},gm=(e,t)=>Math.min(...um.map(([n,r])=>hm(e,t,lm[n],lm[r])))+(mm(e*.9,t*.9)-.5)*.7,_m=[-13.4,-3.6],vm=(e,t)=>Math.hypot((e-_m[0])/3,(t-_m[1])/2.1),ym=(e,t)=>{let n=Math.hypot(e*.92,t+1);return 3*rm(4,-11,t)+1.5*Math.exp(-((e-6.6)**2+(t+11)**2)/26)+(mm(e*.22,t*.22)-.5)*1.1+rm(15,34,n)*rm(12,-6,t)*(1+mm(e*.12+3,t*.12)*5)-rm(12,30,t)*3},bm=Object.values(cm).map(([e,t])=>[e,t,ym(e,t)]),xm=(e,t)=>{let n=ym(e,t);n=td(ym(..._m),n,rm(1.05,1.7,vm(e,t)));for(let[r,i,a]of bm)n=td(a,n,rm(2.7,4.6,Math.hypot(e-r,t-i)));return n-.5*(1-rm(.75,1.05,vm(e,t)))},Sm=(e,t,n)=>{let r=e.clone();if(!r.index){let e=r.attributes.position.count;r.setIndex([...Array(e).keys()])}for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&e!==`color`&&r.deleteAttribute(e);if(r.morphAttributes={},r.applyMatrix4(t),n||!r.attributes.color){n&&n.getHexString()===`fdf1da`&&(n=im(`#ffeecb`));let e=r.attributes.position.count,t=new Float32Array(e*3);for(let r=0;r<e;r++)t.set([n.r,n.g,n.b],r*3);r.setAttribute(`color`,new Yn(t,3))}return r};function Cm(e){let t=[],n=[],r=[];return e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh)return;let i=e.material.emissiveIntensity&&e.material.emissive.getHex()?n:e.material.transparent?r:t;if(e.isInstancedMesh){let t=new Mt;for(let n=0;n<e.count;n++)e.getMatrixAt(n,t),i.push(Sm(e.geometry,t.clone().premultiply(e.matrixWorld),e.material.color))}else i.push(Sm(e.geometry,e.matrixWorld,e.material.color))}),{solid:t,lit:n,clear:r}}var wm=(e,t,n=!0)=>{let r=new $r(Td(e),t);return r.castShadow=n,r.receiveShadow=!0,r},Tm={value:0},Em=(e,t)=>(e.onBeforeCompile=e=>{e.uniforms.uW=Tm,e.vertexShader=`uniform float uW;attribute float aS;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 wp=transformed;
#ifdef USE_INSTANCING
wp=(instanceMatrix*vec4(transformed,1.)).xyz;
#endif
float ww=sin(uW*1.3+wp.x*.55+wp.z*.4)+.4*sin(uW*3.1+wp.x*2.+wp.z);transformed.x+=ww*aS;transformed.z+=ww*aS*.45;`),t&&(e.vertexShader=`varying vec3 vL;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vL=(modelMatrix*vec4(transformed,1.)).xyz;
#ifdef USE_INSTANCING
vL=(instanceMatrix*vec4(transformed,1.)).xyz;
#endif`),e.fragmentShader=`varying vec3 vL;float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
float q1=n3(vL*9.),q2=n3(vL*21.);diffuseColor.rgb*=.72+.36*smoothstep(.3,.62,q1)+.22*smoothstep(.45,.8,q2);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(normal+.55*(vec3(n3(vL*13.),n3(vL*13.+7.),n3(vL*13.+19.))-.5));`))},e),Dm=(e,t)=>{let n=e.attributes.position,r=new Float32Array(n.count);for(let e=0;e<n.count;e++)r[e]=t(n.getY(e));return e.setAttribute(`aS`,new Yn(r,1)),e},Om=[[`#4f7d3c`,`#b4d06f`],[`#3f7048`,`#8fbf74`],[`#5f8a3a`,`#cddc7c`],[`#c96f35`,`#f4c163`],[`#cf7f8d`,`#fbd6d4`],[`#4a7a58`,`#a8cf8e`]];function km(e,t){let n=[],[r,i]=Om[t].map(im),a=(e,t,n,r,i=1)=>new Mt().compose(nm(e,t,n),new ct,nm(r,r*i,r)),o=new ji(.1,.2,1.5,9,3);{let t=o.attributes.position;for(let n=0;n<t.count;n++)t.setX(n,t.getX(n)+Math.sin(t.getY(n)*2+e)*.07)}n.push(Sm(o,a(0,.7,0,1),im(`#7d5f43`)));for(let t=0;t<8;t++){let o=t*2.4+e,s=t/7,c=t===7?0:(.72-s*.34)*(.8+nd(t+e*7)*.4),l=.62-s*.16+nd(t*3+e)*.12,u=1.45+s*1.35,d=(()=>{let e=new Za(1,3);return e.deleteAttribute(`normal`),e.deleteAttribute(`uv`),Dd(e,.001)})(),f=d.attributes.position,p=new Float32Array(f.count*3),m=nm(),h=new K;for(let n=0;n<f.count;n++){m.fromBufferAttribute(f,n);let a=Math.sin(m.x*7+t)*Math.sin(m.y*8+e)*Math.sin(m.z*7.5)+.5*Math.sin(m.x*15+m.z*13+t)*Math.sin(m.y*14);m.multiplyScalar(1+a*.1),f.setXYZ(n,m.x,m.y,m.z),h.copy(r).lerp(i,ed(.18+s*.3+m.y*.38+a*.3)),p.set([h.r,h.g,h.b],n*3)}d.setAttribute(`color`,new Yn(p,3)),d.computeVertexNormals(),n.push(Sm(d,a(Math.cos(o)*c,u,Math.sin(o)*c,l,.86)))}return Dm(Td(n),e=>Math.max(0,e-.8)*.022)}var Am=(e,t,n,r)=>{let i=new di(e,t,n.length),a=new on;return n.forEach(([e,t,n,r,o=0,s],c)=>{a.position.set(e,t,n),a.scale.setScalar(r),a.rotation.y=o,a.updateMatrix(),i.setMatrixAt(c,a.matrix),s&&i.setColorAt(c,im(s))}),i.castShadow=!!r,i.receiveShadow=!0,i},jm=(()=>{let e;return()=>{if(e)return e;let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);return r.addColorStop(0,`rgba(255,225,160,1)`),r.addColorStop(.35,`rgba(255,190,95,.42)`),r.addColorStop(1,`rgba(255,170,70,0)`),n.fillStyle=r,n.fillRect(0,0,64,64),e=new wi(t),e.colorSpace=Fe,e}})(),Mm={rest:-.5,plaza:-.55,secret:.3,study:.12,learn:.1,art:-.1},Nm={rest:.3,plaza:.34,secret:.26,study:.24};function Pm({onPick:e,onArrive:t}={}){let n=new Xu({antialias:!0,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.toneMapping=4,n.toneMappingExposure=1.14;let r=Math.min(devicePixelRatio||1,1.75),i=new gn,a=new ss(28,1.6,1,220),o=wd(`#8fc3dc`,`#f4efdc`,`#ffffff`);i.add(o),i.fog=new hn(`#e6ecdf`,48,120);let s=new us(`#fff1d6`,3),c=new Yo(`#d5ebf5`,`#8d9b62`,1.5),l=new us(`#cfe0ff`,.5);l.position.set(12,8,14),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:90}),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,s.shadow.radius=3,i.add(s,s.target,c,l);let u=new _o({vertexColors:!0,roughness:.85}),d=Em(new _o({vertexColors:!0,roughness:.9}),!0);{let e=new $a(76,64,240,200);e.rotateX(-Math.PI/2),e.translate(0,0,-9);let t=e.attributes.position,n=new Float32Array(t.count*3),r=im(`#6f9a44`),a=im(`#a3bd55`),o=im(`#557f3d`),s=im(`#d9b983`),c=im(`#bf9a66`),l=im(`#a99873`),d=new K;for(let e=0;e<t.count;e++){let i=t.getX(e),u=t.getZ(e),f=mm(i*.5,u*.5),p=mm(i*2.3,u*2.3);if(t.setY(e,xm(i,u)),d.copy(r).lerp(a,rm(.35,.7,f)).lerp(o,rm(.55,.8,p)*.45),Math.abs(i)<17&&u>-14&&u<16){let e=1-rm(.55,.95,gm(i,u));e>0&&d.lerp(c.clone().lerp(s,rm(.3,.6,p)),e)}let m=vm(i,u);d.lerp(l,1-rm(1.02,1.25,m)),n.set([d.r,d.g,d.b],e*3)}e.setAttribute(`color`,new Yn(n,3)),e.computeVertexNormals();let f=new $r(e,u);f.receiveShadow=!0,i.add(f);let p=new $a(200,70,60,24);p.rotateX(-Math.PI/2),p.translate(0,0,57.8);let m=p.attributes.position;for(let e=0;e<m.count;e++)m.setY(e,xm(ed(m.getX(e),-37,37),m.getZ(e))-.02);p.computeVertexNormals(),i.add(new $r(p,new _o({color:`#85a34b`,roughness:1})))}let f=new $r(new Ai(1,48),new ho({uniforms:{t:Tm,a:{value:im(`#8fc7d6`)},b:{value:im(`#4f8fa3`)},s:{value:im(`#ffffff`)}},vertexShader:`varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float t;uniform vec3 a,b,s;void main(){float w=sin(u.y*26.+sin(u.x*7.+t*.7)*1.8+t*1.1)*.5+.5;float k=smoothstep(.86,1.,w)*smoothstep(1.,.5,length(u));vec3 c=mix(a,b,smoothstep(-.9,.8,u.y+.15*sin(u.x*4.+t*.4)));gl_FragColor=vec4(mix(c,s,k*.5),1.);
#include <colorspace_fragment>
}`}));f.rotation.x=-Math.PI/2,f.scale.set(3.3,2.35,1),f.position.set(_m[0],xm(..._m)+.34,_m[1]),i.add(f);let p=[],m=[],h={},g={},_=[],v=[];for(let[e,[t,n,r]]of Object.entries(cm)){let a=xm(t,n),o=vd[e](),s=e===`plaza`?1.35:1.5;o.scale.setScalar(s),o.position.set(t,a-.03,n),o.rotation.y=r;let c=Cm(o);p.push(...c.solid),m.push(...c.clear);let l=new _o({color:`#f5e2ae`,emissive:`#ffb84a`,emissiveIntensity:0,roughness:.4});c.lit.length&&i.add(wm(c.lit,l,!1)),h[e]={m:l,hs:[],on:0},{post:[[.58,.85,1.3]],learn:[[-.6,.8,1],[.6,.8,1]],art:[[-.8,.9,1.1],[.8,.9,1.1]],secret:[[0,.7,1.1]],study:[[0,1.1,1.2]],rest:[[.7,.5,.6]],plaza:[[0,1.2,0]]}[e].forEach(o=>{let c=new Pr(new br({map:jm(),transparent:!0,opacity:0,depthWrite:!1,blending:2}));c.position.set(...o).multiplyScalar(s).applyAxisAngle(nm(0,1,0),r).add(nm(t,a,n)),c.scale.setScalar(e===`learn`||e===`plaza`?5:3.4),i.add(c),h[e].hs.push(c)}),g[e]=nm(t,a+(e===`plaza`?4.7:e===`rest`?4.2:4.6),n);let u=new $r(new Oi(5,5,4.2),new Vr);u.position.set(t,a+2,n),u.userData.k=e,u.updateMatrixWorld(),_.push(u)}let y=(e,t,n)=>{let r=new Za(1,1),i=r.attributes.position,a=e*9+t*4;for(let e=0;e<i.count;e++){let t=1+(nd(Math.round(i.getX(e)*40)+Math.round(i.getY(e)*40)*3+Math.round(i.getZ(e)*40)*7+a)-.5)*.24;i.setXYZ(e,i.getX(e)*t,i.getY(e)*t*.7,i.getZ(e)*t)}return r.computeVertexNormals(),Sm(r,new Mt().compose(nm(e,xm(e,t)+n*.3,t),new ct().setFromAxisAngle(nm(0,1,0),a),nm(n,n,n)),im(`#a69d8b`).lerp(im(`#d3c9b2`),nd(a+2)))};for(let[e,[t,n]]of Object.entries(cm))for(let e=0;e<34;e++){let r=Math.PI+e/33*Math.PI+(nd(e)-.5)*.05,i=3.7,a=t+Math.cos(r)*i,o=n+Math.sin(r)*i*.86;gm(a,o)<1.1||(p.push(y(a,o,.24+nd(e*3+t)*.12)),e%2&&p.push((e=>(e.translate(0,.24,0),e))(y(a+.1,o,.19))))}for(let e=0;e<40;e++){let t=e/40*6.283,n=1.1+nd(e)*.09;p.push(y(_m[0]+Math.cos(t)*3*n,_m[1]+Math.sin(t)*2.1*n,.16+nd(e+5)*.2))}[[-4.3,9],[4.7,9],[-6.2,7.4],[6.3,7.4],[-2.4,2.6],[2.7,2.8],[-1.2,-4.6],[-5.6,-7.3],[4.6,-8.4],[1.9,-2]].forEach(([e,t])=>{let n=xm(e,t),r=Y(Z(`#6a5138`,[0,.75,0],.06,1.5),Q(`#6a5138`,[0,1.55,0],[.34,.06,.34],.02),Q(`#5b4631`,[0,1.98,0],[.44,.08,.44],.03));r.position.set(e,n,t),p.push(...Cm(r).solid);let a=new $r(new Oi(.26,.36,.26),new _o({color:`#f7e7bd`,emissive:`#ffb84a`,emissiveIntensity:0}));a.position.set(e,n+1.76,t);let o=new Pr(new br({map:jm(),transparent:!0,opacity:0,depthWrite:!1,blending:2}));o.position.copy(a.position),o.scale.setScalar(2.4),i.add(a,o),v.push([a,o])}),[[-1.9,3.4,.5],[2.2,-4.9,-.5],[-10.6,-3.4,1.4]].forEach(([e,t,n])=>{let r=Y(Q(J.wood,[0,.45,0],[1.3,.1,.45],.03),Q(`#8a5f3b`,[-.5,.2,0],[.1,.42,.36],.02),Q(`#8a5f3b`,[.5,.2,0],[.1,.42,.36],.02));r.position.set(e,xm(e,t),t),r.rotation.y=n,p.push(...Cm(r).solid)});let b=[[-4.3,9],[4.7,9],[-6.2,7.4],[6.3,7.4],[-2.4,2.6],[2.7,2.8],[-1.2,-4.6],[-5.6,-7.3],[4.6,-8.4],[1.9,-2]].map(e=>[...e,.5]).concat([[-1.9,3.4,1],[2.2,-4.9,1],[-10.6,-3.4,.9]]);i.add(wm(p,u)),m.length&&i.add(wm(m,new _o({vertexColors:!0,transparent:!0,opacity:.42,roughness:.1,depthWrite:!1}),!1));let x=(e,t)=>Object.entries(cm).some(([n,[r,i]])=>Math.abs(e-r)<(n===`rest`?3.3:2.7)&&Math.abs(t-i)<2.5),S=(e,t,n)=>gm(e,t)>n&&vm(e,t)>1.35&&Object.values(cm).every(([r,i])=>Math.hypot(e-r,t-i)>3.4+n*.4&&!(Math.abs(e-r)<4.4&&t>i&&t<i+7))&&!(t>9.5&&Math.abs(e)<9),C=Om.map(()=>[]);for(let e=0,t=0;e<900&&t<78;e++){let n=e%3==0,r=(nd(e)-.5)*(n?60:33),i=n?-12-nd(e+50)*22:-15+nd(e+50)*27;S(r,i,1.7)&&!C.flat().some(e=>Math.hypot(e[0]-r,e[2]-i)<2.3)&&(i>-1&&Math.abs(r)<12.5&&i<8||(C[nd(e+7)<.9?[0,1,2,5][t%4]:[3,4][t%2]].push([r,xm(r,i)-.08,i,(i>0?.62:.85)+nd(e+9)*.45,nd(e)*6]),t++))}C.forEach((e,t)=>{e.length&&i.add(Am(km(t*3+1,t),d,e,!0))});let w=(()=>{let e=[];for(let t=0;t<5;t++){let n=t*1.26,r=new ur;r.setAttribute(`position`,new Qn([-.035,0,0,.035,0,0,Math.cos(n)*.09,.26+nd(t)*.1,Math.sin(n)*.09],3)),r.setAttribute(`normal`,new Qn([0,1,0,0,1,0,0,1,0],3)),r.rotateY(n),r.setAttribute(`color`,new Qn([1,1,1,1,1,1,1.5,1.5,1.25],3)),r.setIndex([0,1,2,2,1,0]),e.push(r)}return Dm(Td(e),e=>e*.16)})(),T=[],E=[];for(let e=0;e<9e3;e++){let t=(nd(e*1.7)-.5)*38,n=-16+nd(e*2.3+1)*31;gm(t,n)<.8||vm(t,n)<1.12||x(t,n)||mm(t*.5,n*.5)>.47&&T.push([t,xm(t,n)-.02,n,.5+nd(e)*.7,e,[`#86a94f`,`#9cbb58`,`#7a9f49`,`#adc261`][e%4]])}let D=Em(new yo({vertexColors:!0}));i.add(Am(w,D,T));let O=Dm(Td([Sm(new ji(.012,.016,.3,4),new Mt().makeTranslation(0,.15,0),im(`#5e8c3f`)),...[0,1,2,3,4].map(e=>Sm(new Za(1,0),new Mt().compose(nm(Math.cos(e*1.257)*.06,.32,Math.sin(e*1.257)*.06),new ct,nm(.052,.03,.052)),im(`#ffffff`))),Sm(new Za(.036,0),new Mt().makeTranslation(0,.345,0),im(`#ffd257`))]),e=>e*.1);for(let e=0;e<2600;e++){let t=(nd(e*3.1+7)-.5)*32,n=-13+nd(e*1.9+3)*26;gm(t,n)<.85||vm(t,n)<1.2||x(t,n)||mm(t*.8+20,n*.8)<.56||E.push([t,xm(t,n),n,.9+nd(e)*.7,e,[`#ffffff`,`#ffd7da`,`#ffe28a`,`#e8b6e0`,`#ffb59a`][Math.floor(mm(t*.4,n*.4+30)*9)%5]])}i.add(Am(O,D,E));let k=[[-42,13,`#86a98a`,1],[-60,19,`#93b3b4`,2],[-80,26,`#a9c4d0`,3]].map(([e,t,n,r])=>{let a=[],o=[];for(let n=0;n<=90;n++){let i=(n/90-.5)*190,s=t*(.25+.75*mm(n*.085+r*13,r));a.push(i,-8,e,i,s,e-4),n<90&&o.push(n*2,n*2+2,n*2+1,n*2+1,n*2+2,n*2+3)}let s=new ur;s.setAttribute(`position`,new Qn(a,3)),s.setIndex(o);let c=new $r(s,new Vr({color:n,fog:!1,side:2}));return i.add(c),[c,im(n)]}),A=Array.from({length:6},(e,t)=>{let n=Cm(bd(t)),r=new $r(Td([...n.solid,...n.lit]),new Vr({color:`#fff`,transparent:!0,opacity:.82,fog:!1}));return r.position.set(-40+t*16,17+nd(t)*7,-50),r.scale.setScalar(3+nd(t)*2),i.add(r),r}),j=new _o({color:`#ffedc0`,roughness:.55,emissive:`#5a4018`,emissiveIntensity:.35}),M=dd(),N=[pd(0),pd(1),pd(2)],P=fd();M.traverse(e=>{e.isMesh&&e.material.color?.getHexString()===`fff3cf`&&(e.material=j)}),M.scale.setScalar(.72),i.add(M),[[-7,9.6,.5],[2.9,3.6,-.5],[5.1,-7,.4]].forEach(([e,t,n],r)=>{N[r].scale.setScalar(.68),N[r].position.set(e,xm(e,t),t),N[r].rotation.y=n,i.add(N[r])}),P.scale.setScalar(.5),P.position.set(2.2,xm(2.2,9),9),P.rotation.y=-.4,i.add(P);let F=[0,1,2,3].map(e=>{let t=pd(e);return t.scale.setScalar(.82),t.visible=!1,i.add(t),t}),I=[2.6,12.4],ee=(()=>{let e=xm(...I),t=new sn,n=(t,n)=>xm(I[0]+t,I[1]+n)-e,r=new $a(5,3,40,24);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=new Float32Array(a.count*3),s=im(`#e98a72`),c=im(`#fff3dc`);for(let e=0;e<a.count;e++){let t=a.getX(e),r=a.getZ(e);a.setY(e,n(t,r)+.07);let i=(Math.floor(t*2+50)+Math.floor(r*2+50))%2?s:c;o.set([i.r,i.g,i.b],e*3)}r.setAttribute(`color`,new Yn(o,3)),r.computeVertexNormals();let l=new $r(r,new _o({vertexColors:!0,roughness:.95,side:2}));l.receiveShadow=!0,t.add(l);let u=Y(Z(`#b98248`,[0,.22,0],.42,.44),Z(`#a06c38`,[0,.45,0],.46,.07),Q(`#8a5a2e`,[0,.8,0],[.62,.07,.1],.03),Q(`#8a5a2e`,[-.33,.62,0],[.07,.4,.1],.03),Q(`#8a5a2e`,[.33,.62,0],[.07,.4,.1],.03));return u.position.set(-.1,n(-.1,-.2)+.07,-.2),t.add(u),[[`#e2523f`,.75,.35],[`#f2b632`,-.9,.4],[`#e2523f`,.95,.1],[`#86bd62`,-1.1,.1]].forEach(([e,r,i])=>t.add(X(e,[r,n(r,i)+.22,i],.15))),t.traverse(e=>{e.isMesh&&e!==l&&(e.castShadow=!0)}),t.position.set(I[0],e,I[1]),t.visible=!1,i.add(t),t})(),L=new sn;i.add(L);let te=`#a8743f`,ne=e=>{let t=new _o({color:`#fff`,roughness:.9});return new qo().load(e,e=>{e.colorSpace=Fe,t.map=e,t.needsUpdate=!0,om=!0}),t},re=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=512,r.height=Math.round(512*n/t);let i=r.getContext(`2d`);i.fillStyle=`#fffaf0`,i.fillRect(0,0,512,r.height),i.fillStyle=`#22343a`,i.textAlign=`center`,i.textBaseline=`middle`;let a=String(e).split(`/`),o=e=>/\p{Extended_Pictographic}/u.test(e)&&e.length<6,s=Math.min(r.height/a.length*(a.every(o)?.82:.74),a.every(o)?300:150);do i.font=`${s}px 'Jua','Malgun Gothic',sans-serif`,s-=4;while(s>20&&Math.max(...a.map(e=>i.measureText(e).width))>460);a.forEach((e,t)=>i.fillText(e,256,r.height/2+(t-(a.length-1)/2)*s*1.25));let c=new wi(r);return c.colorSpace=Fe,new _o({map:c,roughness:.9})},ie=(e,t,n,r,i=.07)=>{let a=new $r(new $a(t,n),e);return a.position.set(0,r,i),a},ae=(e,t,n,r,i=.2)=>{let a=e===`tomato`?Cd():e===`persimmon`?Y(X(`#f08a2c`,[0,0,0],[.46,.36,.46]),Q(`#7d9a4a`,[0,.33,0],[.4,.06,.4],.02)):e===`cherry`?Y(X(`#c8203c`,[0,-.15,0],.26),Z(`#6d8f3c`,[.05,.3,0],.03,.5)):Sd({red:`#e2523f`,green:`#9cc354`,yellow:`#f2c744`}[e]||`#e2523f`);return a.position.set(t,n,r),a.scale.setScalar(i/.46),a},R={fruit:(e,t=.34)=>Y(ae(e,0,t,0,t)),tree:()=>yd(3,1.9),crate:(e,t)=>Y(Q(te,[0,.32,0],[1.5,.62,1],.05),Q(`#7e5429`,[0,.62,0],[1.34,.06,.84],.02),t.map((e,t)=>ae(e,-.5+t%4*.33,.8+Math.floor(t/8)*.25,t%8<4?.2:-.18)),ie(re(e,1.1,.4),1.1,.4,.33,.51)),board:(e,t,n=1.7)=>Y(Q(te,[-.6,.7,-.1],[.09,1.5,.09],.03),Q(te,[.6,.7,-.1],[.09,1.5,.09],.03),Q(`#f3e6c8`,[0,1.45,0],[n+.16,n*.8+.16,.1],.04),ie(ne(e),n,n*.8,1.45),t?[Q(`#fffaf0`,[0,.5,.06],[n*.8,.34,.06],.02),ie(re(t,n*.76,.3),n*.76,.3,.5,.1)]:null),sign:(e,t=1.6)=>Y(Z(te,[0,.55,-.03],.06,1.1),Q(te,[0,1.3,0],[t+.14,.84,.08],.04),ie(re(e,t,.7),t,.7,1.3,.06)),lantern:(e,t=1,n=!0)=>Y(Z(`#5d4a37`,[0,t/2,0],.05,t),Q(`#5d4a37`,[0,t+.52,0],[.42,.07,.42],.02),X(e,[0,t+.25,0],[.23,.28,.23],n?{emissive:e,emissiveIntensity:1.5}:{})),rabbit:(e,t=`#efe3d2`,n=1)=>{let r=e?[-1,1].map(e=>{let n=X(t,[e*.3,.78,.06],[.1,.3,.12]);return n.rotation.z=e*.28,n}):[-1,1].map(e=>{let n=X(t,[e*.13,1.28,0],[.09,.36,.08]);return n.rotation.z=-e*.12,n}),i=Y(X(t,[0,.36,-.12],[.36,.36,.42]),X(t,[0,.8,.1],.3),r,X(`#fff`,[0,.36,-.56],.13),[-1,1].map(e=>X(`#22343a`,[e*.12,.85,.36],.038)),X(`#e88f93`,[0,.77,.4],.04),[-1,1].map(e=>X(t,[e*.17,.07,.2],[.11,.08,.17])));return i.scale.setScalar(n),i},cat:(e=.5)=>{let t=fd();return t.scale.setScalar(e),t},letter:()=>{let e=xd();return e.position.y=.5,e.rotation.x=-.5,Y(e)},bot:(e,t)=>{let n=dd();return n.traverse(t=>{t.isMesh&&[`fff3cf`,`ffedc0`].includes(t.material.color?.getHexString())&&(t.material=t.material.clone(),t.material.color.set(e))}),n.scale.setScalar(.7),n.pose?.(1,{tilt:.1,r:.5,l:.5,mouth:`smile`}),Y(n,Q(`#fffaf0`,[0,.2,1.1],[1.1,.4,.08],.03),ie(re(t,1,.34),1,.34,.2,1.15))}},oe=()=>{L.traverse(e=>{e.isMesh&&e.material.map&&(e.material.map.dispose(),e.material.dispose())}),L.clear()},se=e=>{for(Oe=null,om=!0,xe.hidden=!0,ee.visible=!!e.cloth,e.props&&(oe(),e.props.forEach(([e,t,n,r,...i])=>{let a=R[e](...i);a.position.set(I[0]+t,xm(I[0]+t,I[1]+n),I[1]+n),a.rotation.y=r||0,a.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),L.add(a)}));F.length<(e.cast||[]).length;){let e=pd(F.length);e.scale.setScalar(.82),e.visible=!1,i.add(e),F.push(e)}F.forEach((t,n)=>{let r=(e.cast||[])[n];if(!r){t.visible=!1;return}let i=I[0]+r[0],a=I[1]+r[1];t.rotation.y=r[2]||0,t.userData.sad=r[3]===`sad`,t.userData.to=[i,a],(!t.visible||!ce)&&t.position.set(i,xm(i,a),a),t.visible=r[3]!==`gone`}),ce={cam:e.cam||[0,0,1],act:!0};let t=e.moa||[-3.1,.5];Ce=`south`,Pe(I[0]+t[0],I[1]+t[1]),M.visible=!e.away,we=t[2]??.5,ce.face=we,n.shadowMap.needsUpdate=!0},ce=null,le=[[-1.75,.1,.6],[-.85,-1,.15],[.85,-1,-.15],[1.75,.1,-.6]],ue=e=>{if(e.props||e.cast)return se(e);F.forEach(e=>{e.userData.sad=!1,e.userData.to=null}),Oe=null,ce=e,om=!0,xe.hidden=!0,ee.visible=!0,Ce=`south`,Pe(I[0]-3.1,I[1]+.5),we=.7,F.forEach((t,n)=>{let r=le[n],i=I[0]+r[0],a=I[1]+r[1],o=r[2];t.visible=!(e.late&&n>1),e.split&&n>1&&(i=4.3+(n-2)*.95,a=7,o=-.5),e.sad&&n===0&&(i=I[0]-1.9,a=I[1]+1.75,o=-.5),t.position.set(i,xm(i,a)+(Math.abs(i-I[0])<2.4&&Math.abs(a-I[1])<1.4?.05:0),a),t.rotation.y=o}),n.shadowMap.needsUpdate=!0},de=e=>{let[t,r]=lm[cm[e][3]],i=Object.keys(cm).indexOf(e)%4,a=Mm[e]||0;F.forEach((e,t)=>{e.visible=t===i});let o=t-1.6*Math.cos(a)+.3*Math.sin(a),s=r+1.6*Math.sin(a)+.3*Math.cos(a);F[i].position.set(o,xm(o,s),s),F[i].rotation.y=a+.35,n.shadowMap.needsUpdate=!0},fe=new ua;fe.moveTo(0,0),fe.bezierCurveTo(.05,.16,.22,.2,.22,.06),fe.bezierCurveTo(.24,-.06,.1,-.14,0,0);let pe=[`#f6c94f`,`#ffffff`,`#f3a5b5`,`#9fc4ec`].map((e,t)=>{let n=new sn,r=new _o({color:e,side:2});return[1,-1].forEach(e=>{let t=new $r(new to(fe,6),r);t.scale.x=e,n.add(t)}),i.add(n),n}),me=0,he=0,ge=new Set,_e={s:[`#6fb2d8`,`#9a86b8`],l:[`#fbeed0`,`#ffb47c`],f:[`#e4ecdf`,`#dba98f`],k:[`#ffedcb`,`#ffab6e`],h:[`#d8e8f2`,`#c4acd2`],g:[`#93975f`,`#8a7068`]},ve=(e,t)=>im(_e[e][0]).lerp(im(_e[e][1]),t),ye=()=>{let e=rm(0,1,me),t=o.material.uniforms;t.a.value.copy(ve(`s`,e)),t.b.value.copy(ve(`l`,e)),i.fog.color.copy(ve(`f`,e)),s.color.copy(ve(`k`,e)),s.intensity=td(2.9,2.3,e),c.color.copy(ve(`h`,e)),c.groundColor.copy(ve(`g`,e)),c.intensity=td(1.15,1.25,e),s.position.set(td(-11,-22,e),td(23,11,e),td(22,13,e)),k.forEach(([t,n])=>t.material.color.copy(n).lerp(im(`#a77f99`),e*.75)),A.forEach(t=>t.material.color.set(`#ffffff`).lerp(im(`#ffd0b8`),e)),f.material.uniforms.a.value.set(`#8fc7d6`).lerp(im(`#e9a88c`),e),f.material.uniforms.b.value.set(`#4f8fa3`).lerp(im(`#6f6592`),e);let r=rm(.35,.75,e);v.forEach(([e,t])=>{e.material.emissiveIntensity=r*2.2,t.material.opacity=r*.8}),Object.entries(h).forEach(([,t])=>{t.m.emissiveIntensity=t.on*td(1,2.1,e),t.hs.forEach(n=>{n.material.opacity=t.on*td(.34,.8,e)})}),n.shadowMap.needsUpdate=!0},be=document.createElement(`div`);be.className=`v3`,n.domElement.setAttribute(`aria-hidden`,`true`),be.append(n.domElement);let xe=document.createElement(`div`);xe.className=`v3tags`,be.append(xe);let Se=`home`,Ce=`south`,we=.3,Te=null,Ee=0,De=0,Oe=null,ke={},z=!0,Ae=1,je=1,Me={f:nm(0,1,0),d:40,p:.4,y:0},B=!0,Ne=1,V=()=>{if(ce?.act){let[e,t,n]=ce.cam,r=xm(...I);return z?{f:nm(I[0]+e+2.7*n,r+1,I[1]+t-.6),d:18*n,p:.3,y:-.06}:{f:nm(I[0]+e,r-2.4*n,I[1]+t),d:34*n,p:.34,y:0}}if(ce){let e=xm(...I);return z?{f:nm(I[0]+2.4,e+1.1,I[1]-.6),d:17,p:.3,y:-.1}:{f:nm(I[0]-.7,e-2.3,I[1]),d:33,p:.36,y:-.1}}if(Oe){let[e,t]=cm[Oe],n=xm(e,t),r=Ae/je>2.5?-3.4:2.3;return z?{f:nm(e+r*Math.cos(Mm[Oe]||0),n+1.9,t+1-r*Math.sin(Mm[Oe]||0)),d:14,p:Nm[Oe]||.2,y:Mm[Oe]||0}:{f:nm((e+lm[cm[Oe][3]][0])/2,n-1.4,(t+lm[cm[Oe][3]][1])/2+.6),d:24,p:(Nm[Oe]||.2)+.06,y:Mm[Oe]||0}}let e=(Se===`story`&&z?Ae-480:Ae)/je;if(Ae/je>1.15)return{f:nm(ed(De,-8,8)*rm(1,.6,Ne),Se===`home`?-.2:1.1,-2),d:Math.max(41,41*1.6/e)*Ne,p:(Se===`home`?.27:.36)+(Ne<1?.03:0),y:Ee};let t=14.2/(Math.tan(.2443)*e);return{f:nm(ed(De,-9,9)*rm(1,.6,Ne),Se===`home`?-4:0,Se===`home`?3:-1),d:Math.max(41,t)*Ne,p:td(.42,.66,rm(1,.5,e)),y:Ee*.4}},Pe=(e,t)=>M.position.set(e,xm(e,t)+.02,t),Ie=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][2];)n++;let r=e[n],i=e[n+1],a=ed((t-r[2])/(i[2]-r[2]));return[td(r[0],i[0],a),td(r[1],i[1],a)]},Le=e=>new Promise(t=>{Te&&=(Te.done(!1),null);let r=cm[e][3],i=dm(Ce,r);if(Ce=r,i.length<2||sm())return Pe(...lm[r]),we=.1,n.shadowMap.needsUpdate=!0,t(!0);let a=new Ui([M.position.clone().setY(0),...i.slice(1).map(e=>nm(lm[e][0],0,lm[e][1]))],!1,`centripetal`).getSpacedPoints(i.length*14),o=0;Te={pts:a.map((e,t)=>(t&&(o+=e.distanceTo(a[t-1])),[e.x,e.z,o])),len:o,s:0,v:Math.max(5.2,o/3.2),done:t}});function Re(n){e?.(n)!==!1&&(Oe=null,F.forEach(e=>{e.visible=!1}),Le(n).then(e=>{e&&be.isConnected&&(Oe=n,om=!0,xe.hidden=!0,Se===`story`&&de(n),t?.(n))}))}let ze=()=>{if(!We)return;let e=We;We=null,e.end(),P.visible=!0},Be=(e,t)=>{ze(),Oe=null,ce=null,M.visible=!0,P.visible=!1,he=.12,B=!0,xe.hidden=!0;let r=Zp({S:i,R:n,cam:a,el:be,ground:xm,hero:M,kids:N,PROP:R,light:e=>{he=e},houses:Object.values(cm),trees:C.flat().map(e=>[e[0],e[2]]),pond:_m,posts:b,picnic:ee,PIC:I},t);We=r.game,tm[e](r),be.g=We.api},Ve=()=>{ze(),Oe=null,ce=null,M.visible=!0,oe(),ee.visible=!1,F.forEach(e=>{e.visible=!1}),n.shadowMap.needsUpdate=!0,om=!0,xe.hidden=Se===`home`},He=null,Ue=new Os,We=null;n.domElement.addEventListener(`pointerdown`,e=>{We||(He=[e.clientX,e.clientY,Ee,De,0])}),addEventListener(`pointermove`,e=>{if(!He)return;om=!0;let t=e.clientX-He[0];He[4]=Math.max(He[4],Math.hypot(t,e.clientY-He[1])),Ae/je>1.15?Ee=ed(He[2]-t/Ae*1.6,-.6,.6):(De=He[3]-t/Ae*15,Ee=ed(He[2]-t/Ae*1.4,-1.2,1.2)),Ae/je>1.15&&Ne<1&&(De=He[3]-t/Ae*14)}),addEventListener(`pointercancel`,()=>{He=null}),addEventListener(`pointerup`,e=>{if(!He)return;let t=He[4]<8&&e.target===n.domElement;if(He=null,!t||Se===`home`||Oe||ce||Te)return;let r=n.domElement.getBoundingClientRect();Ue.setFromCamera(new W((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),a);let i=Ue.intersectObjects(_)[0];i&&Re(i.object.userData.k)});let Ge=()=>{let e=be.clientWidth,t=be.clientHeight;e&&t&&(e!==Ae||t!==je)&&(Ae=e,je=t,om=!0,z=Ae/je>1.15&&Ae>820,n.setPixelRatio(r),n.setSize(Ae,je,!1),a.aspect=Ae/je,a.updateProjectionMatrix())},Ke=0,qe=0,Je=0,H=nm();function U(e,t){Ge();let r=We?We.goal(z,Ae,je):V(),s=B||sm()?1:1-Math.exp(-t*(r.e||3.2));B=!1,Me.f.lerp(r.f,s),Me.d=td(Me.d,r.d,s),Me.p=td(Me.p,r.p,s),Me.y=td(Me.y,r.y+(Se===`home`&&!sm()?Math.sin(e*.12)*.13:0),s),a.position.set(Me.f.x+Math.sin(Me.y)*Math.cos(Me.p)*Me.d,Me.f.y+Math.sin(Me.p)*Me.d,Me.f.z+Math.cos(Me.y)*Math.cos(Me.p)*Me.d);{let e=Se===`story`&&!Oe&&!ce&&!We,t=e&&z?240:0,n=e&&!z?je*.17:0;t||n?a.setViewOffset(Ae,je,t,n,Ae,je):a.view&&a.clearViewOffset()}a.lookAt(Me.f),o.position.copy(a.position),i.fog.near=Me.d+7,i.fog.far=Me.d+80,o.scale.setScalar(1),Math.abs(me-he)>.002&&(me=sm()?he:td(me,he,1-Math.exp(-t*1.4)),ye());let c=!1;for(let[e,n]of Object.entries(h)){let r=+!!ge.has(e);Math.abs(n.on-r)>.004&&(n.on=sm()?r:td(n.on,r,1-Math.exp(-t*2)),c=!0)}if(c&&ye(),We){if(We.step(e,t),n.shadowMap.needsUpdate=!0,!We)return}else if(Te){Te.s=Math.min(Te.len,Te.s+Te.v*t);let r=Ie(Te.pts,Te.s),i=Ie(Te.pts,Math.min(Te.len,Te.s+.5));if(Pe(...r),Te.s<Te.len-.3){let e=Math.atan2(i[0]-r[0],i[1]-r[1])-we;e=Math.atan2(Math.sin(e),Math.cos(e)),we+=e*Math.min(1,t*9)}if(M.position.y+=Math.abs(Math.sin(Te.s*3.2))*.1,M.pose(e,{walk:.6,bob:.3,lx:Math.sin(Te.s*3.2)*.5,rx:-Math.sin(Te.s*3.2)*.5,tilt:Math.sin(Te.s*1.6)*.06}),n.shadowMap.needsUpdate=!0,Te.s>=Te.len){let e=Te.done;Te=null,e(!0)}}else{we=td(we,Oe?(Mm[Oe]||0)+.35:ce?.act?ce.face:.1,1-Math.exp(-t*5));let n=Oe||Se===`home`;M.pose(sm()?0:e*.55,{tilt:.14,bob:.4,mouth:n?`open`:`smile`,...n?{r:2.45+Math.sin(sm()?0:e*5)*.16,re:.35}:{}})}if(M.rotation.y=we,ce?.act)for(let e of F){let r=e.userData.to;if(!e.visible||!r)continue;let i=r[0]-e.position.x,a=r[1]-e.position.z;if(Math.hypot(i,a)>.01){let r=sm()?1:1-Math.exp(-t*2.4),o=e.position.x+i*r,s=e.position.z+a*r;e.position.set(o,xm(o,s),s),n.shadowMap.needsUpdate=!0}}if(sm()||(Tm.value=e,o.userData.t.value=e,A.forEach((t,n)=>{t.position.x=(-48+n*17+e*.35+55)%110-55}),F.forEach((t,n)=>{if(!t.visible)return;let r=ce&&(t.userData.sad||ce.sad&&n===0||ce.split&&n>1);t.pose(e,r?{nod:.32,tilt:.08,l:.2,r:.2}:{tilt:Math.sin(e*1.1+n)*.1,r:ce&&n%2?2.4+Math.sin(e*5+n)*.25:.6,l:.5})}),N.forEach((t,n)=>t.pose(e,{tilt:Math.sin(e*.9+n*2)*.12,r:n===0?2.5+Math.sin(e*5)*.2:.4,l:.4})),P.pose(e*.7,{tilt:Math.sin(e*.6)*.12,blink:e%4<.14?.1:1}),pe.forEach((t,n)=>{let r=e*(.22+n*.05)+n*2,i=[-3,7.4,-11,1.5][n]+Math.cos(r)*1.7,a=[7.4,3,-5.6,-2.2][n]+Math.sin(r*1.4)*1.2;t.position.set(i,xm(i,a)+1.1+Math.sin(e*2+n)*.3,a),t.rotation.set(-1,-r,0),t.children.forEach((t,r)=>{t.rotation.y=(r?-1:1)*(.2+Math.abs(Math.sin(e*11+n))*1.05)})})),n.render(i,a),We?.after(),!xe.hidden)for(let[e,t]of Object.entries(ke))H.copy(g[e]).project(a),t.style.visibility=H.z>1?`hidden`:``,t.style.transform=`translate(-50%,-50%) translate(${((H.x*.5+.5)*Ae).toFixed(1)}px,${((.5-H.y*.5)*je).toFixed(1)}px)`}function Ye(e){if(!be.isConnected){Ke=0,Xe=!1;return}if(requestAnimationFrame(Ye),document.hidden)return;if(Ge(),sm()&&!om&&!We){Ke=e;return}let t=Ke?(e-Ke)/1e3:.03;if(!(t<.024)){if(om=!1,Ke=e,U(e/1e3,Math.min(t,.1)),++Je>3&&t>.22&&++Ze>3&&!am&&(am=!0,r=Math.min(r,.8),Ae=0,om=!0,Te)){let[e,t]=Te.pts[Te.pts.length-1],n=Te.done;Pe(e,t),Te=null,n(!0)}Je>25&&(qe=qe*.9+t*.1,Je%40==0&&qe>.05&&r>.6&&(r=Math.max(.6,r*.75),Ae=0))}}let Xe=!1,Ze=0;return Pe(...lm.south),ye(),{el:be,back:Ve,play:Be,get lite(){return am},pick:Re,SPOT:cm,R:n,get busy(){return!!Te},stage:ue,light:e=>{he=e,om=!0},zoom:e=>(Ne=ed(Ne*e,.5,1),Ne>.97&&(De=0),om=!0,Ne),still:(e,t=0)=>(Oe=e,B=!0,me=he=t,ge=new Set(e?[e]:[]),Ae=0,e&&(Pe(...lm[cm[e][3]]),Ce=cm[e][3]),we=(Mm[e]||0)+.35,Object.keys(h).forEach(e=>{h[e].on=+!!ge.has(e)}),ye(),U(3.2,.02),n.domElement.toDataURL(`image/webp`,.86)),set(e){if(ze(),om=!0,Se=e.mode,Oe=null,ce=null,M.visible=!0,oe(),Ne=1,Ee=0,ee.visible=!1,F.forEach(e=>{e.visible=!1}),Te&&=(Te.done(!1),null),ge=new Set(e.done||[]),he=e.day||0,xe.hidden=Se===`home`,xe.replaceChildren(...e.tags||[]),ke=Object.fromEntries((e.tags||[]).map(e=>[e.dataset.p,e])),e.at){let t=cm[e.at][3];Ce=t,Pe(...lm[t]),De=0}else Se===`home`&&(Ce=`south`,Pe(...lm.post),Ce=`post`,De=0);n.shadowMap.needsUpdate=!0,Xe||(Xe=!0,Ke=0,requestAnimationFrame(Ye))}}}return e.SPOT=cm,e.create=Pm,e.ground=xm,e})({});