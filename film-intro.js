(()=>{var th=0,rl=1,eh=2;var fc=1,Bo=2,Pn=3,Zn=0,ze=1,dn=2,Sn=0,Ui=1,Bi=2,al=3,ol=4,nh=5,li=100,ih=101,sh=102,rh=103,ah=104,oh=200,lh=201,ch=202,hh=203,ya=204,Ma=205,uh=206,dh=207,fh=208,ph=209,mh=210,gh=211,_h=212,xh=213,vh=214,Sa=0,ba=1,Ea=2,zi=3,Ta=4,wa=5,Aa=6,Ra=7,pc=0,yh=1,Mh=2,Yn=0,zo=1,ko=2,Ho=3,Es=4,Sh=5,Vo=6,Go=7;var mc=300,ki=301,Hi=302,Ca=303,Pa=304,Rr=306,di=1e3,hi=1001,Ia=1002,Qe=1003,bh=1004;var Cs=1005;var yn=1006,Wr=1007;var ui=1008;var Nn=1009,gc=1010,_c=1011,vs=1012,Wo=1013,fi=1014,Mn=1015,gn=1016,Xo=1017,qo=1018,Vi=1020,xc=35902,vc=1021,yc=1022,fn=1023,Mc=1024,Sc=1025,Ni=1026,Gi=1027,Yo=1028,Zo=1029,bc=1030,Jo=1031;var $o=1033,tr=33776,er=33777,nr=33778,ir=33779,La=35840,Da=35841,Ua=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,za=37808,ka=37809,Ha=37810,Va=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ja=37818,$a=37819,Ka=37820,Qa=37821,sr=36492,ja=36494,to=36495,Ec=36283,eo=36284,no=36285,io=36286;var rr=2300,so=2301,Xr=2302,ll=2400,cl=2401,hl=2402;var Eh=3200,Th=3201;var Tc=0,wh=1,qn="",xe="srgb",ji="srgb-linear",Cr="linear",se="srgb";var _i=7680;var ul=519,Ah=512,Rh=513,Ch=514,wc=515,Ph=516,Ih=517,Lh=518,Dh=519,dl=35044;var fl="300 es",Dn=2e3,ar=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pl=1234567,gs=Math.PI/180,Wi=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Ko(i,t){return(i%t+t)%t}function Uh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nh(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function Fh(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function Oh(i,t=1){return t-Math.abs(Ko(i,t*2)-t)}function Bh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hh(i,t){return i+Math.random()*(t-i)}function Vh(i){return i*(.5-Math.random())}function Gh(i){i!==void 0&&(pl=i);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wh(i){return i*gs}function Xh(i){return i*Wi}function qh(i){return(i&i-1)===0&&i!==0}function Yh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jh(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pr={DEG2RAD:gs,RAD2DEG:Wi,generateUUID:ts,clamp:Le,euclideanModulo:Ko,mapLinear:Uh,inverseLerp:Nh,lerp:_s,damp:Fh,pingpong:Oh,smoothstep:Bh,smootherstep:zh,randInt:kh,randFloat:Hh,randFloatSpread:Vh,seededRandom:Gh,degToRad:Wh,radToDeg:Xh,isPowerOfTwo:qh,ceilPowerOfTwo:Yh,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:Jh,normalize:ke,denormalize:Li},Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],u=s[6],E=s[1],M=s[4],x=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*_+o*E+l*R,r[3]=a*m+o*M+l*T,r[6]=a*u+o*x+l*A,r[1]=c*_+h*E+d*R,r[4]=c*m+h*M+d*T,r[7]=c*u+h*x+d*A,r[2]=f*_+p*E+g*R,r[5]=f*m+p*M+g*T,r[8]=f*u+p*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qr.makeScale(t,e)),this}rotate(t){return this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qr=new Ht;function Ac(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=or("canvas");return i.style.display="block",i}var ml={};function ps(i){i in ml||(ml[i]=!0,console.warn(i))}function Kh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gl=[.64,.33,.3,.6,.15,.06],_l=[.2126,.7152,.0722],xl=[.3127,.329],vl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[ji]:{primaries:gl,whitePoint:xl,transfer:Cr,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:_l,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:gl,whitePoint:xl,transfer:se,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:_l,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});var xi,ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xi===void 0&&(xi=or("canvas")),xi.width=t.width,xi.height=t.height;let n=xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tu=0,lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yr(s[a].image)):r.push(Yr(s[a]))}else r=Yr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var eu=0,qe=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=yn,a=ui,o=fn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ts(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=mc;qe.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(p+1)/2,R=(u+1)/2,T=(h+f)/4,A=(d+_)/4,P=(g+m)/4;return M>x&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=P/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||c!==p||h!==g){let m=1-o,u=l*f+c*p+h*g+d*_,E=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let R=Math.sqrt(M),T=Math.atan2(R,u*E);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let x=o*E;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,d=d*m+_*x,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*f,t[e+1]=l*g+h*f+c*d-o*p,t[e+2]=c*g+h*p+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ml.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zr=new I,Ml=new pn,Fn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Is.subVectors(this.max,os),vi.subVectors(t.a,os),yi.subVectors(t.b,os),Mi.subVectors(t.c,os),kn.subVectors(yi,vi),Hn.subVectors(Mi,yi),ei.subVectors(vi,Mi);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-ei.z,ei.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,ei.z,0,-ei.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-ei.y,ei.x,0];return!Jr(e,vi,yi,Mi,Is)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,vi,yi,Mi,Is))?!1:(Ls.crossVectors(kn,Hn),e=[Ls.x,Ls.y,Ls.z],Jr(e,vi,yi,Mi,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tn=[new I,new I,new I,new I,new I,new I,new I,new I],cn=new I,Ps=new Fn,vi=new I,yi=new I,Mi=new I,kn=new I,Hn=new I,ei=new I,os=new I,Is=new I,Ls=new I,ni=new I;function Jr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ni.fromArray(i,r);let o=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nu=new Fn,ls=new I,$r=new I,$n=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add($r)),this.expandByPoint(ls.copy(t.center).sub($r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new I,Kr=new I,Ds=new I,Vn=new I,Qr=new I,Us=new I,jr=new I,hr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kr.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Kr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ds),o=Vn.dot(this.direction),l=-Vn.dot(Ds),c=Vn.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kr).addScaledVector(Ds,f),p}intersectSphere(t,e){wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Qr.subVectors(e,t),Us.subVectors(n,t),jr.crossVectors(Qr,Us);let a=this.direction.dot(jr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,t);let l=o*this.direction.dot(Us.crossVectors(Vn,Us));if(l<0)return null;let c=o*this.direction.dot(Qr.cross(Vn));if(c<0||l+c>a)return null;let h=-o*Vn.dot(jr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,p,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,p,g,_,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,g=c*h,_=c*d;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,g=c*h,_=c*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Gn.crossVectors(n,Je),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Gn.crossVectors(n,Je)),Gn.normalize(),Ns.crossVectors(Je,Gn),s[0]=Gn.x,s[4]=Ns.x,s[8]=Je.x,s[1]=Gn.y,s[5]=Ns.y,s[9]=Je.y,s[2]=Gn.z,s[6]=Ns.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],E=n[3],M=n[7],x=n[11],R=n[15],T=s[0],A=s[4],P=s[8],b=s[12],v=s[1],C=s[5],O=s[9],F=s[13],H=s[2],J=s[6],W=s[10],j=s[14],V=s[3],st=s[7],dt=s[11],xt=s[15];return r[0]=a*T+o*v+l*H+c*V,r[4]=a*A+o*C+l*J+c*st,r[8]=a*P+o*O+l*W+c*dt,r[12]=a*b+o*F+l*j+c*xt,r[1]=h*T+d*v+f*H+p*V,r[5]=h*A+d*C+f*J+p*st,r[9]=h*P+d*O+f*W+p*dt,r[13]=h*b+d*F+f*j+p*xt,r[2]=g*T+_*v+m*H+u*V,r[6]=g*A+_*C+m*J+u*st,r[10]=g*P+_*O+m*W+u*dt,r[14]=g*b+_*F+m*j+u*xt,r[3]=E*T+M*v+x*H+R*V,r[7]=E*A+M*C+x*J+R*st,r[11]=E*P+M*O+x*W+R*dt,r[15]=E*b+M*F+x*j+R*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],u=t[15],E=d*m*c-_*f*c+_*l*p-o*m*p-d*l*u+o*f*u,M=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,x=h*_*c-g*d*c+g*o*p-a*_*p-h*o*u+a*d*u,R=g*d*l-h*_*l-g*o*f+a*_*f+h*o*m-a*d*m,T=e*E+n*M+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=E*A,t[1]=(_*f*r-d*m*r-_*s*p+n*m*p+d*s*u-n*f*u)*A,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*u+n*l*u)*A,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*A,t[4]=M*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*u-e*l*u)*A,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*A,t[8]=x*A,t[9]=(g*d*r-h*_*r-g*n*p+e*_*p+h*n*u-e*d*u)*A,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*u+e*o*u)*A,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*A,t[12]=R*A,t[13]=(h*_*s-g*d*s+g*n*f-e*_*f-h*n*m+e*d*m)*A,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,_=a*h,m=a*d,u=o*d,E=l*c,M=l*h,x=l*d,R=n.x,T=n.y,A=n.z;return s[0]=(1-(_+u))*R,s[1]=(p+x)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+u))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+M)*A,s[9]=(m-E)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),a=Si.set(s[4],s[5],s[6]).length(),o=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,h=1/a,d=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Dn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===Dn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ar)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*c,p=(n+s)*h,g,_;if(o===Dn)g=(a+r)*d,_=-2*d;else if(o===ar)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Si=new I,hn=new le,iu=new I(0,0,0),su=new I(1,1,1),Gn=new I,Ns=new I,Je=new I,Sl=new le,bl=new pn,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ru=0,El=new I,bi=new pn,An=new le,Fs=new I,cs=new I,au=new I,ou=new pn,Tl=new I(1,0,0),wl=new I(0,1,0),Al=new I(0,0,1),Rl={type:"added"},lu={type:"removed"},Ei={type:"childadded",child:null},ta={type:"childremoved",child:null},_e=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new bn,n=new pn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Ht}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(wl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(wl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(cs,Fs,this.up):An.lookAt(Fs,cs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(An),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lu),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new I,Rn=new I,ea=new I,Cn=new I,Ti=new I,wi=new I,Cl=new I,na=new I,ia=new I,sa=new I,ra=new oe,aa=new oe,oa=new oe,Ln=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Rn.subVectors(n,e),ea.subVectors(t,e);let a=un.dot(un),o=un.dot(Rn),l=un.dot(ea),c=Rn.dot(Rn),h=Rn.dot(ea),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ra.setScalar(0),aa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ra,r.x),a.addScaledVector(aa,r.y),a.addScaledVector(oa,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Rn.subVectors(t,e),un.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),wi.subVectors(r,n),na.subVectors(t,n);let l=Ti.dot(na),c=wi.dot(na);if(l<=0&&c<=0)return e.copy(n);ia.subVectors(t,s);let h=Ti.dot(ia),d=wi.dot(ia);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ti,a);sa.subVectors(t,r);let p=Ti.dot(sa),g=wi.dot(sa);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(wi,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Cl.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Cl,o);let u=1/(m+_+f);return a=_*u,o=f*u,e.copy(n).addScaledVector(Ti,a).addScaledVector(wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function la(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Ko(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=la(a,r,t+1/3),this.g=la(a,r,t),this.b=la(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Rc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Jt.fromWorkingColorSpace(Be.copy(this),t),Math.round(Le(Be.r*255,0,255))*65536+Math.round(Le(Be.g*255,0,255))*256+Math.round(Le(Be.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=xe){Jt.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Os);let n=_s(Wn.h,Os.h,e),s=_s(Wn.s,Os.s,e),r=_s(Wn.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Rt;Rt.NAMES=Rc;var cu=0,Kn=class extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=ts(),this.name="",this.blending=Ui,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ma,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new I,Bs=new Mt,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}};var dr=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fr=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},hu=0,rn=new le,ca=new _e,Ai=new I,$e=new Fn,hs=new Fn,Ce=new I,we=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ac(t)?fr:dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors($e.min,hs.min),$e.expandByPoint(Ce),Ce.addVectors($e.max,hs.max),$e.expandByPoint(Ce)):($e.expandByPoint(hs.min),$e.expandByPoint(hs.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),Ce.add(Ai)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let c=new I,h=new I,d=new I,f=new Mt,p=new Mt,g=new Mt,_=new I,m=new I;function u(P,b,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(_),o[b].add(_),o[v].add(_),l[P].add(m),l[b].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,b=E.length;P<b;++P){let v=E[P],C=v.start,O=v.count;for(let F=C,H=C+O;F<H;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new I,x=new I,R=new I,T=new I;function A(P){R.fromBufferAttribute(s,P),T.copy(R);let b=o[P];M.copy(b),M.sub(R.multiplyScalar(R.dot(b))).normalize(),x.crossVectors(T,b);let C=x.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,b=E.length;P<b;++P){let v=E[P],C=v.start,O=v.count;for(let F=C,H=C+O;F<H;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Te(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new le,ii=new hr,zs=new $n,Il=new I,ks=new I,Hs=new I,Vs=new I,ha=new I,Gs=new I,Ll=new I,Ws=new I,Vt=class extends _e{constructor(t=new we,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Gs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ha.fromBufferAttribute(d,t),a?Gs.addScaledVector(ha,h):Gs.addScaledVector(ha.sub(e),h))}e.add(Gs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(zs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(zs,Il)===null||ii.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,R=M;x<R;x+=3){let T=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);s=Xs(this,u,t,n,c,h,d,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){let E=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Xs(this,a,t,n,c,h,d,E,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,R=M;x<R;x+=3){let T=x,A=x+1,P=x+2;s=Xs(this,u,t,n,c,h,d,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){let E=m,M=m+1,x=m+2;s=Xs(this,a,t,n,c,h,d,E,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function uu(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Zn,o),l===null)return null;Ws.copy(o),Ws.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ws);return c<e.near||c>e.far?null:{distance:c,point:Ws.clone(),object:i}}function Xs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ks),i.getVertexPosition(l,Hs),i.getVertexPosition(c,Vs);let h=uu(i,t,e,n,ks,Hs,Vs,Ll);if(h){let d=new I;Ln.getBarycoord(Ll,ks,Hs,Vs,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,o,l,c,d,new Mt)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,l,c,d,new Mt)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Ln.getNormal(ks,Hs,Vs,f.normal),h.face=f,h.barycoord=d}return h}var je=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(_,m,u,E,M,x,R,T,A,P,b){let v=x/A,C=R/P,O=x/2,F=R/2,H=T/2,J=A+1,W=P+1,j=0,V=0,st=new I;for(let dt=0;dt<W;dt++){let xt=dt*C-F;for(let nt=0;nt<J;nt++){let Bt=nt*v-O;st[_]=Bt*E,st[m]=xt*M,st[u]=H,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[u]=T>0?1:-1,h.push(st.x,st.y,st.z),d.push(nt/A),d.push(1-dt/P),j+=1}}for(let dt=0;dt<P;dt++)for(let xt=0;xt<A;xt++){let nt=f+xt+J*dt,Bt=f+xt+J*(dt+1),X=f+(xt+1)+J*(dt+1),Q=f+(xt+1)+J*dt;l.push(nt,Bt,Q),l.push(Bt,X,Q),V+=6}o.addGroup(p,V,b),p+=V,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Xi(i[e]);for(let s in n)t[s]=n[s]}return t}function du(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var jn={clone:Xi,merge:He},fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pr=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new I,Dl=new Mt,Ul=new Mt,De=class extends pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ul),e.subVectors(Ul,Dl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ri=-90,Ci=1,lo=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Ri,Ci,t,e);s.layers=this.layers,this.add(s);let r=new De(Ri,Ci,t,e);r.layers=this.layers,this.add(r);let a=new De(Ri,Ci,t,e);a.layers=this.layers,this.add(a);let o=new De(Ri,Ci,t,e);o.layers=this.layers,this.add(o);let l=new De(Ri,Ci,t,e);l.layers=this.layers,this.add(l);let c=new De(Ri,Ci,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mr=class extends qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ki,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Sn});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=yn),new lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ua=new I,mu=new I,gu=new Ht,In=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ua.subVectors(n,e).cross(mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gu.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new $n,qs=new I,ys=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],u=s[12],E=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+a,f+h,m+g,x+E).normalize(),n[3].setComponents(l-a,f-h,m-g,x-E).normalize(),n[4].setComponents(l-o,f-d,m-_,x-M).normalize(),e===Dn)n[5].setComponents(l+o,f+d,m+_,x+M).normalize();else if(e===ar)n[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qs.x=s.normal.x>0?t.max.x:t.min.x,qs.y=s.normal.y>0?t.max.y:t.min.y,qs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _u(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],g=[],_=[],m=[];for(let u=0;u<h;u++){let E=u*f-a;for(let M=0;M<c;M++){let x=M*d-r;g.push(x,-E,0),_.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){let M=E+c*u,x=E+c*(u+1),R=E+1+c*(u+1),T=E+1+c*u;p.push(M,x,T),p.push(x,R,T)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eu=`#ifdef USE_AOMAP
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
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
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
#endif`,Lu=`#ifdef USE_BUMPMAP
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hu=`#define PI 3.141592653589793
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
} // validated`,Vu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`struct PhysicalMaterial {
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
}`,_d=`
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,Rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nf=`float getShadowMask() {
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
}`,sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,df=`#ifdef USE_TRANSMISSION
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
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,If=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define NORMAL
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
}`,zf=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,Vf=`#define STANDARD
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
}`,Gf=`#define STANDARD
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
}`,Wf=`#define TOON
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
}`,Xf=`#define TOON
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
}`,qf=`uniform float size;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,Jf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:xu,alphahash_pars_fragment:vu,alphamap_fragment:yu,alphamap_pars_fragment:Mu,alphatest_fragment:Su,alphatest_pars_fragment:bu,aomap_fragment:Eu,aomap_pars_fragment:Tu,batching_pars_vertex:wu,batching_vertex:Au,begin_vertex:Ru,beginnormal_vertex:Cu,bsdfs:Pu,iridescence_fragment:Iu,bumpmap_pars_fragment:Lu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Uu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Fu,color_fragment:Ou,color_pars_fragment:Bu,color_pars_vertex:zu,color_vertex:ku,common:Hu,cube_uv_reflection_fragment:Vu,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Xu,emissivemap_fragment:qu,emissivemap_pars_fragment:Yu,colorspace_fragment:Zu,colorspace_pars_fragment:Ju,envmap_fragment:$u,envmap_common_pars_fragment:Ku,envmap_pars_fragment:Qu,envmap_pars_vertex:ju,envmap_physical_pars_fragment:hd,envmap_vertex:td,fog_vertex:ed,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:ad,lights_lambert_fragment:od,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:ud,lights_toon_pars_fragment:dd,lights_phong_fragment:fd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:_d,lights_fragment_maps:xd,lights_fragment_end:vd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:bd,map_fragment:Ed,map_pars_fragment:Td,map_particle_fragment:wd,map_particle_pars_fragment:Ad,metalnessmap_fragment:Rd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Pd,morphcolor_vertex:Id,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ud,normal_fragment_begin:Nd,normal_fragment_maps:Fd,normal_pars_fragment:Od,normal_pars_vertex:Bd,normal_vertex:zd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:qd,premultiplied_alpha_fragment:Yd,project_vertex:Zd,dithering_fragment:Jd,dithering_pars_fragment:$d,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:tf,shadowmap_vertex:ef,shadowmask_pars_fragment:nf,skinbase_vertex:sf,skinning_pars_vertex:rf,skinning_vertex:af,skinnormal_vertex:of,specularmap_fragment:lf,specularmap_pars_fragment:cf,tonemapping_fragment:hf,tonemapping_pars_fragment:uf,transmission_fragment:df,transmission_pars_fragment:ff,uv_pars_fragment:pf,uv_pars_vertex:mf,uv_vertex:gf,worldpos_vertex:_f,background_vert:xf,background_frag:vf,backgroundCube_vert:yf,backgroundCube_frag:Mf,cube_vert:Sf,cube_frag:bf,depth_vert:Ef,depth_frag:Tf,distanceRGBA_vert:wf,distanceRGBA_frag:Af,equirect_vert:Rf,equirect_frag:Cf,linedashed_vert:Pf,linedashed_frag:If,meshbasic_vert:Lf,meshbasic_frag:Df,meshlambert_vert:Uf,meshlambert_frag:Nf,meshmatcap_vert:Ff,meshmatcap_frag:Of,meshnormal_vert:Bf,meshnormal_frag:zf,meshphong_vert:kf,meshphong_frag:Hf,meshphysical_vert:Vf,meshphysical_frag:Gf,meshtoon_vert:Wf,meshtoon_frag:Xf,points_vert:qf,points_frag:Yf,shadow_vert:Zf,shadow_frag:Jf,sprite_vert:$f,sprite_frag:Kf},ot={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},vn={basic:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:He([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:He([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:He([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:He([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:He([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:He([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:He([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:He([ot.lights,ot.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};vn.physical={uniforms:He([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Ys={r:0,b:0,g:0},ri=new bn,Qf=new le;function jf(i,t,e,n,s,r,a){let o=new Rt(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function _(E){let M=!1,x=g(E);x===null?u(o,l):x&&x.isColor&&(u(x,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===Rr)?(h===void 0&&(h=new Vt(new je(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Xi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ri.copy(M.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qf.makeRotationFromEuler(ri)),h.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,(d!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Vt(new tn(2,2),new ve({name:"BackgroundMaterial",uniforms:Xi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,M){E.getRGB(Ys,Cc(i)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:_,addToRenderList:m}}function tp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(v,C,O,F,H){let J=!1,W=d(F,O,C);r!==W&&(r=W,c(r.object)),J=p(v,F,O,H),J&&g(v,F,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(v,C,O,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,C,O){let F=O.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let J=H[C.id];J===void 0&&(J={},H[C.id]=J);let W=J[F];return W===void 0&&(W=f(l()),J[F]=W),W}function f(v){let C=[],O=[],F=[];for(let H=0;H<e;H++)C[H]=0,O[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:v,attributes:{},index:null}}function p(v,C,O,F){let H=r.attributes,J=C.attributes,W=0,j=O.getAttributes();for(let V in j)if(j[V].location>=0){let dt=H[V],xt=J[V];if(xt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),dt===void 0||dt.attribute!==xt||xt&&dt.data!==xt.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(v,C,O,F){let H={},J=C.attributes,W=0,j=O.getAttributes();for(let V in j)if(j[V].location>=0){let dt=J[V];dt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(dt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(dt=v.instanceColor));let xt={};xt.attribute=dt,dt&&dt.data&&(xt.data=dt.data),H[V]=xt,W++}r.attributes=H,r.attributesNum=W,r.index=F}function _(){let v=r.newAttributes;for(let C=0,O=v.length;C<O;C++)v[C]=0}function m(v){u(v,0)}function u(v,C){let O=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;O[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),H[v]!==C&&(i.vertexAttribDivisor(v,C),H[v]=C)}function E(){let v=r.newAttributes,C=r.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==v[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function M(v,C,O,F,H,J,W){W===!0?i.vertexAttribIPointer(v,C,O,H,J):i.vertexAttribPointer(v,C,O,F,H,J)}function x(v,C,O,F){_();let H=F.attributes,J=O.getAttributes(),W=C.defaultAttributeValues;for(let j in J){let V=J[j];if(V.location>=0){let st=H[j];if(st===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),st!==void 0){let dt=st.normalized,xt=st.itemSize,nt=t.get(st);if(nt===void 0)continue;let Bt=nt.buffer,X=nt.type,Q=nt.bytesPerElement,gt=X===i.INT||X===i.UNSIGNED_INT||st.gpuType===Wo;if(st.isInterleavedBufferAttribute){let it=st.data,ht=it.stride,vt=st.offset;if(it.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)u(V.location+Pt,it.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Pt=0;Pt<V.locationSize;Pt++)M(V.location+Pt,xt/V.locationSize,X,dt,ht*Q,(vt+xt/V.locationSize*Pt)*Q,gt)}else{if(st.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)u(V.location+it,st.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<V.locationSize;it++)m(V.location+it);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let it=0;it<V.locationSize;it++)M(V.location+it,xt/V.locationSize,X,dt,xt*Q,xt/V.locationSize*it*Q,gt)}}else if(W!==void 0){let dt=W[j];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(V.location,dt);break;case 3:i.vertexAttrib3fv(V.location,dt);break;case 4:i.vertexAttrib4fv(V.location,dt);break;default:i.vertexAttrib1fv(V.location,dt)}}}}E()}function R(){P();for(let v in n){let C=n[v];for(let O in C){let F=C[O];for(let H in F)h(F[H].object),delete F[H];delete C[O]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let O in C){let F=C[O];for(let H in F)h(F[H].object),delete F[H];delete C[O]}delete n[v.id]}function A(v){for(let C in n){let O=n[C];if(O[v.id]===void 0)continue;let F=O[v.id];for(let H in F)h(F[H].object),delete F[H];delete O[v.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function ep(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function np(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function ip(i){let t=this,e=null,n=0,s=!1,r=!1,a=new In,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,M=E*4,x=u.clippingState||null;l.value=x,x=h(g,f,M,p);for(let R=0;R!==M;++R)x[R]=e[R];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let u=p+_*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,x=p;M!==_;++M,x+=4)a.copy(d[M]).applyMatrix4(E,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function sp(i){let t=new WeakMap;function e(a,o){return o===Ca?a.mapping=ki:o===Pa&&(a.mapping=Hi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ca||o===Pa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new co(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qi=class extends pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Di=4,Nl=[.125,.215,.35,.446,.526,.582],ci=20,da=new qi,Fl=new Rt,fa=null,pa=0,ma=0,ga=!1,oi=(1+Math.sqrt(5))/2,Pi=1/oi,Ol=[new I(-oi,Pi,0),new I(oi,Pi,0),new I(-Pi,0,oi),new I(Pi,0,oi),new I(0,oi,-Pi),new I(0,oi,Pi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Yi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:gn,format:fn,colorSpace:ji,depthBuffer:!1},s=Bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rp(r)),this._blurMaterial=ap(r,t,e)}return s}_compileMaterial(t){let e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,s){let o=new De(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Fl),h.toneMapping=Yn,h.autoClear=!1;let p=new Ge({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Vt(new je,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Fl),_=!0);for(let u=0;u<6;u++){let E=u%3;E===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):E===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let M=this._cubeSize;Zs(s,E*M,u>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ki||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Zs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ol[(s-r-1)%Ol.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Vt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ci-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);let u=[],E=0;for(let A=0;A<ci;++A){let P=A/_,b=Math.exp(-P*P/2);u.push(b),A===0?E+=b:A<m&&(E+=2*b)}for(let A=0;A<u.length;A++)u[A]=u[A]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let x=this._sizeLods[s],R=3*x*(s>M-Di?s-M+Di:0),T=4*(this._cubeSize-x);Zs(e,R,T,3*x,2*x),l.setRenderTarget(e),l.render(d,da)}};function rp(i){let t=[],e=[],n=[],s=i,r=i-Di+1+Nl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Di?l=Nl[a-i+Di-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,u=1,E=new Float32Array(_*g*p),M=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,P=T>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];E.set(b,_*g*T),M.set(f,m*g*T);let v=[T,T,T,T,T,T];x.set(v,u*g*T)}let R=new we;R.setAttribute("position",new Te(E,_)),R.setAttribute("uv",new Te(M,m)),R.setAttribute("faceIndex",new Te(x,u)),t.push(R),s>Di&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bl(i,t,e){let n=new Ve(i,t,e);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ap(i,t,e){let n=new Float32Array(ci),s=new I(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function zl(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function kl(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function op(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ca||l===Pa,h=l===ki||l===Hi;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Yi(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Yi(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function lp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cp(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let _=p[g];for(let m=0,u=_.length;m<u;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let E=p.array;_=p.version;for(let M=0,x=E.length;M<x;M+=3){let R=E[M+0],T=E[M+1],A=E[M+2];f.push(R,T,T,A,A,R)}}else if(g!==void 0){let E=g.array;_=g.version;for(let M=0,x=E.length/3-1;M<x;M+=3){let R=M+0,T=M+1,A=M+2;f.push(R,T,T,A,A,R)}}else return;let m=new(Ac(f)?fr:dr)(f,1);m.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function hp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let u=0;for(let E=0;E<g;E++)u+=p[E]*_[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function up(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dp(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*R*4*d),A=new cr(T,x,R,d);A.type=Mn,A.needsUpdate=!0;let P=M*4;for(let v=0;v<d;v++){let C=m[v],O=u[v],F=E[v],H=x*R*4*v;for(let J=0;J<C.count;J++){let W=J*P;p===!0&&(s.fromBufferAttribute(C,J),T[H+W+0]=s.x,T[H+W+1]=s.y,T[H+W+2]=s.z,T[H+W+3]=0),g===!0&&(s.fromBufferAttribute(O,J),T[H+W+4]=s.x,T[H+W+5]=s.y,T[H+W+6]=s.z,T[H+W+7]=0),_===!0&&(s.fromBufferAttribute(F,J),T[H+W+8]=s.x,T[H+W+9]=s.y,T[H+W+10]=s.z,T[H+W+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Mt(x,R)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var gr=class extends qe{constructor(t,e,n,s,r,a,o,l,c,h=Ni){if(h!==Ni&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=fi),n===void 0&&h===Gi&&(n=Vi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ic=new qe,Hl=new gr(1,1),Lc=new cr,Dc=new oo,Uc=new mr,Vl=[],Gl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),ql=new Float32Array(4);function es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ir(i,t){let e=Gl[t];e===void 0&&(e=new Int32Array(t),Gl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;ql.set(n),i.uniformMatrix2fv(this.addr,!1,ql),Re(e,n)}}function vp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Xl.set(n),i.uniformMatrix3fv(this.addr,!1,Xl),Re(e,n)}}function yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Wl.set(n),i.uniformMatrix4fv(this.addr,!1,Wl),Re(e,n)}}function Mp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Cp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hl.compareFunction=wc,r=Hl):r=Ic,e.setTexture2D(t||r,s)}function Pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dc,s)}function Ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uc,s)}function Lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lc,s)}function Dp(i){switch(i){case 5126:return pp;case 35664:return mp;case 35665:return gp;case 35666:return _p;case 35674:return xp;case 35675:return vp;case 35676:return yp;case 5124:case 35670:return Mp;case 35667:case 35671:return Sp;case 35668:case 35672:return bp;case 35669:case 35673:return Ep;case 5125:return Tp;case 36294:return wp;case 36295:return Ap;case 36296:return Rp;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Lp}}function Up(i,t){i.uniform1fv(this.addr,t)}function Np(i,t){let e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function Fp(i,t){let e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function Op(i,t){let e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function Bp(i,t){let e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zp(i,t){let e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kp(i,t){let e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hp(i,t){i.uniform1iv(this.addr,t)}function Vp(i,t){i.uniform2iv(this.addr,t)}function Gp(i,t){i.uniform3iv(this.addr,t)}function Wp(i,t){i.uniform4iv(this.addr,t)}function Xp(i,t){i.uniform1uiv(this.addr,t)}function qp(i,t){i.uniform2uiv(this.addr,t)}function Yp(i,t){i.uniform3uiv(this.addr,t)}function Zp(i,t){i.uniform4uiv(this.addr,t)}function Jp(i,t,e){let n=this.cache,s=t.length,r=Ir(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ic,r[a])}function $p(i,t,e){let n=this.cache,s=t.length,r=Ir(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dc,r[a])}function Kp(i,t,e){let n=this.cache,s=t.length,r=Ir(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Uc,r[a])}function Qp(i,t,e){let n=this.cache,s=t.length,r=Ir(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lc,r[a])}function jp(i){switch(i){case 5126:return Up;case 35664:return Np;case 35665:return Fp;case 35666:return Op;case 35674:return Bp;case 35675:return zp;case 35676:return kp;case 5124:case 35670:return Hp;case 35667:case 35671:return Vp;case 35668:case 35672:return Gp;case 35669:case 35673:return Wp;case 5125:return Xp;case 36294:return qp;case 36295:return Yp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Qp}}var ho=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dp(e.type)}},uo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jp(e.type)}},fo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_a=/(\w+)(\])?(\[|\.)?/g;function Yl(i,t){i.seq.push(t),i.map[t.id]=t}function tm(i,t,e){let n=i.name,s=n.length;for(_a.lastIndex=0;;){let r=_a.exec(n),a=_a.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yl(e,c===void 0?new ho(o,i,t):new uo(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new fo(o),Yl(e,d)),e=d}}}var Oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var em=37297,nm=0;function im(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jl=new Ht;function sm(i){Jt._getMatrix(Jl,Jt.workingColorSpace,i);let t=`mat3( ${Jl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $l(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+im(i.getShaderSource(t),a)}else return s}function rm(i,t){let e=sm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function am(i,t){let e;switch(t){case zo:e="Linear";break;case ko:e="Reinhard";break;case Ho:e="Cineon";break;case Es:e="ACESFilmic";break;case Vo:e="AgX";break;case Go:e="Neutral";break;case Sh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Js=new I;function om(){Jt.getLuminanceCoefficients(Js);let i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function cm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ms(i){return i!==""}function Kl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ql(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var um=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(i){return i.replace(um,fm)}var dm=new Map;function fm(i,t){let e=Gt[t];if(e===void 0){let n=dm.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return po(e)}var pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(i){return i.replace(pm,mm)}function mm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function gm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function _m(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:t="ENVMAP_TYPE_CUBE";break;case Rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hi&&(t="ENVMAP_MODE_REFRACTION"),t}function vm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case yh:t="ENVMAP_BLENDING_MIX";break;case Mh:t="ENVMAP_BLENDING_ADD";break}return t}function ym(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gm(e),c=_m(e),h=xm(e),d=vm(e),f=ym(e),p=lm(e),g=cm(r),_=s.createProgram(),m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),u.length>0&&(u+=`
`)):(m=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),u=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,rm("linearToOutputTexel",e.outputColorSpace),om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),a=po(a),a=Kl(a,e),a=Ql(a,e),o=po(o),o=Kl(o,e),o=Ql(o,e),a=jl(a),o=jl(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=E+m+a,x=E+u+o,R=Zl(s,s.VERTEX_SHADER,M),T=Zl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(T).trim(),J=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let j=$l(s,R,"vertex"),V=$l(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+j+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(W=!1);W&&(C.diagnostics={runnable:J,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:u}})}s.deleteShader(R),s.deleteShader(T),P=new Oi(s,_),b=hm(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,em)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var Sm=0,mo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new go(t),e.set(t,n)),n}},go=class{constructor(t){this.id=Sm++,this.code=t,this.usedTimes=0}};function bm(i,t,e,n,s,r,a){let o=new ur,l=new mo,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,C,O,F){let H=O.fog,J=F.geometry,W=b.isMeshStandardMaterial?O.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),V=j&&j.mapping===Rr?j.image.height:null,st=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let dt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xt=dt!==void 0?dt.length:0,nt=0;J.morphAttributes.position!==void 0&&(nt=1),J.morphAttributes.normal!==void 0&&(nt=2),J.morphAttributes.color!==void 0&&(nt=3);let Bt,X,Q,gt;if(st){let Kt=vn[st];Bt=Kt.vertexShader,X=Kt.fragmentShader}else Bt=b.vertexShader,X=b.fragmentShader,l.update(b),Q=l.getVertexShaderID(b),gt=l.getFragmentShaderID(b);let it=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),vt=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,$t=!!b.map,Yt=!!b.matcap,fe=!!j,N=!!b.aoMap,Ne=!!b.lightMap,Zt=!!b.bumpMap,qt=!!b.normalMap,At=!!b.displacementMap,ee=!!b.emissiveMap,Ct=!!b.metalnessMap,w=!!b.roughnessMap,y=b.anisotropy>0,B=b.clearcoat>0,Z=b.dispersion>0,$=b.iridescence>0,q=b.sheen>0,St=b.transmission>0,lt=y&&!!b.anisotropyMap,ft=B&&!!b.clearcoatMap,Wt=B&&!!b.clearcoatNormalMap,tt=B&&!!b.clearcoatRoughnessMap,pt=$&&!!b.iridescenceMap,It=$&&!!b.iridescenceThicknessMap,Dt=q&&!!b.sheenColorMap,mt=q&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,Ot=!!b.specularColorMap,ae=!!b.specularIntensityMap,L=St&&!!b.transmissionMap,at=St&&!!b.thicknessMap,G=!!b.gradientMap,Y=!!b.alphaMap,ut=b.alphaTest>0,ct=!!b.alphaHash,Nt=!!b.extensions,Qt=Yn;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let ye={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Bt,fragmentShader:X,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:vt,instancingColor:vt&&F.instanceColor!==null,instancingMorph:vt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ji,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:Yt,envMap:fe,envMapMode:fe&&j.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Ne,bumpMap:Zt,normalMap:qt,displacementMap:f&&At,emissiveMap:ee,normalMapObjectSpace:qt&&b.normalMapType===wh,normalMapTangentSpace:qt&&b.normalMapType===Tc,metalnessMap:Ct,roughnessMap:w,anisotropy:y,anisotropyMap:lt,clearcoat:B,clearcoatMap:ft,clearcoatNormalMap:Wt,clearcoatRoughnessMap:tt,dispersion:Z,iridescence:$,iridescenceMap:pt,iridescenceThicknessMap:It,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:mt,specularMap:Xt,specularColorMap:Ot,specularIntensityMap:ae,transmission:St,transmissionMap:L,thicknessMap:at,gradientMap:G,opaque:b.transparent===!1&&b.blending===Ui&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:ut,alphaHash:ct,combine:b.combine,mapUv:$t&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:Ne&&_(b.lightMap.channel),bumpMapUv:Zt&&_(b.bumpMap.channel),normalMapUv:qt&&_(b.normalMap.channel),displacementMapUv:At&&_(b.displacementMap.channel),emissiveMapUv:ee&&_(b.emissiveMap.channel),metalnessMapUv:Ct&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:lt&&_(b.anisotropyMap.channel),clearcoatMapUv:ft&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(b.sheenRoughnessMap.channel),specularMapUv:Xt&&_(b.specularMap.channel),specularColorMapUv:Ot&&_(b.specularColorMap.channel),specularIntensityMapUv:ae&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:at&&_(b.thicknessMap.channel),alphaMapUv:Y&&_(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(qt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&($t||Y),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ht,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:nt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===se,decodeVideoTextureEmissive:ee&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===dn,flipSided:b.side===ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function u(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)v.push(C),v.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(E(v,b),M(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function E(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function M(b,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let v=g[b.type],C;if(v){let O=vn[v];C=jn.clone(O.uniforms)}else C=b.uniforms;return C}function R(b,v){let C;for(let O=0,F=h.length;O<F;O++){let H=h[O];if(H.cacheKey===v){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Mm(i,v,b,r),h.push(C)),C}function T(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function Em(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ec(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,g,_,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function o(d,f,p,g,_,m){let u=a(d,f,p,g,_,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,g,_,m){let u=a(d,f,p,g,_,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||Tm),n.length>1&&n.sort(f||ec),s.length>1&&s.sort(f||ec)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function wm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nc,i.set(n,[a])):s>=r.length?(a=new nc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Am(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Rt};break;case"SpotLight":e={position:new I,direction:new I,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Rm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cm=0;function Pm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Im(i){let t=new Am,e=Rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new le,a=new le;function o(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,E=0,M=0,x=0,R=0,T=0,A=0;c.sort(Pm);for(let b=0,v=c.length;b<v;b++){let C=c[b],O=C.color,F=C.intensity,H=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*F,d+=O.g*F,f+=O.b*F;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],F);A++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,V=e.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=W,p++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(O).multiplyScalar(F),W.distance=H,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[_]=W;let j=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,j.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=j.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=J,x++}_++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(O).multiplyScalar(F),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=W,m++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let j=C.shadow,V=e.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=W,g++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(F),W.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[u]=W,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=A,n.version=Cm++)}function l(c,h){let d=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let u=0,E=c.length;u<E;u++){let M=c[u];if(M.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function ic(i){let t=new Im(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ic(i),t.set(s,[o])):r>=a.length?(o=new ic(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var _o=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Um=`uniform sampler2D shadow_pass;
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
}`;function Nm(i,t,e){let n=new ys,s=new Mt,r=new Mt,a=new oe,o=new _o({depthPacking:Th}),l=new xo,c={},h=e.maxTextureSize,d={[Zn]:ze,[ze]:Zn,[dn]:dn},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Dm,fragmentShader:Um}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let u=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Sn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=u!==Pn&&this.type===Pn,H=u===Pn&&this.type!==Pn;for(let J=0,W=T.length;J<W;J++){let j=T[J],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||F===!0||H===!0){let xt=this.type!==Pn?{minFilter:Qe,magFilter:Qe}:{};V.map!==null&&V.map.dispose(),V.map=new Ve(s.x,s.y,xt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let dt=V.getViewportCount();for(let xt=0;xt<dt;xt++){let nt=V.getViewport(xt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),O.viewport(a),V.updateMatrices(j,xt),n=V.getFrustum(),x(A,P,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Pn&&E(V,P),V.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,C)};function E(T,A){let P=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ve(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,p,_,null)}function M(T,A,P,b){let v=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=v.uuid,F=A.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let J=H[F];J===void 0&&(J=v.clone(),H[F]=J,A.addEventListener("dispose",R)),v=J}if(v.visible=A.visible,v.wireframe=A.wireframe,b===Pn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=P}return v}function x(T,A,P,b,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let F=t.update(T),H=T.material;if(Array.isArray(H)){let J=F.groups;for(let W=0,j=J.length;W<j;W++){let V=J[W],st=H[V.materialIndex];if(st&&st.visible){let dt=M(T,st,b,v);T.onBeforeShadow(i,T,A,P,F,dt,V),i.renderBufferDirect(P,null,F,dt,T,V),T.onAfterShadow(i,T,A,P,F,dt,V)}}}else if(H.visible){let J=M(T,H,b,v);T.onBeforeShadow(i,T,A,P,F,J,null),i.renderBufferDirect(P,null,F,J,T,null),T.onAfterShadow(i,T,A,P,F,J,null)}}let O=T.children;for(let F=0,H=O.length;F<H;F++)x(O[F],A,P,b,v)}function R(T){T.target.removeEventListener("dispose",R);for(let P in c){let b=c[P],v=T.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var Fm={[Sa]:ba,[Ea]:Aa,[Ta]:Ra,[zi]:wa,[ba]:Sa,[Aa]:Ea,[Ra]:Ta,[wa]:zi};function Om(i,t){function e(){let L=!1,at=new oe,G=null,Y=new oe(0,0,0,0);return{setMask:function(ut){G!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),G=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ct,Nt,Qt,ye){ye===!0&&(ut*=Qt,ct*=Qt,Nt*=Qt),at.set(ut,ct,Nt,Qt),Y.equals(at)===!1&&(i.clearColor(ut,ct,Nt,Qt),Y.copy(at))},reset:function(){L=!1,G=null,Y.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,G=null,Y=null,ut=null;return{setReversed:function(ct){if(at!==ct){let Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=ut;ut=null,this.setClear(Qt)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?it(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(ct){G!==ct&&!L&&(i.depthMask(ct),G=ct)},setFunc:function(ct){if(at&&(ct=Fm[ct]),Y!==ct){switch(ct){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=ct}},setLocked:function(ct){L=ct},setClear:function(ct){ut!==ct&&(at&&(ct=1-ct),i.clearDepth(ct),ut=ct)},reset:function(){L=!1,G=null,Y=null,ut=null,at=!1}}}function s(){let L=!1,at=null,G=null,Y=null,ut=null,ct=null,Nt=null,Qt=null,ye=null;return{setTest:function(Kt){L||(Kt?it(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Kt){at!==Kt&&!L&&(i.stencilMask(Kt),at=Kt)},setFunc:function(Kt,Pe,Ye){(G!==Kt||Y!==Pe||ut!==Ye)&&(i.stencilFunc(Kt,Pe,Ye),G=Kt,Y=Pe,ut=Ye)},setOp:function(Kt,Pe,Ye){(ct!==Kt||Nt!==Pe||Qt!==Ye)&&(i.stencilOp(Kt,Pe,Ye),ct=Kt,Nt=Pe,Qt=Ye)},setLocked:function(Kt){L=Kt},setClear:function(Kt){ye!==Kt&&(i.clearStencil(Kt),ye=Kt)},reset:function(){L=!1,at=null,G=null,Y=null,ut=null,ct=null,Nt=null,Qt=null,ye=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,E=null,M=null,x=null,R=null,T=null,A=new Rt(0,0,0),P=0,b=!1,v=null,C=null,O=null,F=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=j>=2);let st=null,dt={},xt=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),Bt=new oe().fromArray(xt),X=new oe().fromArray(nt);function Q(L,at,G,Y){let ut=new Uint8Array(4),ct=i.createTexture();i.bindTexture(L,ct),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<G;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(at+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ct}let gt={};gt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(zi),Zt(!1),qt(rl),it(i.CULL_FACE),N(Sn);function it(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ht(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function vt(L,at){return d[L]!==at?(i.bindFramebuffer(L,at),d[L]=at,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=at),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Pt(L,at){let G=p,Y=!1;if(L){G=f.get(at),G===void 0&&(G=[],f.set(at,G));let ut=L.textures;if(G.length!==ut.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Nt=ut.length;ct<Nt;ct++)G[ct]=i.COLOR_ATTACHMENT0+ct;G.length=ut.length,Y=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,Y=!0);Y&&i.drawBuffers(G)}function $t(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Yt={[li]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};Yt[rh]=i.MIN,Yt[ah]=i.MAX;let fe={[oh]:i.ZERO,[lh]:i.ONE,[ch]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[_h]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function N(L,at,G,Y,ut,ct,Nt,Qt,ye,Kt){if(L===Sn){_===!0&&(ht(i.BLEND),_=!1);return}if(_===!1&&(it(i.BLEND),_=!0),L!==nh){if(L!==m||Kt!==b){if((u!==li||x!==li)&&(i.blendEquation(i.FUNC_ADD),u=li,x=li),Kt)switch(L){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,M=null,R=null,T=null,A.set(0,0,0),P=0,m=L,b=Kt}return}ut=ut||at,ct=ct||G,Nt=Nt||Y,(at!==u||ut!==x)&&(i.blendEquationSeparate(Yt[at],Yt[ut]),u=at,x=ut),(G!==E||Y!==M||ct!==R||Nt!==T)&&(i.blendFuncSeparate(fe[G],fe[Y],fe[ct],fe[Nt]),E=G,M=Y,R=ct,T=Nt),(Qt.equals(A)===!1||ye!==P)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ye),A.copy(Qt),P=ye),m=L,b=!1}function Ne(L,at){L.side===dn?ht(i.CULL_FACE):it(i.CULL_FACE);let G=L.side===ze;at&&(G=!G),Zt(G),L.blending===Ui&&L.transparent===!1?N(Sn):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Y=L.stencilWrite;o.setTest(Y),Y&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(L){v!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),v=L)}function qt(L){L!==th?(it(i.CULL_FACE),L!==C&&(L===rl?i.cullFace(i.BACK):L===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=L}function At(L){L!==O&&(W&&i.lineWidth(L),O=L)}function ee(L,at,G){L?(it(i.POLYGON_OFFSET_FILL),(F!==at||H!==G)&&(i.polygonOffset(at,G),F=at,H=G)):ht(i.POLYGON_OFFSET_FILL)}function Ct(L){L?it(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+J-1),st!==L&&(i.activeTexture(L),st=L)}function y(L,at,G){G===void 0&&(st===null?G=i.TEXTURE0+J-1:G=st);let Y=dt[G];Y===void 0&&(Y={type:void 0,texture:void 0},dt[G]=Y),(Y.type!==L||Y.texture!==at)&&(st!==G&&(i.activeTexture(G),st=G),i.bindTexture(L,at||gt[L]),Y.type=L,Y.texture=at)}function B(){let L=dt[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(L){Bt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Bt.copy(L))}function mt(L){X.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Xt(L,at){let G=c.get(at);G===void 0&&(G=new WeakMap,c.set(at,G));let Y=G.get(L);Y===void 0&&(Y=i.getUniformBlockIndex(at,L.name),G.set(L,Y))}function Ot(L,at){let Y=c.get(at).get(L);l.get(at)!==Y&&(i.uniformBlockBinding(at,Y,L.__bindingPointIndex),l.set(at,Y))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,dt={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,E=null,M=null,x=null,R=null,T=null,A=new Rt(0,0,0),P=0,b=!1,v=null,C=null,O=null,F=null,H=null,Bt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:ht,bindFramebuffer:vt,drawBuffers:Pt,useProgram:$t,setBlending:N,setMaterial:Ne,setFlipSided:Zt,setCullFace:qt,setLineWidth:At,setPolygonOffset:ee,setScissorTest:Ct,activeTexture:w,bindTexture:y,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:$,texImage2D:pt,texImage3D:It,updateUBOMapping:Xt,uniformBlockBinding:Ot,texStorage2D:Wt,texStorage3D:tt,texSubImage2D:q,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:ft,scissor:Dt,viewport:mt,reset:ae}}function sc(i,t,e,n){let s=Bm(n);switch(e){case vc:return i*t;case Mc:return i*t;case Sc:return i*t*2;case Yo:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case yc:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Na:return Math.max(i,16)*Math.max(t,8)/4;case La:case Ua:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sr:case ja:case to:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(i){switch(i){case Nn:case gc:return{byteLength:1,components:1};case vs:case _c:case gn:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case fi:case Wo:case Mn:return{byteLength:4,components:1};case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return p?new OffscreenCanvas(w,y):or("canvas")}function _(w,y,B){let Z=1,$=Ct(w);if(($.width>B||$.height>B)&&(Z=B/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(Z*$.width),St=Math.floor(Z*$.height);d===void 0&&(d=g(q,St));let lt=y?g(q,St):d;return lt.width=q,lt.height=St,lt.getContext("2d").drawImage(w,0,0,q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+St+")."),lt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,y,B,Z,$=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=y;if(y===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),y===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),y===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),y===i.RGBA){let St=$?Cr:Jt.getTransfer(Z);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=St===se?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(w,y){let B;return w?y===null||y===fi||y===Vi?B=i.DEPTH24_STENCIL8:y===Mn?B=i.DEPTH32F_STENCIL8:y===vs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===fi||y===Vi?B=i.DEPTH_COMPONENT24:y===Mn?B=i.DEPTH_COMPONENT32F:y===vs&&(B=i.DEPTH_COMPONENT16),B}function R(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qe&&w.minFilter!==yn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){let y=w.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function A(w){let y=w.target;y.removeEventListener("dispose",A),v(y)}function P(w){let y=n.get(w);if(y.__webglInit===void 0)return;let B=w.source,Z=f.get(B);if(Z){let $=Z[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(w),Object.keys(Z).length===0&&f.delete(B)}n.remove(w)}function b(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let B=w.source,Z=f.get(B);delete Z[y.__cacheKey],a.memory.textures--}function v(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let $=0;$<y.__webglFramebuffer[Z].length;$++)i.deleteFramebuffer(y.__webglFramebuffer[Z][$]);else i.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[Z]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=w.textures;for(let Z=0,$=B.length;Z<$;Z++){let q=n.get(B[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(w)}let C=0;function O(){C=0}function F(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function H(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function J(w,y){let B=n.get(w);if(w.isVideoTexture&&At(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,w,y);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function W(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){X(B,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function j(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){X(B,w,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function V(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Q(B,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let st={[di]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},dt={[Qe]:i.NEAREST,[bh]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},xt={[Ah]:i.NEVER,[Dh]:i.ALWAYS,[Rh]:i.LESS,[wc]:i.LEQUAL,[Ch]:i.EQUAL,[Lh]:i.GEQUAL,[Ph]:i.GREATER,[Ih]:i.NOTEQUAL};function nt(w,y){if(y.type===Mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===yn||y.magFilter===Wr||y.magFilter===Cs||y.magFilter===ui||y.minFilter===yn||y.minFilter===Wr||y.minFilter===Cs||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,st[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,st[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,st[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,dt[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qe||y.minFilter!==Cs&&y.minFilter!==ui||y.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Bt(w,y){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));let Z=y.source,$=f.get(Z);$===void 0&&($={},f.set(Z,$));let q=H(y);if(q!==w.__cacheKey){$[q]===void 0&&($[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[q].usedTimes++;let St=$[w.__cacheKey];St!==void 0&&($[w.__cacheKey].usedTimes--,St.usedTimes===0&&b(y)),w.__cacheKey=q,w.__webglTexture=$[q].texture}return B}function X(w,y,B){let Z=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=i.TEXTURE_3D);let $=Bt(w,y),q=y.source;e.bindTexture(Z,w.__webglTexture,i.TEXTURE0+B);let St=n.get(q);if(q.version!==St.__version||$===!0){e.activeTexture(i.TEXTURE0+B);let lt=Jt.getPrimaries(Jt.workingColorSpace),ft=y.colorSpace===qn?null:Jt.getPrimaries(y.colorSpace),Wt=y.colorSpace===qn||lt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let tt=_(y.image,!1,s.maxTextureSize);tt=ee(y,tt);let pt=r.convert(y.format,y.colorSpace),It=r.convert(y.type),Dt=M(y.internalFormat,pt,It,y.colorSpace,y.isVideoTexture);nt(Z,y);let mt,Xt=y.mipmaps,Ot=y.isVideoTexture!==!0,ae=St.__version===void 0||$===!0,L=q.dataReady,at=R(y,tt);if(y.isDepthTexture)Dt=x(y.format===Gi,y.type),ae&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,Dt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,pt,It,null));else if(y.isDataTexture)if(Xt.length>0){Ot&&ae&&e.texStorage2D(i.TEXTURE_2D,at,Dt,Xt[0].width,Xt[0].height);for(let G=0,Y=Xt.length;G<Y;G++)mt=Xt[G],Ot?L&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,It,mt.data):e.texImage2D(i.TEXTURE_2D,G,Dt,mt.width,mt.height,0,pt,It,mt.data);y.generateMipmaps=!1}else Ot?(ae&&e.texStorage2D(i.TEXTURE_2D,at,Dt,tt.width,tt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,pt,It,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,pt,It,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ot&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Dt,Xt[0].width,Xt[0].height,tt.depth);for(let G=0,Y=Xt.length;G<Y;G++)if(mt=Xt[G],y.format!==fn)if(pt!==null)if(Ot){if(L)if(y.layerUpdates.size>0){let ut=sc(mt.width,mt.height,y.format,y.type);for(let ct of y.layerUpdates){let Nt=mt.data.subarray(ct*ut/mt.data.BYTES_PER_ELEMENT,(ct+1)*ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ct,mt.width,mt.height,1,pt,Nt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,tt.depth,pt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Dt,mt.width,mt.height,tt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,tt.depth,pt,It,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Dt,mt.width,mt.height,tt.depth,0,pt,It,mt.data)}else{Ot&&ae&&e.texStorage2D(i.TEXTURE_2D,at,Dt,Xt[0].width,Xt[0].height);for(let G=0,Y=Xt.length;G<Y;G++)mt=Xt[G],y.format!==fn?pt!==null?Ot?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Dt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,It,mt.data):e.texImage2D(i.TEXTURE_2D,G,Dt,mt.width,mt.height,0,pt,It,mt.data)}else if(y.isDataArrayTexture)if(Ot){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Dt,tt.width,tt.height,tt.depth),L)if(y.layerUpdates.size>0){let G=sc(tt.width,tt.height,y.format,y.type);for(let Y of y.layerUpdates){let ut=tt.data.subarray(Y*G/tt.data.BYTES_PER_ELEMENT,(Y+1)*G/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,tt.width,tt.height,1,pt,It,ut)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,It,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,tt.width,tt.height,tt.depth,0,pt,It,tt.data);else if(y.isData3DTexture)Ot?(ae&&e.texStorage3D(i.TEXTURE_3D,at,Dt,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,It,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,tt.width,tt.height,tt.depth,0,pt,It,tt.data);else if(y.isFramebufferTexture){if(ae)if(Ot)e.texStorage2D(i.TEXTURE_2D,at,Dt,tt.width,tt.height);else{let G=tt.width,Y=tt.height;for(let ut=0;ut<at;ut++)e.texImage2D(i.TEXTURE_2D,ut,Dt,G,Y,0,pt,It,null),G>>=1,Y>>=1}}else if(Xt.length>0){if(Ot&&ae){let G=Ct(Xt[0]);e.texStorage2D(i.TEXTURE_2D,at,Dt,G.width,G.height)}for(let G=0,Y=Xt.length;G<Y;G++)mt=Xt[G],Ot?L&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,pt,It,mt):e.texImage2D(i.TEXTURE_2D,G,Dt,pt,It,mt);y.generateMipmaps=!1}else if(Ot){if(ae){let G=Ct(tt);e.texStorage2D(i.TEXTURE_2D,at,Dt,G.width,G.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,It,tt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,pt,It,tt);m(y)&&u(Z),St.__version=q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Q(w,y,B){if(y.image.length!==6)return;let Z=Bt(w,y),$=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let q=n.get($);if($.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);let St=Jt.getPrimaries(Jt.workingColorSpace),lt=y.colorSpace===qn?null:Jt.getPrimaries(y.colorSpace),ft=y.colorSpace===qn||St===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Wt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let Y=0;Y<6;Y++)!Wt&&!tt?pt[Y]=_(y.image[Y],!0,s.maxCubemapSize):pt[Y]=tt?y.image[Y].image:y.image[Y],pt[Y]=ee(y,pt[Y]);let It=pt[0],Dt=r.convert(y.format,y.colorSpace),mt=r.convert(y.type),Xt=M(y.internalFormat,Dt,mt,y.colorSpace),Ot=y.isVideoTexture!==!0,ae=q.__version===void 0||Z===!0,L=$.dataReady,at=R(y,It);nt(i.TEXTURE_CUBE_MAP,y);let G;if(Wt){Ot&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Xt,It.width,It.height);for(let Y=0;Y<6;Y++){G=pt[Y].mipmaps;for(let ut=0;ut<G.length;ut++){let ct=G[ut];y.format!==fn?Dt!==null?Ot?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,ct.width,ct.height,Dt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,Xt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,ct.width,ct.height,Dt,mt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,Xt,ct.width,ct.height,0,Dt,mt,ct.data)}}}else{if(G=y.mipmaps,Ot&&ae){G.length>0&&at++;let Y=Ct(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Xt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(tt){Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pt[Y].width,pt[Y].height,Dt,mt,pt[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,pt[Y].width,pt[Y].height,0,Dt,mt,pt[Y].data);for(let ut=0;ut<G.length;ut++){let Nt=G[ut].image[Y].image;Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Nt.width,Nt.height,Dt,mt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,Xt,Nt.width,Nt.height,0,Dt,mt,Nt.data)}}else{Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Dt,mt,pt[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,Dt,mt,pt[Y]);for(let ut=0;ut<G.length;ut++){let ct=G[ut];Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Dt,mt,ct.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,Xt,Dt,mt,ct.image[Y])}}}m(y)&&u(i.TEXTURE_CUBE_MAP),q.__version=$.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function gt(w,y,B,Z,$,q){let St=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),ft=M(B.internalFormat,St,lt,B.colorSpace),Wt=n.get(y),tt=n.get(B);if(tt.__renderTarget=y,!Wt.__hasExternalTextures){let pt=Math.max(1,y.width>>q),It=Math.max(1,y.height>>q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,q,ft,pt,It,y.depth,0,St,lt,null):e.texImage2D($,q,ft,pt,It,0,St,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,$,tt.__webglTexture,0,Zt(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,$,tt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let Z=y.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,q=x(y.stencilBuffer,$),St=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Zt(y);qt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,q,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,w)}else{let Z=y.textures;for(let $=0;$<Z.length;$++){let q=Z[$],St=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),ft=M(q.internalFormat,St,lt,q.colorSpace),Wt=Zt(y);B&&qt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,ft,y.width,y.height):qt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ft,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let $=Z.__webglTexture,q=Zt(y);if(y.depthTexture.format===Ni)qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(y.depthTexture.format===Gi)qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function vt(w){let y=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=Z}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ht(y.__webglFramebuffer,w)}else if(B){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=i.createRenderbuffer(),it(y.__webglDepthbuffer[Z],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),it(y.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(w,y,B){let Z=n.get(w);y!==void 0&&gt(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&vt(w)}function $t(w){let y=w.texture,B=n.get(w),Z=n.get(y);w.addEventListener("dispose",A);let $=w.textures,q=w.isWebGLCubeRenderTarget===!0,St=$.length>1;if(St||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=y.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let ft=0;ft<y.mipmaps.length;ft++)B.__webglFramebuffer[lt][ft]=i.createFramebuffer()}else B.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)B.__webglFramebuffer[lt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(St)for(let lt=0,ft=$.length;lt<ft;lt++){let Wt=n.get($[lt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&qt(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<$.length;lt++){let ft=$[lt];B.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);let Wt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),pt=M(ft.internalFormat,Wt,tt,ft.colorSpace,w.isXRRenderTarget===!0),It=Zt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),it(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),nt(i.TEXTURE_CUBE_MAP,y);for(let lt=0;lt<6;lt++)if(y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)gt(B.__webglFramebuffer[lt][ft],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else gt(B.__webglFramebuffer[lt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,ft=$.length;lt<ft;lt++){let Wt=$[lt],tt=n.get(Wt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),nt(i.TEXTURE_2D,Wt),gt(B.__webglFramebuffer,w,Wt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(Wt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Z.__webglTexture),nt(lt,y),y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)gt(B.__webglFramebuffer[ft],w,y,i.COLOR_ATTACHMENT0,lt,ft);else gt(B.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,lt,0);m(y)&&u(lt),e.unbindTexture()}w.depthBuffer&&vt(w)}function Yt(w){let y=w.textures;for(let B=0,Z=y.length;B<Z;B++){let $=y[B];if(m($)){let q=E(w),St=n.get($).__webglTexture;e.bindTexture(q,St),u(q),e.unbindTexture()}}}let fe=[],N=[];function Ne(w){if(w.samples>0){if(qt(w)===!1){let y=w.textures,B=w.width,Z=w.height,$=i.COLOR_BUFFER_BIT,q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(w),lt=y.length>1;if(lt)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[ft]);let Wt=n.get(y[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,$,i.NEAREST),l===!0&&(fe.length=0,N.length=0,fe.push(i.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.resolveDepthBuffer===!1&&(fe.push(q),N.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,St.__webglColorRenderbuffer[ft]);let Wt=n.get(y[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Zt(w){return Math.min(s.maxSamples,w.samples)}function qt(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function At(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function ee(w,y){let B=w.colorSpace,Z=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==ji&&B!==qn&&(Jt.getTransfer(B)===se?(Z!==fn||$!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Ct(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=qt}function km(i,t){function e(n,s=qn){let r,a=Jt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.BYTE;if(n===_c)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===yc)return i.RGB;if(n===fn)return i.RGBA;if(n===Mc)return i.LUMINANCE;if(n===Sc)return i.LUMINANCE_ALPHA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Yo)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===bc)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===tr||n===er||n===nr||n===ir)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sr||n===ja||n===to)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sr)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===eo||n===no||n===io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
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

}`,yo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ve({vertexShader:Vm,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mo=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,_=new yo,m=e.getContextAttributes(),u=null,E=null,M=[],x=[],R=new Mt,T=null,A=new De;A.viewport=new oe;let P=new De;P.viewport=new oe;let b=[A,P],v=new vo,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=M[X];return Q===void 0&&(Q=new xs,M[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=M[X];return Q===void 0&&(Q=new xs,M[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=M[X];return Q===void 0&&(Q=new xs,M[X]=Q),Q.getHandSpace()};function F(X){let Q=x.indexOf(X.inputSource);if(Q===-1)return;let gt=M[Q];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let X=0;X<M.length;X++){let Q=x[X];Q!==null&&(x[X]=null,M[X].disconnect(Q))}C=null,O=null,_.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,E=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Ve(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,gt=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Gi:Ni,gt=m.stencil?Vi:fi);let ht={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Ve(f.textureWidth,f.textureHeight,{format:fn,type:Nn,depthTexture:new gr(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(X){for(let Q=0;Q<X.removed.length;Q++){let gt=X.removed[Q],it=x.indexOf(gt);it>=0&&(x[it]=null,M[it].disconnect(gt))}for(let Q=0;Q<X.added.length;Q++){let gt=X.added[Q],it=x.indexOf(gt);if(it===-1){for(let vt=0;vt<M.length;vt++)if(vt>=x.length){x.push(gt),it=vt;break}else if(x[vt]===null){x[vt]=gt,it=vt;break}if(it===-1)break}let ht=M[it];ht&&ht.connect(gt)}}let W=new I,j=new I;function V(X,Q,gt){W.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(gt.matrixWorld);let it=W.distanceTo(j),ht=Q.projectionMatrix.elements,vt=gt.projectionMatrix.elements,Pt=ht[14]/(ht[10]-1),$t=ht[14]/(ht[10]+1),Yt=(ht[9]+1)/ht[5],fe=(ht[9]-1)/ht[5],N=(ht[8]-1)/ht[0],Ne=(vt[8]+1)/vt[0],Zt=Pt*N,qt=Pt*Ne,At=it/(-N+Ne),ee=At*-N;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ee),X.translateZ(At),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ht[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ct=Pt+At,w=$t+At,y=Zt-ee,B=qt+(it-ee),Z=Yt*$t/w*Ct,$=fe*$t/w*Ct;X.projectionMatrix.makePerspective(y,B,Z,$,Ct,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function st(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,gt=X.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(gt=_.depthFar)),v.near=P.near=A.near=Q,v.far=P.far=A.far=gt,(C!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,O=v.far),A.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,v.layers.mask=A.layers.mask|P.layers.mask;let it=X.parent,ht=v.cameras;st(v,it);for(let vt=0;vt<ht.length;vt++)st(ht[vt],it);ht.length===2?V(v,A,P):v.projectionMatrix.copy(A.projectionMatrix),dt(X,v,it)};function dt(X,Q,gt){gt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let xt=null;function nt(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let it=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,it=!0);for(let vt=0;vt<gt.length;vt++){let Pt=gt[vt],$t=null;if(p!==null)$t=p.getViewport(Pt);else{let fe=d.getViewSubImage(f,Pt);$t=fe.viewport,vt===0&&(t.setRenderTargetTextures(E,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(E))}let Yt=b[vt];Yt===void 0&&(Yt=new De,Yt.layers.enable(vt),Yt.viewport=new oe,b[vt]=Yt),Yt.matrix.fromArray(Pt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Pt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set($t.x,$t.y,$t.width,$t.height),vt===0&&(v.matrix.copy(Yt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),it===!0&&v.cameras.push(Yt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){let vt=d.getDepthInformation(gt[0]);vt&&vt.isValid&&vt.texture&&_.init(t,vt,s.renderState)}}for(let gt=0;gt<M.length;gt++){let it=x[gt],ht=M[gt];it!==null&&ht!==void 0&&ht.update(it,Q,c||a)}xt&&xt(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Bt=new Pc;Bt.setAnimationLoop(nt),this.setAnimationLoop=function(X){xt=X},this.dispose=function(){}}},ai=new bn,Wm=new le;function Xm(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Cc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,M,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,E,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===ze&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===ze&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=t.get(u),M=E.envMap,x=E.envMapRotation;M&&(m.envMap.value=M,ai.copy(x),ai.x*=-1,ai.y*=-1,ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(ai)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,E,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ze&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){let x=M.program;n.uniformBlockBinding(E,x)}function c(E,M){let x=s[E.id];x===void 0&&(g(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(E,R);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let M=d();E.__bindingPointIndex=M;let x=i.createBuffer(),R=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let M=s[E.id],x=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=x.length;T<A;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,v=P.length;b<v;b++){let C=P[b];if(p(C,T,b,R)===!0){let O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],H=0;for(let J=0;J<F.length;J++){let W=F[J],j=_(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,O+H,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,M,x,R){let T=E.value,A=M+"_"+x;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let P=R[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(E){let M=E.uniforms,x=0,R=16;for(let A=0,P=M.length;A<P;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,C=b.length;v<C;v++){let O=b[v],F=Array.isArray(O.value)?O.value:[O.value];for(let H=0,J=F.length;H<J;H++){let W=F[H],j=_(W),V=x%R,st=V%j.boundary,dt=V+st;x+=st,dt!==0&&R-dt<j.storage&&(x+=R-dt),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=j.storage}}}let T=x%R;return T>0&&(x+=R-T),E.__size=x,E.__cache={},this}function _(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var _r=class{constructor(t={}){let{canvas:e=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,u=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=Yn,this.toneMappingExposure=1;let x=this,R=!1,T=0,A=0,P=null,b=-1,v=null,C=new oe,O=new oe,F=null,H=new Rt(0),J=0,W=e.width,j=e.height,V=1,st=null,dt=null,xt=new oe(0,0,W,j),nt=new oe(0,0,W,j),Bt=!1,X=new ys,Q=!1,gt=!1,it=new le,ht=new le,vt=new I,Pt=new oe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function fe(){return P===null?V:1}let N=n;function Ne(S,D){return e.getContext(S,D)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){let D="webgl2";if(N=Ne(D,S),N===null)throw Ne(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Zt,qt,At,ee,Ct,w,y,B,Z,$,q,St,lt,ft,Wt,tt,pt,It,Dt,mt,Xt,Ot,ae,L;function at(){Zt=new lp(N),Zt.init(),Ot=new km(N,Zt),qt=new np(N,Zt,t,Ot),At=new Om(N,Zt),qt.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),ee=new up(N),Ct=new Em,w=new zm(N,Zt,At,Ct,qt,Ot,ee),y=new sp(x),B=new op(x),Z=new _u(N),ae=new tp(N,Z),$=new cp(N,Z,ee,ae),q=new fp(N,$,Z,ee),Dt=new dp(N,qt,w),tt=new ip(Ct),St=new bm(x,y,B,Zt,qt,ae,tt),lt=new Xm(x,Ct),ft=new wm,Wt=new Lm(Zt),It=new jf(x,y,B,At,q,p,l),pt=new Nm(x,q,qt),L=new qm(N,ee,qt,At),mt=new ep(N,Zt,ee),Xt=new hp(N,Zt,ee),ee.programs=St.programs,x.capabilities=qt,x.extensions=Zt,x.properties=Ct,x.renderLists=ft,x.shadowMap=pt,x.state=At,x.info=ee}at();let G=new Mo(x,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(W,j,!1))},this.getSize=function(S){return S.set(W,j)},this.setSize=function(S,D,z=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,j=D,e.width=Math.floor(S*V),e.height=Math.floor(D*V),z===!0&&(e.style.width=S+"px",e.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(W*V,j*V).floor()},this.setDrawingBufferSize=function(S,D,z){W=S,j=D,V=z,e.width=Math.floor(S*z),e.height=Math.floor(D*z),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(xt)},this.setViewport=function(S,D,z,k){S.isVector4?xt.set(S.x,S.y,S.z,S.w):xt.set(S,D,z,k),At.viewport(C.copy(xt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,D,z,k){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,D,z,k),At.scissor(O.copy(nt).multiplyScalar(V).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(S){At.setScissorTest(Bt=S)},this.setOpaqueSort=function(S){st=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(S=!0,D=!0,z=!0){let k=0;if(S){let U=!1;if(P!==null){let et=P.texture.format;U=et===$o||et===Jo||et===Zo}if(U){let et=P.texture.type,rt=et===Nn||et===fi||et===vs||et===Vi||et===Xo||et===qo,bt=It.getClearColor(),Et=It.getClearAlpha(),Ft=bt.r,kt=bt.g,Tt=bt.b;rt?(g[0]=Ft,g[1]=kt,g[2]=Tt,g[3]=Et,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ft,_[1]=kt,_[2]=Tt,_[3]=Et,N.clearBufferiv(N.COLOR,0,_))}else k|=N.COLOR_BUFFER_BIT}D&&(k|=N.DEPTH_BUFFER_BIT),z&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Wt.dispose(),Ct.dispose(),y.dispose(),B.dispose(),q.dispose(),ae.dispose(),L.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",Rs),G.removeEventListener("sessionend",ss),K.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=ee.autoReset,D=pt.enabled,z=pt.autoUpdate,k=pt.needsUpdate,U=pt.type;at(),ee.autoReset=S,pt.enabled=D,pt.autoUpdate=z,pt.needsUpdate=k,pt.type=U}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Nt(S){let D=S.target;D.removeEventListener("dispose",Nt),Qt(D)}function Qt(S){ye(S),Ct.remove(S)}function ye(S){let D=Ct.get(S).programs;D!==void 0&&(D.forEach(function(z){St.releaseProgram(z)}),S.isShaderMaterial&&St.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,z,k,U,et){D===null&&(D=$t);let rt=U.isMesh&&U.matrixWorld.determinant()<0,bt=ge(S,D,z,k,U);At.setMaterial(k,rt);let Et=z.index,Ft=1;if(k.wireframe===!0){if(Et=$.getWireframeAttribute(z),Et===void 0)return;Ft=2}let kt=z.drawRange,Tt=z.attributes.position,jt=kt.start*Ft,he=(kt.start+kt.count)*Ft;et!==null&&(jt=Math.max(jt,et.start*Ft),he=Math.min(he,(et.start+et.count)*Ft)),Et!==null?(jt=Math.max(jt,0),he=Math.min(he,Et.count)):Tt!=null&&(jt=Math.max(jt,0),he=Math.min(he,Tt.count));let ue=he-jt;if(ue<0||ue===1/0)return;ae.setup(U,k,bt,z,Et);let Xe,ne=mt;if(Et!==null&&(Xe=Z.get(Et),ne=Xt,ne.setIndex(Xe)),U.isMesh)k.wireframe===!0?(At.setLineWidth(k.wireframeLinewidth*fe()),ne.setMode(N.LINES)):ne.setMode(N.TRIANGLES);else if(U.isLine){let wt=k.linewidth;wt===void 0&&(wt=1),At.setLineWidth(wt*fe()),U.isLineSegments?ne.setMode(N.LINES):U.isLineLoop?ne.setMode(N.LINE_LOOP):ne.setMode(N.LINE_STRIP)}else U.isPoints?ne.setMode(N.POINTS):U.isSprite&&ne.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ne.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ne.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,En=U._multiDrawCounts,ie=U._multiDrawCount,ln=Et?Z.get(Et).bytesPerElement:1,gi=Ct.get(k).currentProgram.getUniforms();for(let Ze=0;Ze<ie;Ze++)gi.setValue(N,"_gl_DrawID",Ze),ne.render(wt[Ze]/ln,En[Ze])}else if(U.isInstancedMesh)ne.renderInstances(jt,ue,U.count);else if(z.isInstancedBufferGeometry){let wt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,En=Math.min(z.instanceCount,wt);ne.renderInstances(jt,ue,En)}else ne.render(jt,ue)};function Kt(S,D,z){S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=ze,S.needsUpdate=!0,Fe(S,D,z),S.side=Zn,S.needsUpdate=!0,Fe(S,D,z),S.side=dn):Fe(S,D,z)}this.compile=function(S,D,z=null){z===null&&(z=S),u=Wt.get(z),u.init(D),M.push(u),z.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),S!==z&&S.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();let k=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let rt=0;rt<et.length;rt++){let bt=et[rt];Kt(bt,z,U),k.add(bt)}else Kt(et,z,U),k.add(et)}),M.pop(),u=null,k},this.compileAsync=function(S,D,z=null){let k=this.compile(S,D,z);return new Promise(U=>{function et(){if(k.forEach(function(rt){Ct.get(rt).currentProgram.isReady()&&k.delete(rt)}),k.size===0){U(S);return}setTimeout(et,10)}Zt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Pe=null;function Ye(S){Pe&&Pe(S)}function Rs(){K.stop()}function ss(){K.start()}let K=new Pc;K.setAnimationLoop(Ye),typeof self<"u"&&K.setContext(self),this.setAnimationLoop=function(S){Pe=S,G.setAnimationLoop(S),S===null?K.stop():K.start()},G.addEventListener("sessionstart",Rs),G.addEventListener("sessionend",ss),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,D,P),u=Wt.get(S,M.length),u.init(D),M.push(u),ht.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X.setFromProjectionMatrix(ht),gt=this.localClippingEnabled,Q=tt.init(this.clippingPlanes,gt),m=ft.get(S,E.length),m.init(),E.push(m),G.enabled===!0&&G.isPresenting===!0){let et=x.xr.getDepthSensingMesh();et!==null&&_t(et,D,-1/0,x.sortObjects)}_t(S,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,dt),Yt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Yt&&It.addToRenderList(m,S),this.info.render.frame++,Q===!0&&tt.beginShadows();let z=u.state.shadowsArray;pt.render(z,S,D),Q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,U=m.transmissive;if(u.setupLights(),D.isArrayCamera){let et=D.cameras;if(U.length>0)for(let rt=0,bt=et.length;rt<bt;rt++){let Et=et[rt];Lt(k,U,S,Et)}Yt&&It.render(S);for(let rt=0,bt=et.length;rt<bt;rt++){let Et=et[rt];yt(m,S,Et,Et.viewport)}}else U.length>0&&Lt(k,U,S,D),Yt&&It.render(S),yt(m,S,D);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,D),ae.resetDefaultState(),b=-1,v=null,M.pop(),M.length>0?(u=M[M.length-1],Q===!0&&tt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function _t(S,D,z,k){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){k&&Pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ht);let rt=q.update(S),bt=S.material;bt.visible&&m.push(S,rt,bt,z,Pt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let rt=q.update(S),bt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pt.copy(S.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Pt.copy(rt.boundingSphere.center)),Pt.applyMatrix4(S.matrixWorld).applyMatrix4(ht)),Array.isArray(bt)){let Et=rt.groups;for(let Ft=0,kt=Et.length;Ft<kt;Ft++){let Tt=Et[Ft],jt=bt[Tt.materialIndex];jt&&jt.visible&&m.push(S,rt,jt,z,Pt.z,Tt)}}else bt.visible&&m.push(S,rt,bt,z,Pt.z,null)}}let et=S.children;for(let rt=0,bt=et.length;rt<bt;rt++)_t(et[rt],D,z,k)}function yt(S,D,z,k){let U=S.opaque,et=S.transmissive,rt=S.transparent;u.setupLightsView(z),Q===!0&&tt.setGlobalState(x.clippingPlanes,z),k&&At.viewport(C.copy(k)),U.length>0&&zt(U,D,z),et.length>0&&zt(et,D,z),rt.length>0&&zt(rt,D,z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Lt(S,D,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[k.id]===void 0&&(u.state.transmissionRenderTarget[k.id]=new Ve(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?gn:Nn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let et=u.state.transmissionRenderTarget[k.id],rt=k.viewport||C;et.setSize(rt.z,rt.w);let bt=x.getRenderTarget();x.setRenderTarget(et),x.getClearColor(H),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&It.render(z);let Et=x.toneMapping;x.toneMapping=Yn;let Ft=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),u.setupLightsView(k),Q===!0&&tt.setGlobalState(x.clippingPlanes,k),zt(S,z,k),w.updateMultisampleRenderTarget(et),w.updateRenderTargetMipmap(et),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Tt=0,jt=D.length;Tt<jt;Tt++){let he=D[Tt],ue=he.object,Xe=he.geometry,ne=he.material,wt=he.group;if(ne.side===dn&&ue.layers.test(k.layers)){let En=ne.side;ne.side=ze,ne.needsUpdate=!0,te(ue,z,k,Xe,ne,wt),ne.side=En,ne.needsUpdate=!0,kt=!0}}kt===!0&&(w.updateMultisampleRenderTarget(et),w.updateRenderTargetMipmap(et))}x.setRenderTarget(bt),x.setClearColor(H,J),Ft!==void 0&&(k.viewport=Ft),x.toneMapping=Et}function zt(S,D,z){let k=D.isScene===!0?D.overrideMaterial:null;for(let U=0,et=S.length;U<et;U++){let rt=S[U],bt=rt.object,Et=rt.geometry,Ft=k===null?rt.material:k,kt=rt.group;bt.layers.test(z.layers)&&te(bt,D,z,Et,Ft,kt)}}function te(S,D,z,k,U,et){S.onBeforeRender(x,D,z,k,U,et),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,D,z,k,S,et),U.transparent===!0&&U.side===dn&&U.forceSinglePass===!1?(U.side=ze,U.needsUpdate=!0,x.renderBufferDirect(z,D,k,U,S,et),U.side=Zn,U.needsUpdate=!0,x.renderBufferDirect(z,D,k,U,S,et),U.side=dn):x.renderBufferDirect(z,D,k,U,S,et),S.onAfterRender(x,D,z,k,U,et)}function Fe(S,D,z){D.isScene!==!0&&(D=$t);let k=Ct.get(S),U=u.state.lights,et=u.state.shadowsArray,rt=U.state.version,bt=St.getParameters(S,U.state,et,D,z),Et=St.getProgramCacheKey(bt),Ft=k.programs;k.environment=S.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(S.isMeshStandardMaterial?B:y).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",Nt),Ft=new Map,k.programs=Ft);let kt=Ft.get(Et);if(kt!==void 0){if(k.currentProgram===kt&&k.lightsStateVersion===rt)return Ie(S,bt),kt}else bt.uniforms=St.getUniforms(S),S.onBeforeCompile(bt,x),kt=St.acquireProgram(bt,Et),Ft.set(Et,kt),k.uniforms=bt.uniforms;let Tt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=tt.uniform),Ie(S,bt),k.needsLights=On(S),k.lightsStateVersion=rt,k.needsLights&&(Tt.ambientLightColor.value=U.state.ambient,Tt.lightProbe.value=U.state.probe,Tt.directionalLights.value=U.state.directional,Tt.directionalLightShadows.value=U.state.directionalShadow,Tt.spotLights.value=U.state.spot,Tt.spotLightShadows.value=U.state.spotShadow,Tt.rectAreaLights.value=U.state.rectArea,Tt.ltc_1.value=U.state.rectAreaLTC1,Tt.ltc_2.value=U.state.rectAreaLTC2,Tt.pointLights.value=U.state.point,Tt.pointLightShadows.value=U.state.pointShadow,Tt.hemisphereLights.value=U.state.hemi,Tt.directionalShadowMap.value=U.state.directionalShadowMap,Tt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Tt.spotShadowMap.value=U.state.spotShadowMap,Tt.spotLightMatrix.value=U.state.spotLightMatrix,Tt.spotLightMap.value=U.state.spotLightMap,Tt.pointShadowMap.value=U.state.pointShadowMap,Tt.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=kt,k.uniformsList=null,kt}function Ee(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Oi.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Ie(S,D){let z=Ct.get(S);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function ge(S,D,z,k,U){D.isScene!==!0&&(D=$t),w.resetTextureUnits();let et=D.fog,rt=k.isMeshStandardMaterial?D.environment:null,bt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ji,Et=(k.isMeshStandardMaterial?B:y).get(k.envMap||rt),Ft=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,kt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Tt=!!z.morphAttributes.position,jt=!!z.morphAttributes.normal,he=!!z.morphAttributes.color,ue=Yn;k.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ue=x.toneMapping);let Xe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ne=Xe!==void 0?Xe.length:0,wt=Ct.get(k),En=u.state.lights;if(Q===!0&&(gt===!0||S!==v)){let sn=S===v&&k.id===b;tt.setState(k,S,sn)}let ie=!1;k.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==En.state.version||wt.outputColorSpace!==bt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==Et||k.fog===!0&&wt.fog!==et||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==kt||wt.morphTargets!==Tt||wt.morphNormals!==jt||wt.morphColors!==he||wt.toneMapping!==ue||wt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,wt.__version=k.version);let ln=wt.currentProgram;ie===!0&&(ln=Fe(k,D,U));let gi=!1,Ze=!1,rs=!1,de=ln.getUniforms(),xn=wt.uniforms;if(At.useProgram(ln.program)&&(gi=!0,Ze=!0,rs=!0),k.id!==b&&(b=k.id,Ze=!0),gi||v!==S){At.buffers.depth.getReversed()?(it.copy(S.projectionMatrix),Qh(it),jh(it),de.setValue(N,"projectionMatrix",it)):de.setValue(N,"projectionMatrix",S.projectionMatrix),de.setValue(N,"viewMatrix",S.matrixWorldInverse);let Bn=de.map.cameraPosition;Bn!==void 0&&Bn.setValue(N,vt.setFromMatrixPosition(S.matrixWorld)),qt.logarithmicDepthBuffer&&de.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&de.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Ze=!0,rs=!0)}if(U.isSkinnedMesh){de.setOptional(N,U,"bindMatrix"),de.setOptional(N,U,"bindMatrixInverse");let sn=U.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),de.setValue(N,"boneTexture",sn.boneTexture,w))}U.isBatchedMesh&&(de.setOptional(N,U,"batchingTexture"),de.setValue(N,"batchingTexture",U._matricesTexture,w),de.setOptional(N,U,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",U._indirectTexture,w),de.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&de.setValue(N,"batchingColorTexture",U._colorsTexture,w));let as=z.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Dt.update(U,z,ln),(Ze||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,de.setValue(N,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(xn.envMap.value=Et,xn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(xn.envMapIntensity.value=D.environmentIntensity),Ze&&(de.setValue(N,"toneMappingExposure",x.toneMappingExposure),wt.needsLights&&on(xn,rs),et&&k.fog===!0&&lt.refreshFogUniforms(xn,et),lt.refreshMaterialUniforms(xn,k,V,j,u.state.transmissionRenderTarget[S.id]),Oi.upload(N,Ee(wt),xn,w)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Oi.upload(N,Ee(wt),xn,w),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&de.setValue(N,"center",U.center),de.setValue(N,"modelViewMatrix",U.modelViewMatrix),de.setValue(N,"normalMatrix",U.normalMatrix),de.setValue(N,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let sn=k.uniformsGroups;for(let Bn=0,zn=sn.length;Bn<zn;Bn++){let sl=sn[Bn];L.update(sl,ln),L.bind(sl,ln)}}return ln}function on(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function On(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,D,z){Ct.get(S.texture).__webglTexture=D,Ct.get(S.depthTexture).__webglTexture=z;let k=Ct.get(S);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,D){let z=Ct.get(S);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,z=0){P=S,T=D,A=z;let k=!0,U=null,et=!1,rt=!1;if(S){let Et=Ct.get(S);if(Et.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(Et.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Et.__hasExternalTextures)w.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Tt=S.depthTexture;if(Et.__boundDepthTexture!==Tt){if(Tt!==null&&Ct.has(Tt)&&(S.width!==Tt.image.width||S.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}let Ft=S.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(rt=!0);let kt=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[D])?U=kt[D][z]:U=kt[D],et=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?U=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[z]:U=kt,C.copy(S.viewport),O.copy(S.scissor),F=S.scissorTest}else C.copy(xt).multiplyScalar(V).floor(),O.copy(nt).multiplyScalar(V).floor(),F=Bt;if(At.bindFramebuffer(N.FRAMEBUFFER,U)&&k&&At.drawBuffers(S,U),At.viewport(C),At.scissor(O),At.setScissorTest(F),et){let Et=Ct.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,Et.__webglTexture,z)}else if(rt){let Et=Ct.get(S.texture),Ft=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.__webglTexture,z||0,Ft)}b=-1},this.readRenderTargetPixels=function(S,D,z,k,U,et,rt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&rt!==void 0&&(bt=bt[rt]),bt){At.bindFramebuffer(N.FRAMEBUFFER,bt);try{let Et=S.texture,Ft=Et.format,kt=Et.type;if(!qt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-k&&z>=0&&z<=S.height-U&&N.readPixels(D,z,k,U,Ot.convert(Ft),Ot.convert(kt),et)}finally{let Et=P!==null?Ct.get(P).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,D,z,k,U,et,rt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&rt!==void 0&&(bt=bt[rt]),bt){let Et=S.texture,Ft=Et.format,kt=Et.type;if(!qt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=S.width-k&&z>=0&&z<=S.height-U){At.bindFramebuffer(N.FRAMEBUFFER,bt);let Tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),N.readPixels(D,z,k,U,Ot.convert(Ft),Ot.convert(kt),0);let jt=P!==null?Ct.get(P).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,jt);let he=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kh(N,he,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(Tt),N.deleteSync(he),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,D=null,z=0){S.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,S=arguments[1]);let k=Math.pow(2,-z),U=Math.floor(S.image.width*k),et=Math.floor(S.image.height*k),rt=D!==null?D.x:0,bt=D!==null?D.y:0;w.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,rt,bt,U,et),At.unbindTexture()},this.copyTextureToTexture=function(S,D,z=null,k=null,U=0){S.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1],D=arguments[2],U=arguments[3]||0,z=null);let et,rt,bt,Et,Ft,kt,Tt,jt,he,ue=S.isCompressedTexture?S.mipmaps[U]:S.image;z!==null?(et=z.max.x-z.min.x,rt=z.max.y-z.min.y,bt=z.isBox3?z.max.z-z.min.z:1,Et=z.min.x,Ft=z.min.y,kt=z.isBox3?z.min.z:0):(et=ue.width,rt=ue.height,bt=ue.depth||1,Et=0,Ft=0,kt=0),k!==null?(Tt=k.x,jt=k.y,he=k.z):(Tt=0,jt=0,he=0);let Xe=Ot.convert(D.format),ne=Ot.convert(D.type),wt;D.isData3DTexture?(w.setTexture3D(D,0),wt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),wt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let En=N.getParameter(N.UNPACK_ROW_LENGTH),ie=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ln=N.getParameter(N.UNPACK_SKIP_PIXELS),gi=N.getParameter(N.UNPACK_SKIP_ROWS),Ze=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Et),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);let rs=S.isDataArrayTexture||S.isData3DTexture,de=D.isDataArrayTexture||D.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let xn=Ct.get(S),as=Ct.get(D),sn=Ct.get(xn.__renderTarget),Bn=Ct.get(as.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,sn.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let zn=0;zn<bt;zn++)rs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,U,kt+zn),S.isDepthTexture?(de&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(D).__webglTexture,U,he+zn),N.blitFramebuffer(Et,Ft,et,rt,Tt,jt,et,rt,N.DEPTH_BUFFER_BIT,N.NEAREST)):de?N.copyTexSubImage3D(wt,U,Tt,jt,he+zn,Et,Ft,et,rt):N.copyTexSubImage2D(wt,U,Tt,jt,he+zn,Et,Ft,et,rt);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else de?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(wt,U,Tt,jt,he,et,rt,bt,Xe,ne,ue.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,U,Tt,jt,he,et,rt,bt,Xe,ue.data):N.texSubImage3D(wt,U,Tt,jt,he,et,rt,bt,Xe,ne,ue):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Tt,jt,et,rt,Xe,ne,ue.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Tt,jt,ue.width,ue.height,Xe,ue.data):N.texSubImage2D(N.TEXTURE_2D,U,Tt,jt,et,rt,Xe,ne,ue);N.pixelStorei(N.UNPACK_ROW_LENGTH,En),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ie),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ln),N.pixelStorei(N.UNPACK_SKIP_ROWS,gi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze),U===0&&D.generateMipmaps&&N.generateMipmap(wt),At.unbindTexture()},this.copyTextureToTexture3D=function(S,D,z=null,k=null,U=0){return S.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,S=arguments[2],D=arguments[3],U=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,D,z,k,U)},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),At.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,At.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}},xr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zi=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var So=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ii=new le,rc=new le,$s=[],ac=new Fn,Ym=new le,us=new Vt,ds=new $n,Ji=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),ac.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(ac)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),ds.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ii),rc.multiplyMatrices(n,Ii),us.matrixWorld=rc,us.raycast(t,$s);for(let a=0,o=$s.length;a<o;a++){let l=$s[a];l.instanceId=r,l.object=this,e.push(l)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(s*this.count),s,this.count,Yo,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bo=class extends Kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},oc=new le,Eo=new hr,Ks=new $n,Qs=new I,yr=class extends _e{constructor(t=new we,e=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,t.ray.intersectsSphere(Ks)===!1)return;oc.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(oc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,_=p;g<_;g++){let m=c.getX(g);Qs.fromBufferAttribute(d,m),lc(Qs,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Qs.fromBufferAttribute(d,g),lc(Qs,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lc(i,t,e,n,s,r,a){let o=Eo.distanceSqToPoint(i);if(o<e){let l=new I;Eo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var en=class extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mr=class i extends we{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Le(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new I,f=new Mt,p=new I,g=new I,_=new I,m=0,u=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,p.x=u*1,p.y=-m,p.z=u*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let E=0;E<=e;E++){let M=n+E*h*s,x=Math.sin(M),R=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*x,d.y=t[T].y,d.z=t[T].x*R,a.push(d.x,d.y,d.z),f.x=E/e,f.y=T/(t.length-1),o.push(f.x,f.y);let A=l[3*T+0]*x,P=l[3*T+1],b=l[3*T+0]*R;c.push(A,P,b)}}for(let E=0;E<e;E++)for(let M=0;M<t.length-1;M++){let x=M+E*t.length,R=x,T=x+t.length,A=x+t.length+1,P=x+1;r.push(R,T,P),r.push(A,P,T)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ms=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,_=[],m=n/2,u=0;E(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function E(){let x=new I,R=new I,T=0,A=(e-t)/n;for(let P=0;P<=r;P++){let b=[],v=P/r,C=v*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,H=F*l+o,J=Math.sin(H),W=Math.cos(H);R.x=C*J,R.y=-v*n+m,R.z=C*W,d.push(R.x,R.y,R.z),x.set(J,A,W).normalize(),f.push(x.x,x.y,x.z),p.push(F,1-v),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let v=_[b][P],C=_[b+1][P],O=_[b+1][P+1],F=_[b][P+1];(t>0||b!==0)&&(h.push(v,C,F),T+=3),(e>0||b!==r-1)&&(h.push(C,O,F),T+=3)}c.addGroup(u,T,0),u+=T}function M(x){let R=g,T=new Mt,A=new I,P=0,b=x===!0?t:e,v=x===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;let C=g;for(let O=0;O<=s;O++){let H=O/s*l+o,J=Math.cos(H),W=Math.sin(H);A.x=b*W,A.y=m*v,A.z=b*J,d.push(A.x,A.y,A.z),f.push(0,v,0),T.x=J*.5+.5,T.y=W*.5*v+.5,p.push(T.x,T.y),g++}for(let O=0;O<s;O++){let F=R+O,H=C+O;x===!0?h.push(H,H+1,F):h.push(H+1,H,F),P+=3}c.addGroup(u,P,x===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qn=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,f=new I,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){let E=[],M=u/n,x=0;u===0&&a===0?x=.5/e:u===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let T=R/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(T+x,1-M),E.push(c++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){let M=h[u][E+1],x=h[u][E],R=h[u+1][E],T=h[u+1][E+1];(u!==0||a>0)&&p.push(M,x,T),(u!==n-1||l<Math.PI)&&p.push(x,R,T)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $i=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,d=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(_,m,E),a.push(m,u,E)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Sr=class extends ve{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ce=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Se=class extends ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function js(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},To=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cl:r=t,o=2*e-n;break;case hl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cl:a=t,l=2*n-e;break;case hl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,u=-f*m+2*f*_-f*g,E=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let R=0;R!==o;++R)r[R]=u*a[h+R]+E*a[c+R]+M*a[l+R]+x*a[d+R];return r}},wo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Ao=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=so;var pi=class extends mn{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=rr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends mn{};Ro.prototype.ValueTypeName="color";var Co=class extends mn{};Co.prototype.ValueTypeName="number";var Po=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},br=class extends mn{InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends mn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=rr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends mn{};Io.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Jm=new Lo,Do=class{constructor(t){this.manager=t!==void 0?t:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Er=class extends Qi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xa=new le,cc=new I,hc=new I,Ss=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uo=class extends Ss{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Wi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Tr=class extends Qi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uo}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},uc=new le,fs=new I,va=new I,No=class extends Ss{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(fs),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),s.makeTranslation(-fs.x,-fs.y,-fs.z),uc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc)}},wr=class extends Qi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new No}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fo=class extends Ss{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Qi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Fo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ar=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=dc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function dc(){return performance.now()}var jo="\\[\\]\\.:\\/",$m=new RegExp("["+jo+"]","g"),tl="[^"+jo+"]",Km="[^"+jo.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",tl),jm=/(WCOD+)?/.source.replace("WCOD",Km),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),ng=new RegExp("^"+Qm+jm+tg+eg+"$"),ig=["material","materials","bones","map"],Oo=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let e=ng.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Oo;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Lr=class extends Zi{constructor(){super();let t=new je;t.deleteAttribute("uv");let e=new ce({side:ze}),n=new ce,s=new wr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Vt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Vt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Vt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Vt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Vt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Vt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new Vt(t,ns(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new Vt(t,ns(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Vt(t,ns(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new Vt(t,ns(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Vt(t,ns(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Vt(t,ns(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ns(i){let t=new Ge;return t.color.setScalar(i),t}var me=new Ln,Dr=new I,Nc=new Mt,Fc=new Mt,Oc=new Mt,Ur=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,s=t?t.count/3:e.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,d=3*l+1,f=3*l+2;t&&(h=t.getX(h),d=t.getX(d),f=t.getX(f)),n&&(c=n.getX(h)+n.getX(d)+n.getX(f)),me.a.fromBufferAttribute(e,h),me.b.fromBufferAttribute(e,d),me.c.fromBufferAttribute(e,f),c*=me.getArea(),r[l]=c}let a=new Float32Array(s),o=0;for(let l=0;l<s;l++)o+=r[l],a[l]=o;return this.distribution=a,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,s){let r=this.sampleFaceIndex();return this.sampleFace(r,t,e,n,s)}sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*t)}binarySearch(t){let e=this.distribution,n=0,s=e.length-1,r=-1;for(;n<=s;){let a=Math.ceil((n+s)/2);if(a===0||e[a-1]<=t&&e[a]>t){r=a;break}else t<e[a]?s=a-1:n=a+1}return r}sampleFace(t,e,n,s,r){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let l=this.indexAttribute,c=t*3,h=t*3+1,d=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),d=l.getX(d)),me.a.fromBufferAttribute(this.positionAttribute,c),me.b.fromBufferAttribute(this.positionAttribute,h),me.c.fromBufferAttribute(this.positionAttribute,d),e.set(0,0,0).addScaledVector(me.a,a).addScaledVector(me.b,o).addScaledVector(me.c,1-(a+o)),n!==void 0&&(this.normalAttribute!==void 0?(me.a.fromBufferAttribute(this.normalAttribute,c),me.b.fromBufferAttribute(this.normalAttribute,h),me.c.fromBufferAttribute(this.normalAttribute,d),n.set(0,0,0).addScaledVector(me.a,a).addScaledVector(me.b,o).addScaledVector(me.c,1-(a+o)).normalize()):me.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(me.a.fromBufferAttribute(this.colorAttribute,c),me.b.fromBufferAttribute(this.colorAttribute,h),me.c.fromBufferAttribute(this.colorAttribute,d),Dr.set(0,0,0).addScaledVector(me.a,a).addScaledVector(me.b,o).addScaledVector(me.c,1-(a+o)),s.r=Dr.x,s.g=Dr.y,s.b=Dr.z),r!==void 0&&this.uvAttribute!==void 0&&(Nc.fromBufferAttribute(this.uvAttribute,c),Fc.fromBufferAttribute(this.uvAttribute,h),Oc.fromBufferAttribute(this.uvAttribute,d),r.set(0,0).addScaledVector(Nc,a).addScaledVector(Fc,o).addScaledVector(Oc,1-(a+o))),this}};var Nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sg=new qi(-1,1,1,-1,0,1),nl=class extends we{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},rg=new nl,ti=class{constructor(t){this._mesh=new Vt(rg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fr=class extends nn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jn.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ti(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ts=class extends nn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Or=class extends nn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Br=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Mt);this._width=n.width,this._height=n.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fr(Nr),this.copyPass.material.blending=Sn,this.clock=new Ar}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ts!==void 0&&(a instanceof Ts?n=!0:a instanceof Or&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zr=class extends nn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Bc={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var is=class i extends nn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new Rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(r,a,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new Ve(r,a,{type:gn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Ve(r,a,{type:gn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Bc;this.highPassUniforms=jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Mt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Nr;this.copyUniforms=jn.clone(h.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Rt,this.oldClearAlpha=1,this.basic=new Ge,this.fsQuad=new ti(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};is.BlurDirectionX=new Mt(1,0);is.BlurDirectionY=new Mt(0,1);var zc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var kr=class extends nn{constructor(){super();let t=zc;this.uniforms=jn.clone(t.uniforms),this.material=new Sr({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ti(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var We=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},Vr=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();function kc(){let t=We(1024,1024),e=t.getContext("2d"),n=e.createImageData(1024,1024),s=n.data,r=We(1024,1024),a=r.getContext("2d"),o=a.createImageData(1024,1024),l=o.data;for(let d=0;d<1024;d++)for(let f=0;f<1024;f++){let p=f/1024,g=d/1024,_=Math.sin(g*9+Math.sin(p*3)*2)*.03+Math.sin(g*31+p*5)*.006,m=Math.sin((p+_)*46+Math.sin(g*4)*6),u=Math.sin((p+_*1.7)*380+g*30)*.5+.5,E=.55+.16*m+.08*u+(Vr()-.5)*.1;E=Math.max(0,Math.min(1,E));let M=(d*1024+f)*4;s[M]=26+34*E,s[M+1]=15+20*E,s[M+2]=10+12*E,s[M+3]=255;let x=150+70*(1-E)+(Vr()-.5)*30;l[M]=l[M+1]=l[M+2]=x,l[M+3]=255}e.putImageData(n,0,0),a.putImageData(o,0,0);let c=new en(t),h=new en(r);for(let d of[c,h])d.wrapS=d.wrapT=di,d.repeat.set(3,3),d.anisotropy=8;return c.colorSpace=xe,{map:c,rough:h}}var _n={w:15,h:21,px:100},ag=[{x:200,y:330,s:60,w0:300},{x:200,y:450,s:66,w0:900},{x:200,y:570,s:60,w0:1050},{x:200,y:670,s:60,w0:820}];function Hc(){let i=_n.w*_n.px,t=_n.h*_n.px,e=We(i,t),n=e.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,i,t);let s=n.getImageData(0,0,i,t),r=s.data;for(let x=0;x<r.length;x+=4){let R=(Vr()-.5)*14;r[x]+=R,r[x+1]+=R,r[x+2]+=R*.9}n.putImageData(s,0,0),n.strokeStyle="rgba(90,120,170,.22)",n.lineWidth=2;for(let x=350;x<t-120;x+=100)n.beginPath(),n.moveTo(120,x+8),n.lineTo(i-120,x+8),n.stroke();n.strokeStyle="rgba(190,70,70,.25)",n.beginPath(),n.moveTo(160,0),n.lineTo(160,t),n.stroke();let a=n.createRadialGradient(i/2,t/2,i*.2,i/2,t/2,i*.9);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(60,45,20,.16)"),n.fillStyle=a,n.fillRect(0,0,i,t);let o=We(i,t),l=o.getContext("2d");l.strokeStyle="rgba(22,32,58,.82)",l.lineCap="round",l.lineJoin="round";let c=5,h=()=>(c=c*16807%2147483647)/2147483647,d=ag.map(x=>{let R=x.s*.34,T=x.y,A=x.x+x.w0,P=x.x;for(l.lineWidth=3.2+h()*.8;P<A;){let b=50+h()*150;l.beginPath(),l.moveTo(P,T);let v=P;for(;v<Math.min(P+b,A);){let C=9+h()*9,O=h()<.16?R*(2.2+h()*.6):R*(.8+h()*.4),F=h()<.08?R*1.4:0;l.bezierCurveTo(v+C*.2,T-O,v+C*.9,T-O*1.05,v+C*.75,T-O*.3),l.bezierCurveTo(v+C*.6,T+F,v+C*1.1,T+F*.6,v+C*1.3,T),v+=C*1.15}l.stroke(),P=v+16+h()*14}return{...x,w:A-x.x}}),f=We(i,t),p=f.getContext("2d");p.filter="blur(1.1px)",p.drawImage(o,0,0),p.filter="none",p.globalAlpha=.55,p.drawImage(o,0,0),l.clearRect(0,0,i,t),l.drawImage(f,0,0);let g=We(i,t),_=g.getContext("2d"),m=new en(g);m.colorSpace=xe,m.anisotropy=8;let u=d.reduce((x,R)=>x+R.w,0),E=-1,M=x=>{let R=x*u,T={x:d[0].x,y:d[0].y,lift:1};if(x!==E){_.drawImage(e,0,0);for(let A of d){let P=Math.max(0,Math.min(A.w,R));R-=A.w,P>0&&_.drawImage(o,A.x-10,A.y-A.s,P+10,A.s*1.5,A.x-10,A.y-A.s,P+10,A.s*1.5),P>0&&P<A.w?T={x:A.x+P,y:A.y-A.s*.18,lift:0}:P>=A.w&&(T={x:A.x+A.w,y:A.y-A.s*.18,lift:0})}m.needsUpdate=!0,E=x}return T};return M(0),{tex:m,write:M,total:u}}function Hr(i,t,e,n,s){let r=i.createLinearGradient(0,0,0,e);s?(r.addColorStop(0,"#04121c"),r.addColorStop(.55,"#0c3442"),r.addColorStop(1,"#d8772e")):(r.addColorStop(0,"#0b1018"),r.addColorStop(.55,"#1e2a36"),r.addColorStop(1,"#7d5a42")),i.fillStyle=r,i.fillRect(0,0,t,e);let a=Vr,o=3,l=()=>(o=o*16807%2147483647)/2147483647;for(let m=0;m<2;m++){let u=-20;for(;u<t;){let E=t*(.04+l()*.07),M=e*(m?.25+l()*.3:.35+l()*.35);i.fillStyle=m?s?"#051018":"#0b0f15":s?"#0a2230":"#151c25",i.fillRect(u,e*.78-M,E,M+e),i.fillStyle=s?"rgba(255,190,110,.75)":"rgba(255,220,160,.5)";for(let x=e*.78-M+6;x<e*.78-4;x+=e*.035)for(let R=u+4;R<u+E-6;R+=t*.012)l()>.72&&i.fillRect(R,x,t*.005,e*.012);u+=E+t*.004}}let c=t*.72,h=e*.36,d=.8+.2*Math.sin(n*7),f=i.createRadialGradient(c,h,2,c,h,t*.16);f.addColorStop(0,`rgba(255,60,140,${.55*d})`),f.addColorStop(1,"rgba(255,60,140,0)"),i.fillStyle=f,i.fillRect(0,0,t,e),i.fillStyle=`rgba(255,120,190,${d})`,i.fillRect(c-t*.05,h-e*.012,t*.1,e*.024),i.fillStyle="#05070a",i.fillRect(0,e*.82,t,e);let p=t*.36,g=e*.82,_=e*.0042;i.beginPath(),i.ellipse(p,g-92*_,9*_,10.5*_,0,0,7),i.fill(),i.beginPath(),i.moveTo(p-13*_,g-78*_),i.lineTo(p+12*_,g-78*_),i.lineTo(p+15*_,g-30*_),i.lineTo(p-16*_,g-30*_),i.closePath(),i.fill(),i.fillRect(p-11*_,g-32*_,8*_,32*_),i.fillRect(p+3*_,g-32*_,8*_,32*_),i.beginPath(),i.moveTo(p+8*_,g-74*_),i.lineTo(p+26*_,g-88*_),i.lineTo(p+22*_,g-92*_),i.lineTo(p+4*_,g-80*_),i.fill(),i.fillRect(p+4*_,g-99*_,22*_,14*_),i.fillRect(p+24*_,g-96*_,9*_,8*_),i.beginPath(),i.moveTo(p-9*_,g-100*_),i.quadraticCurveTo(p-22*_,g-80*_,p-12*_,g-62*_),i.lineTo(p-6*_,g-86*_),i.fill(),i.strokeStyle=s?"rgba(170,220,255,.28)":"rgba(200,210,225,.22)",i.lineWidth=Math.max(1,t/900);for(let m=0;m<140;m++){let u=(l()*t+n*40*(.6+l()))%t,E=(l()*e+n*e*(1.4+l()))%e;i.beginPath(),i.moveTo(u,E),i.lineTo(u-t*.004,E+e*.04),i.stroke()}s&&(i.fillStyle="#000",i.fillRect(0,0,t,e*.1),i.fillRect(0,e*.9,t,e*.1))}function Vc(){let e=We(2048,1280),n=e.getContext("2d"),s=We(2048,1280),r=s.getContext("2d"),a=new en(e);a.colorSpace=xe,a.anisotropy=8;let o=11,l=()=>(o=o*16807%2147483647)/2147483647,c=(M,x=500)=>`${x} ${M}px Manrope, "Segoe UI", Arial, sans-serif`,h={y:760,lh:52,x0:170,x1:2028};r.fillStyle="#121318",r.fillRect(0,0,2048,1280),r.fillStyle="#1b1d24",r.fillRect(0,0,2048,44),r.font=c(20),r.fillStyle="#9aa0ad",["File","Edit","Trim","Timeline","Clip","Mark","View","Color","Fairlight","Workspace"].forEach((M,x)=>r.fillText(M,20+x*104,29)),r.fillStyle="#e6e8ee",r.font=c(20,700),r.fillText("ROOFTOP_v07  \u2022  Edit",2048/2-110,29);let d=(M,x,R,T,A)=>{r.fillStyle="#17191f",r.fillRect(M,x,R,T),r.fillStyle="#1f222a",r.fillRect(M,x,R,34),r.fillStyle="#c9ccd6",r.font=c(18,600),r.fillText(A,M+14,x+23)};d(8,52,500,690,"Media Pool"),d(516,52,1010,690,"Timeline Viewer"),d(1534,52,506,690,"Inspector  \u2022  Color"),d(8,750,2032,522,"Timeline 1");for(let M=0;M<12;M++){let x=22+M%3*160,R=100+Math.floor(M/3)*150,T=We(150,84),A=T.getContext("2d");Hr(A,150,84,M*.7,M%2===0),r.drawImage(T,x,R),r.strokeStyle=M===4?"#4e8cff":"#2a2d36",r.lineWidth=2,r.strokeRect(x,R,150,84),r.fillStyle="#8d93a0",r.font=c(15),r.fillText(`A00${M+1}_C0${M*7%9+1}.mov`,x,R+106)}let f=(M,x,R,T)=>{for(let P=0;P<360;P+=3)r.fillStyle=`hsla(${P},70%,55%,.55)`,r.beginPath(),r.moveTo(M,x),r.arc(M,x,R,P*Math.PI/180,(P+4)*Math.PI/180),r.fill();let A=r.createRadialGradient(M,x,0,M,x,R);A.addColorStop(0,"#2a2c33"),A.addColorStop(.75,"rgba(30,32,38,.6)"),A.addColorStop(1,"rgba(30,32,38,0)"),r.fillStyle=A,r.beginPath(),r.arc(M,x,R,0,7),r.fill(),r.strokeStyle="#e9ecf2",r.lineWidth=2,r.beginPath(),r.arc(M+R*.18,x-R*.12,7,0,7),r.stroke(),r.fillStyle="#aab0bd",r.font=c(16,600),r.fillText(T,M-24,x+R+28)};f(1622,210,70,"Lift"),f(1787,210,70,"Gamma"),f(1952,210,70,"Gain"),r.fillStyle="#0d0e12",r.fillRect(1550,340,474,380),r.fillStyle="#c9ccd6",r.font=c(16,600),r.fillText("Waveform",1562,362);for(let M=0;M<450;M+=2)for(let x=0;x<9;x++){let R=700-(90+180*Math.abs(Math.sin(M*.03+x))*l()+40*Math.sin(M*.01));r.fillStyle=["rgba(255,80,80,.18)","rgba(80,255,120,.18)","rgba(90,140,255,.2)"][x%3],r.fillRect(1562+M,R,2,2)}r.fillStyle="#1a1c22",r.fillRect(h.x0,786,h.x1-h.x0,30),r.font=c(14),r.fillStyle="#7e8492";for(let M=0;M<=24;M++){let x=h.x0+M*(h.x1-h.x0)/24;r.fillRect(x,800,1,16),M%2===0&&r.fillText(`01:00:${String(M*4).padStart(2,"0")}:00`,x+4,798)}let p=["V4","V3","V2","V1","A1","A2","A3","A4"],g=["#3b6fd8","#7a4fd1","#2a9c9c","#d27a2c","#c44d6b"],_=["#2f9e58","#3aa86a","#278a77","#5aa83a"];p.forEach((M,x)=>{let R=826+x*h.lh;r.fillStyle=x%2?"#15171c":"#181a20",r.fillRect(8,R,2032,h.lh-4),r.fillStyle="#22252d",r.fillRect(8,R,h.x0-16,h.lh-4),r.fillStyle=M[0]==="V"?"#7da2ff":"#7fdc98",r.font=c(18,700),r.fillText(M,22,R+31),r.fillStyle="#596070",r.fillRect(70,R+16,16,16),r.fillRect(94,R+16,16,16),r.fillRect(118,R+16,16,16);let T=h.x0+(x<2?160+l()*300:l()*30);for(;T<h.x1-40;){let A=70+l()*(x<4?220:380);if(x<2&&l()>.6){T+=A*.8;continue}let P=Math.min(A,h.x1-T),b=M[0]==="V"?g[(x+Math.floor(T))%5]:_[x%4];if(r.fillStyle=b,r.globalAlpha=.92,r.fillRect(T,R+3,P-3,h.lh-10),r.globalAlpha=1,M[0]==="V"){for(let v=T+2;v<T+P-50;v+=66){let C=We(60,34),O=C.getContext("2d");Hr(O,60,34,v*.01,x===3),r.drawImage(C,v,R+13,60,30)}r.fillStyle="rgba(255,255,255,.85)",r.font=c(13,600),r.fillText(`A00${Math.floor(T)%9+1}_C0${x+1}`,T+6,R+15)}else{r.strokeStyle="rgba(10,30,15,.7)",r.lineWidth=1.4,r.beginPath();for(let v=T+2;v<T+P-4;v+=2){let C=(Math.abs(Math.sin(v*.05+x))*.6+l()*.4)*(h.lh/2-8);r.moveTo(v,R+h.lh/2-C),r.lineTo(v,R+h.lh/2+C-4)}r.stroke()}r.strokeStyle="rgba(0,0,0,.45)",r.strokeRect(T,R+3,P-3,h.lh-10),T+=A+(l()>.85?20:0)}});for(let M=0;M<6;M++){r.fillStyle=["#ffcc33","#33d1ff","#ff5a7a"][M%3];let x=h.x0+140+M*290;r.beginPath(),r.moveTo(x,786),r.lineTo(x+9,786),r.lineTo(x+9,798),r.lineTo(x+4.5,804),r.lineTo(x,798),r.fill()}let m=We(960,540),u=m.getContext("2d"),E=M=>{n.drawImage(s,0,0),Hr(u,960,540,M,!0),n.drawImage(m,541,100,960,540),n.fillStyle="#0e0f13",n.fillRect(541,646,960,88),n.fillStyle="#e9ecf2",n.font=c(22,700);let x=Math.floor(M*24)+888;n.fillText(`01:00:${String(Math.floor(x/24)%60).padStart(2,"0")}:${String(x%24).padStart(2,"0")}`,950,690),n.fillStyle="#aab0bd",["\u23EE","\u25C0","\u25B6","\u25B6\u25B6","\u23ED"].forEach((T,A)=>{n.font=c(22,600),n.fillText(T,600+A*50,690)});let R=h.x0+M*.07%1*(h.x1-h.x0);n.fillStyle="#ff3b3b",n.fillRect(R-1.5,790,3,480),n.beginPath(),n.moveTo(R-10,786),n.lineTo(R+10,786),n.lineTo(R+10,800),n.lineTo(R,812),n.lineTo(R-10,800),n.fill(),a.needsUpdate=!0};return E(0),{tex:a,draw:E}}function il(i,t=1024,e=64,n="#e8e8e8",s="#151515",r=30){let a=We(t,e),o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,t,e),o.fillStyle=n,o.font=`600 ${r}px Manrope, Arial, sans-serif`,o.textBaseline="middle";let l=i.split("|");l.forEach((h,d)=>o.fillText(h,(d+.3)*t/l.length,e/2));let c=new en(a);return c.colorSpace=xe,c.wrapS=di,c.anisotropy=8,c}function Gc(){let t=new Float32Array(262144),e=21,n=()=>(e=e*16807%2147483647)/2147483647;for(let c=0;c<9e3;c++){let h=n()*512,d=n()*512,f=2+n()*4.5;for(let p=-6;p<=6;p++)for(let g=-6;g<=6;g++){let _=Math.sqrt(g*g+p*p)/f;if(_>1)continue;let m=(Math.floor(d+p)+512)%512*512+(Math.floor(h+g)+512)%512;t[m]=Math.max(t[m],Math.cos(_*Math.PI/2))}}let s=We(512,512),r=s.getContext("2d"),a=r.createImageData(512,512),o=a.data;for(let c=0;c<512;c++)for(let h=0;h<512;h++){let d=(m,u)=>t[(u+512)%512*512+(m+512)%512],f=(d(h+1,c)-d(h-1,c))*2.2,p=(d(h,c+1)-d(h,c-1))*2.2,g=Math.hypot(f,p,1),_=(c*512+h)*4;o[_]=(-f/g*.5+.5)*255,o[_+1]=(-p/g*.5+.5)*255,o[_+2]=(1/g*.5+.5)*255,o[_+3]=255}r.putImageData(a,0,0);let l=new en(s);return l.wrapS=l.wrapT=di,l.repeat.set(3,3),l}function Wc(){let i=We(128,512),t=i.getContext("2d");t.fillStyle="#121316",t.fillRect(0,0,128,512),t.fillStyle="#020203";for(let n=6;n<512;n+=10)for(let s=6+n/10%2*5;s<128;s+=10)t.beginPath(),t.arc(s,n,2.4,0,7),t.fill();let e=new en(i);return e.colorSpace=xe,e.anisotropy=8,e}function Xc(){let e=We(720,480),n=e.getContext("2d"),s=new en(e);s.colorSpace=xe;let r=a=>{Hr(n,720,480,a,!1),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=2;let o=720*.33,l=480*.48,c=46;for(let[d,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.beginPath(),n.moveTo(o+d*c,l+f*c*.7-f*14),n.lineTo(o+d*c,l+f*c*.7),n.lineTo(o+d*c-d*14,l+f*c*.7),n.stroke();n.font="600 20px Manrope, Arial, sans-serif",n.fillStyle="#fff",Math.floor(a*2)%2===0&&(n.fillStyle="#ff3030",n.beginPath(),n.arc(28,28,8,0,7),n.fill());let h=Math.floor(a*25);n.fillStyle="#fff",n.fillText(`REC  00:${String(Math.floor(h/25/60)).padStart(2,"0")}:${String(Math.floor(h/25)%60).padStart(2,"0")}`,44,35),n.fillText("4K 25p",624,35),n.fillText("1/50   F1.8   ISO 400   \u25A0\u25A0\u25A0\u25A1",24,460),s.needsUpdate=!0};return r(0),{tex:s,draw:r}}var ws=new I;function an(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ws.copy(t),ws[n]=0,ws.normalize();let c=.5*a/(a+o),h=1-ws.angleTo(i)/l;return Math.sign(ws[e])===1?h*c:o/(a+o)+c+c*(1-h)}var be=class extends je{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new I,_=.5/s;for(let m=0,u=0;m<h.length;m+=3,u+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[u+0]=an(g,l,"z","y",r,n),f[u+1]=1-an(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[u+0]=1-an(g,l,"z","y",r,n),f[u+1]=1-an(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[u+0]=1-an(g,l,"x","z",r,t),f[u+1]=an(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[u+0]=1-an(g,l,"x","z",r,t),f[u+1]=1-an(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[u+0]=1-an(g,l,"x","y",r,t),f[u+1]=1-an(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[u+0]=an(g,l,"x","y",r,t),f[u+1]=1-an(g,l,"y","x",r,e);break}}};var og=(i,t)=>new Mt(i,t),As=(i,t=96)=>new Mr(i.map(e=>og(e[0],e[1])),t),Ut=(i,t,e=!0)=>{let n=new Vt(i,t);return n.castShadow=e,n.receiveShadow=!0,n};function qc(i){return{lacquer:new Se({color:460810,roughness:.16,metalness:0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.2}),resin:new Se({color:723982,roughness:.32,clearcoat:.6,clearcoatRoughness:.2}),gold:new ce({color:14858356,metalness:1,roughness:.2,envMapIntensity:1.4}),darkFeed:new ce({color:328965,roughness:.6}),slot:new Ge({color:657154}),anodized:new Se({color:1710878,roughness:.48,metalness:.55,clearcoat:.15,clearcoatRoughness:.5}),rubber:new ce({color:789517,roughness:.9}),steel:new ce({color:10462379,metalness:1,roughness:.28}),blackMetal:new ce({color:1118740,metalness:.8,roughness:.35}),glass:new Se({color:329484,metalness:.1,roughness:.02,clearcoat:1,clearcoatRoughness:0,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessRange:[250,700],envMapIntensity:2.2}),alu:new Se({color:8224903,metalness:1,roughness:.34,clearcoat:.1,envMapIntensity:1.1}),aluDark:new ce({color:5593182,metalness:1,roughness:.4}),keys:new ce({color:855311,roughness:.55,metalness:.1}),bezel:new Se({color:197380,roughness:.25,clearcoat:.3,clearcoatRoughness:.3}),env:i}}function Yc(i){let t=new Ke;t.name="pen";let e=.9;t.add(Ut(As([[.001,1.75],[.36,1.75],[.4,2.2],[.43,3.2],[.5,4],[.52,4.25],[.001,4.25]]),i.resin)),t.add(Ut(As([[.001,4.5],[.6,4.5],[.63,6],[.62,10],[.58,12.6],[.5,13.3],[.001,13.3]]),i.lacquer)),t.add(Ut(As([[.001,13.55],[.49,13.55],[.44,14.1],[.3,14.45],[.001,14.55]]),i.lacquer));let n=(R,T,A)=>t.add(Ut(As([[A-.02,R],[A,R+.02],[A,R+T-.02],[A-.02,R+T]],96),i.gold));n(4.25,.25,.645),n(13.3,.25,.53),n(3.98,.07,.535);let s=Ut(new Qn(.16,32,16),i.gold);s.position.y=14.55,t.add(s);let r=Ut(new Ue(.22,.3,1.6,32,1,!1,Math.PI,Math.PI),i.darkFeed);r.position.set(0,1.2,-.02),t.add(r);let a=new we,o=.4,l=48,c=24,h=[],d=[],f=[],p=R=>{if(R>.62)return .38+(R-.62)*.15;let A=R/.62;return .012+.37*Math.sin(A*Math.PI/2)**.85};for(let R=0;R<=l;R++){let T=R/l,A=T*2.1,P=p(T),b=(1-T)**2*-.16;for(let v=0;v<=c;v++){let C=v/c*2-1,O=C*P/o;h.push(Math.sin(O)*o,A,Math.cos(O)*o-o+.32+b+(T<.08?(.08-T)*-.6:0)),d.push(v/c,T)}}for(let R=0;R<l;R++)for(let T=0;T<c;T++){let A=R*(c+1)+T,P=A+c+1;f.push(A,P,A+1,P,P+1,A+1)}a.setAttribute("position",new re(h,3)),a.setAttribute("uv",new re(d,2)),a.setIndex(f),a.computeVertexNormals();let g=i.gold.clone();g.side=dn;let _=Ut(a,g);_.position.y=.02,t.add(_);let m=R=>.32-.16*(1-Math.min(1,Math.max(0,(R-.02)/2.1)))**2+.006,u=Ut(new je(.016,.72,.01),i.slot,!1);u.position.set(0,.86,m(.86)),u.rotation.x=Math.atan((m(1.22)-m(.5))/.72),t.add(u);let E=Ut(new Ue(.055,.055,.012,24),i.slot,!1);E.rotation.x=Math.PI/2,E.position.set(0,1.26,m(1.26)),t.add(E);for(let R=0;R<3;R++){let T=Ut(new $i(.15+R*.05,.005,6,40,Math.PI),i.slot,!1);T.scale.z=.3,T.position.set(0,1.62,m(1.62)-.003),T.rotation.z=Math.PI,t.add(T)}let M=Ut(new be(.22,3.6,.12,3,.05),i.gold);M.position.set(0,11.6,.68),t.add(M);let x=Ut(new Qn(.12,24,12),i.gold);return x.position.set(0,9.85,.7),t.add(x),t.scale.setScalar(e),t}function Zc(i){let t=new Ke;t.name="camera";let e=Gc(),n=new Se({color:855310,roughness:.72,normalMap:e,normalScale:new Mt(.9,.9),clearcoat:.08}),s=new Se({color:1315862,roughness:.38,metalness:.1,clearcoat:.35,clearcoatRoughness:.35}),r=new ce({color:13225169,metalness:1,roughness:.18}),a=new Se({color:921104,roughness:.45,metalness:.3,clearcoat:.25}),o=new ce({color:657931,roughness:.95}),l=Ut(new be(13.2,8,5,8,1.1),s);t.add(l);let c=Ut(new be(12.4,6.4,.25,6,.12),n);c.position.set(0,-.5,2.45),t.add(c);let h=Ut(new be(3.4,8.2,7.4,8,1.55),n);h.position.set(-4.95,-.05,1.2),t.add(h);let d=new be(5.8,2.6,4.6,6,.5),f=d.attributes.position;for(let ht=0;ht<f.count;ht++){let vt=f.getY(ht),Pt=(vt+1.3)/2.6;f.setX(ht,f.getX(ht)*(1-.42*Pt));let $t=f.getZ(ht);f.setZ(ht,$t>0?$t*(1-.55*Pt):$t*(1-.12*Pt))}d.computeVertexNormals();let p=Ut(d,s);p.position.set(.6,4.95,-.35),t.add(p);let g=Ut(new be(2.6,.9,.12,3,.05),new ce({color:1908e3,roughness:.3,metalness:.6}),!1);g.position.set(.6,4.55,1.95),g.rotation.x=-.55,t.add(g);let _=Ut(new be(2,.25,2,2,.05),r);_.position.set(.6,6.32,-.6),t.add(_);let m=Ut(new be(3.2,2.2,1,4,.4),i.rubber);m.position.set(.6,4.7,-2.85),t.add(m);let u=Ut(new tn(1.8,1.1),new Se({color:131587,roughness:.05,clearcoat:1}),!1);u.position.set(.6,4.7,-3.46),u.rotation.y=Math.PI,t.add(u);let E=Ut(new Ue(1.25,1.25,.75,64),new ce({color:1579034,roughness:.5,metalness:.4}));E.position.set(4.3,4.35,-.3),t.add(E);let M=new Vt(new Ms(1.2,64),new ce({map:lg(),roughness:.45,metalness:.3}));M.rotation.x=-Math.PI/2,M.position.set(4.3,4.735,-.3),t.add(M);let x=new Ji(new je(.07,.6,.09),i.rubber,64),R=new _e;for(let ht=0;ht<64;ht++){let vt=ht/64*Math.PI*2;R.position.set(4.3+Math.cos(vt)*1.26,4.35,-.3+Math.sin(vt)*1.26),R.rotation.y=-vt,R.updateMatrix(),x.setMatrixAt(ht,R.matrix)}t.add(x);let T=Ut(new Ue(.85,.85,.3,48),i.blackMetal);T.position.set(-4.8,4.2,2.6),T.rotation.x=.25,t.add(T);let A=Ut(new Ue(.55,.6,.35,48),r);A.position.set(-4.8,4.42,2.66),A.rotation.x=.25,t.add(A);let P=Ut(new Ue(.95,.95,.4,48),i.blackMetal);P.position.set(-3.7,3.55,3.9),P.rotation.x=Math.PI/2-.3,t.add(P),[[6.5,2.8],[-6.55,2.8]].forEach(([ht,vt])=>{let Pt=Ut(new $i(.42,.13,12,24),r);Pt.position.set(ht,vt,.6),Pt.rotation.y=Math.PI/2,t.add(Pt)});let b=Ut(new be(8.4,5.6,.25,4,.1),new Se({color:328966,roughness:.1,clearcoat:1}));b.position.set(1.2,-.7,-2.6),t.add(b);let v=new Vt(new tn(7.6,5.07),new Ge({color:16777215}));v.position.set(1.2,-.7,-2.74),v.rotation.y=Math.PI,v.name="monitorScreen",t.add(v),[[-4.3,1.8],[-4.3,.6],[-4.3,-.6],[-4.3,-1.8],[-3.2,2.6]].forEach(([ht,vt])=>{let Pt=Ut(new Ue(.32,.32,.18,24),i.blackMetal);Pt.rotation.x=Math.PI/2,Pt.position.set(ht,vt,-2.58),t.add(Pt)});let C=Ut(new $i(.75,.22,16,40),i.blackMetal);C.position.set(-4.2,-2.9,-2.58),t.add(C);let O=new Vt(new Qn(.28,24,12),new Ge({color:new Rt(3,.1,.08)}));O.scale.z=.4,O.position.set(-3.05,2.1,2.62),O.name="tally",t.add(O);let F=Ut(new Ue(.42,.42,.3,32),r);F.rotation.x=Math.PI/2,F.position.set(3.9,-1.2,2.65),t.add(F);let H=new Ke;H.position.set(.6,-.4,2.5),t.add(H);let J=Ut(new Ue(3.05,3.05,.35,96),r);J.rotation.x=Math.PI/2,J.position.z=.18,H.add(J);let j=Ut(As([[2.9,.35],[3.15,.4],[3.15,1.45],[3.05,1.5],[3.05,3.85],[3.2,3.95],[3.2,5.05],[3,5.15],[2.55,5.15],[2.45,4.9],[.001,4.9]],128),a);j.rotation.x=Math.PI/2,H.add(j);let V=new Ke;V.name="focus",H.add(V);let st=Ut(new Ue(3.22,3.22,2.2,128,1,!0),o);st.rotation.x=Math.PI/2,st.position.z=2.65,V.add(st);let dt=new Ji(new je(.1,.09,2.1),o,150),xt=new _e;for(let ht=0;ht<150;ht++){let vt=ht/150*Math.PI*2;xt.position.set(Math.cos(vt)*3.27,Math.sin(vt)*3.27,2.65),xt.rotation.z=vt,xt.updateMatrix(),dt.setMatrixAt(ht,xt.matrix)}dt.castShadow=!0,V.add(dt);let nt=Ut(new Ue(3.16,3.16,1,128,1,!0),new Se({map:il("\u221E|10|5|3|2|1.5|1|0.7|0.45m|",1024,64,"#e9e9e9","#0e0e10",26),roughness:.4,clearcoat:.4}));nt.rotation.x=Math.PI/2,nt.position.z=.95,H.add(nt);let Bt=Ut(new Ue(3.21,3.21,1,128,1,!0),new Se({map:il("55mm 1:1.8|\u24C2 \u03A658mm|",1024,64,"#dcdcdc","#0e0e10",26),roughness:.4,clearcoat:.4}));Bt.rotation.x=Math.PI/2,Bt.position.z=4.5,H.add(Bt);let X=Ut(new Ms(.1,16),new Ge({color:14165549}),!1);X.position.set(0,3.2,.37),H.add(X);let Q=Ut(new Ue(2.45,2.2,.8,64),new ce({color:65794,roughness:.3}),!1);Q.rotation.x=Math.PI/2,Q.position.z=4.4,H.add(Q);let gt=Ut(new Qn(5.2,64,32,0,Math.PI*2,0,.44),i.glass,!1);gt.rotation.x=Math.PI/2,gt.position.z=4.95-5.2*Math.cos(.44),H.add(gt);let it=Ut(new Qn(2.6,48,24,0,Math.PI*2,0,.55),new Se({color:662034,roughness:0,clearcoat:1,iridescence:1,iridescenceThicknessRange:[300,600],transparent:!0,opacity:.85}),!1);return it.rotation.x=Math.PI/2,it.position.z=4.15-2.6*Math.cos(.55)+.2,it.scale.setScalar(.75),H.add(it),t.position.y=0,t}function lg(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#17171a",t.fillRect(0,0,256,256),t.fillStyle="#eee",t.font="600 24px Manrope, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",["M","Av","Tv","P","A+","\u25A3","C1"].forEach((n,s)=>{let r=-Math.PI/2+s*.62-1.2;t.fillText(n,128+Math.cos(r)*92,128+Math.sin(r)*92)}),t.strokeStyle="#2a2a2e",t.lineWidth=3,t.beginPath(),t.arc(128,128,60,0,7),t.stroke();let e=new en(i);return e.colorSpace=xe,e}function Jc(i){let t=new Ke;t.name="laptop";let e=14,n=9.6,s=.42,r=new ce({color:328966,metalness:.3,roughness:.62,envMapIntensity:.3}),a=new ce({color:2369067,metalness:1,roughness:.42,envMapIntensity:.4}),o=Ut(new be(e,s,n,6,.2),r);o.position.y=s/2,t.add(o);let l=Ut(new be(e-.1,.03,n-.1,3,.015),a,!1);l.position.y=s-.01,t.add(l);let c=Ut(new be(e-.3,.03,n-.3,3,.15),r,!1);c.position.y=s+.005,t.add(c);let h=new Vt(new tn(11.4,4.75),new Ge({color:new Rt(.18,.36,1.1)}));h.rotation.x=-Math.PI/2,h.position.set(0,s+.015,-1.35),h.name="keyGlow",t.add(h);let d=[14,14,13,12,11,9],f=new be(.66,.1,.62,2,.06),p=new ce({color:394759,roughness:.8,metalness:0,envMapIntensity:.3}),g=new Ji(f,p,80),_=0,m=new _e;d.forEach((b,v)=>{let C=-3.4+v*.8,O=.8,F=b*O;for(let H=0;H<b;H++)m.position.set(-F/2+O*(H+.5),s+.07,C),m.scale.set(v===5&&H===4?4.3:1,1,v===0?.55:1),v===5&&H>4&&(m.position.x+=2.6),m.updateMatrix(),g.setMatrixAt(_++,m.matrix)}),g.count=_,g.receiveShadow=!0,t.add(g);let u=new ce({map:Wc(),roughness:.6,metalness:.4});[-6.2,6.2].forEach(b=>{let v=new Vt(new tn(.9,4.8),u);v.rotation.x=-Math.PI/2,v.position.set(b,s+.024,-1.35),t.add(v)});let E=Ut(new be(6.4,.02,3.5,2,.02),new Se({color:723725,roughness:.15,clearcoat:1,clearcoatRoughness:.08}),!1);E.position.set(0,s+.012,2.6),t.add(E);let M=new Ke;M.position.set(0,s+.13,-n/2+.12),M.name="hinge",t.add(M);let x=Ut(new be(e,.22,n-.2,6,.1),r);x.position.set(0,.11,n/2-.22),M.add(x);let R=Ut(new be(e-.08,.02,n-.28,3,.01),a,!1);R.position.set(0,.215,n/2-.22),M.add(R);let T=Ut(new be(e-.15,.03,n-.36,3,.012),new ce({color:131587,roughness:.4,metalness:0,envMapIntensity:.12}),!1);T.position.set(0,-.005,n/2-.22),M.add(T);let A=new Vt(new tn(13.5,8.44),new Ge({color:0}));A.rotation.x=Math.PI/2,A.position.set(0,-.025,n/2-.2),A.name="laptopScreen",M.add(A);let P=Ut(new Ue(.2,.2,12.4,32),r);return P.rotation.z=Math.PI/2,M.add(P),t}var $c="data:font/woff2;base64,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";var Kc=Object.assign({mode:"session"},window.FILM_INTRO||{}),Qc=/[?&]fi-debug/.test(location.search),jc="fi-seen",Gr=document.documentElement,hg=(()=>{try{return sessionStorage.getItem(jc)}catch{return null}})(),ug=!Qc&&(Kc.mode==="off"||Kc.mode==="session"&&hg||matchMedia("(prefers-reduced-motion: reduce)").matches||!window.WebGLRenderingContext);ug?Gr.classList.remove("fi-on"):dg();function dg(){window.__fiStarted=!0,Gr.classList.add("fi-on");try{sessionStorage.setItem(jc,"1")}catch{}let i=document.createElement("style");i.textContent=`
#fi{position:fixed;inset:0;z-index:2147483000;background:#040507;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;outline:none;transition:opacity .8s ease}
#fi::-webkit-scrollbar{display:none}
#fi .fi-stage{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden}
#fi .fi-space{height:620vh}
#fi .fi-hint{position:absolute;left:50%;bottom:calc(6vh + 22px);transform:translateX(-50%);font:500 12px Manrope,system-ui,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#cfd6e4;display:flex;flex-direction:column;align-items:center;gap:10px;transition:opacity .5s}
#fi .fi-hint i{width:1px;height:38px;background:linear-gradient(#7fa7ff,transparent);animation:fi-h 1.6s ease-in-out infinite;transform-origin:top}
@keyframes fi-h{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}
#fi .fi-prog{position:absolute;right:clamp(14px,2.4vw,30px);top:50%;width:2px;height:120px;margin-top:-60px;background:rgba(255,255,255,.12);border-radius:2px}
#fi .fi-prog b{position:absolute;left:0;top:0;width:100%;background:#7fa7ff;border-radius:2px;box-shadow:0 0 10px #7fa7ff}
#fi.out{opacity:0;pointer-events:none}
#fi canvas{display:block;width:100%!important;height:100%!important}
#fi .fi-grain{position:absolute;inset:-50%;pointer-events:none;opacity:.07;mix-blend-mode:overlay;
 background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");animation:fi-g .6s steps(4) infinite}
@keyframes fi-g{0%{transform:translate(0,0)}25%{transform:translate(-4%,3%)}50%{transform:translate(3%,-2%)}75%{transform:translate(-2%,-4%)}}
#fi .fi-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,.72) 100%)}
#fi .fi-bars:before,#fi .fi-bars:after{content:"";position:absolute;left:0;right:0;height:6vh;background:#000;pointer-events:none}
#fi .fi-bars:before{top:0}#fi .fi-bars:after{bottom:0}
#fi .fi-step{position:absolute;left:clamp(20px,5vw,72px);bottom:calc(6vh + clamp(18px,4vh,44px));font:500 13px/1 Manrope,system-ui,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#cfd6e4;opacity:0;transform:translateY(10px);transition:opacity .7s ease,transform .7s ease}
#fi .fi-step b{display:block;font:700 clamp(30px,5vw,64px)/1 Syne,system-ui,sans-serif;letter-spacing:-.02em;text-transform:none;color:#f3f5f9;margin-top:10px}
#fi .fi-step.on{opacity:1;transform:none}
#fi .fi-end{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none;opacity:0;transition:opacity 1s ease}
#fi .fi-end.on{opacity:1}
#fi .fi-end p{font:500 13px Manrope,system-ui,sans-serif;letter-spacing:.42em;text-transform:uppercase;color:#7fa7ff;margin:0 0 16px}
#fi .fi-end h2{font:800 clamp(36px,7vw,104px)/.95 Syne,system-ui,sans-serif;letter-spacing:-.04em;color:#f4f6fa;margin:0;text-shadow:0 10px 60px rgba(0,0,0,.6)}
#fi .fi-end h2 i{font-style:normal;color:#a9b3c4}
#fi .fi-skip{position:absolute;top:calc(6vh + 16px);right:clamp(16px,4vw,48px);background:rgba(10,12,16,.5);color:#dfe5ef;border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:10px 18px;font:500 12px Manrope,system-ui,sans-serif;letter-spacing:.24em;text-transform:uppercase;cursor:pointer;backdrop-filter:blur(6px);transition:background .2s,border-color .2s}
#fi .fi-skip:hover{background:rgba(40,60,110,.55);border-color:rgba(127,167,255,.6)}
#fi .fi-load{position:absolute;inset:0;display:grid;place-content:center;font:700 22px Syne,system-ui,sans-serif;color:#cfd6e4;letter-spacing:-.01em;transition:opacity .6s}
#fi .fi-load span{animation:fi-p 1.4s ease-in-out infinite}
@keyframes fi-p{50%{opacity:.35}}
html.fi-on,html.fi-on body{overflow:hidden!important}`,document.head.appendChild(i);let t=document.createElement("div");t.id="fi",t.innerHTML=`<div class="fi-stage"><div class="fi-load"><span>frames.devansh</span></div><div class="fi-vig"></div><div class="fi-grain"></div><div class="fi-bars"></div>
<div class="fi-step" data-s="0">01 / Script<b>Written.</b></div><div class="fi-step" data-s="1">02 / Camera<b>Shot.</b></div><div class="fi-step" data-s="2">03 / Edit<b>Edited.</b></div>
<div class="fi-end"><p>frames.devansh</p><h2>Written. <i>Shot.</i><br>Edited.</h2></div>
<div class="fi-hint">Scroll<i></i></div><div class="fi-prog"><b></b></div>
<button class="fi-skip" type="button">Skip intro</button></div><div class="fi-space"></div>`,(document.body||Gr).appendChild(t);let e=[...t.querySelectorAll(".fi-step")],n=t.querySelector(".fi-end"),s=t.querySelector(".fi-hint"),r=t.querySelector(".fi-prog b"),a=t.querySelector(".fi-stage");t.tabIndex=-1;try{t.focus({preventScroll:!0})}catch{}let o=!1,l=0,c=null,h=()=>{if(o)return;o=!0,t.classList.add("out"),Gr.classList.remove("fi-on"),window.dispatchEvent(new Event("film-intro-end"));let p={passive:!1,capture:!0},g=()=>{try{window.scrollTo(0,0)}catch{}},_=0,m=()=>{removeEventListener("wheel",u,p),removeEventListener("touchmove",u,p),g()},u=E=>{E.preventDefault(),clearTimeout(_),_=setTimeout(m,450)};addEventListener("wheel",u,p),addEventListener("touchmove",u,p),g(),requestAnimationFrame(g),_=setTimeout(m,900),setTimeout(()=>{cancelAnimationFrame(l);try{c&&c.dispose(),c&&c.forceContextLoss()}catch{}t.remove()},1100)};t.querySelector(".fi-skip").onclick=h,addEventListener("keydown",p=>{p.key==="Escape"&&h()});let d=new FontFace("Caveat",`url(${$c})`,{weight:"600"});Promise.race([d.load().then(p=>document.fonts.add(p)),new Promise(p=>setTimeout(p,2500))]).catch(()=>{}).then(()=>{try{f()}catch(p){console.warn("Film intro failed:",p),h()}});function f(){let p=matchMedia("(max-width: 760px), (pointer: coarse)").matches;c=new _r({antialias:!0,powerPreference:"high-performance"}),c.setPixelRatio(Math.min(devicePixelRatio,p?1.5:2)),c.setSize(innerWidth,innerHeight),c.toneMapping=Es,c.toneMappingExposure=1.05,c.shadowMap.enabled=!0,c.shadowMap.type=Bo,a.insertBefore(c.domElement,a.firstChild);let g=new Zi;g.background=new Rt(263431),g.fog=new xr(263431,.022);let _=new Yi(c);g.environment=_.fromScene(new Lr,.04).texture,g.environmentIntensity=.55;let m=new De(32,innerWidth/innerHeight,.1,400),u=new Tr(16769727,950,0,.62,.8,2);u.position.set(-9,24,12),u.target.position.set(0,1,0),u.castShadow=!0,u.shadow.mapSize.set(p?1024:2048,p?1024:2048),u.shadow.bias=-2e-4,u.shadow.normalBias=.02,u.shadow.radius=6,g.add(u,u.target);let E=new bs(7314431,2.6);E.position.set(8,10,-14),g.add(E);let M=new bs(16756848,.6);M.position.set(-14,4,-6),g.add(M),g.add(new Er(9086166,1182213,.12));let x=kc(),R=new Vt(new tn(140,140),new Se({map:x.map,roughnessMap:x.rough,roughness:.7,clearcoat:.35,clearcoatRoughness:.35}));R.material.map.repeat.set(5,5),R.material.roughnessMap.repeat.set(5,5),R.rotation.x=-Math.PI/2,R.receiveShadow=!0,g.add(R);let T=Hc(),A=new I(0,.012,5),P=new Vt(new tn(_n.w,_n.h,1,1),new ce({map:T.tex,color:10657430,roughness:.9,transparent:!0}));P.rotation.x=-Math.PI/2,P.rotation.z=.05,P.position.copy(A),P.receiveShadow=!0,g.add(P);let b=(K,_t)=>{let yt=new I(K/_n.px-_n.w/2,_n.h/2-_t/_n.px,0);return P.localToWorld(yt)},v=qc(),C=Yc(v),O=Zc(v),F=Jc(v);g.add(C,O,F);let H=Xc(),J=Vc(),W=O.getObjectByName("monitorScreen");W.material.map=H.tex,W.material.needsUpdate=!0;let j=F.getObjectByName("laptopScreen"),V=F.getObjectByName("hinge");j.material.map=J.tex;let st=O.getObjectByName("tally"),dt=O.getObjectByName("focus");O.scale.setScalar(.92);let xt=F.getObjectByName("keyGlow"),nt={w0:.5,w1:4.6,lift1:5.5,a1:7,b0:9.8,b1:11.3,open1:12.5,push1:15.4,end:16.6,fade:15.7},Bt=K=>Math.min(1,Math.max(0,K)),X=(K,_t,yt)=>{let Lt=Bt((yt-K)/(_t-K));return Lt*Lt*(3-2*Lt)},Q=(K,_t,yt)=>{let Lt=Bt((yt-K)/(_t-K));return Lt*Lt*Lt*(Lt*(Lt*6-15)+10)},gt=new I(0,1,0),it=14.55*.9,ht=(K,_t)=>{let yt=K.clone().normalize(),Lt=_t.clone().sub(yt.clone().multiplyScalar(_t.dot(yt))).normalize(),zt=yt.clone().cross(Lt);return new pn().setFromRotationMatrix(new le().makeBasis(zt,yt,Lt))},vt=new I(.36,.8,.48).normalize(),Pt=ht(vt,gt),$t=new I(0,6.2,0),Yt=K=>{let _t=-.5+K*.35,yt=new I(Math.cos(_t),.42,Math.sin(_t)).normalize();return ht(yt,gt)},fe=K=>{let _t=Bt((K-nt.w0)/(nt.w1-nt.w0)),yt=T.write(N??_t),Lt=b(yt.x,yt.y),zt=K>nt.w0&&K<nt.w1?1:0;Lt.x+=Math.sin(K*23)*.05*zt,Lt.z+=Math.sin(K*17.3)*.07*zt;let te=(K<nt.w0?1-X(0,nt.w0,K):0)*.8+Math.abs(Math.sin(K*13))*.06*zt,Fe=Pt.clone(),Ee=Lt.clone().add(vt.clone().multiplyScalar(it*.5+te)).add(new I(0,te*.4,0)),Ie=Q(nt.w1,nt.lift1,K),ge=Yt(K),on=new I(0,Math.sin(K*1.3)*.15,0);C.position.copy(Ee.lerp($t.clone().add(on),Ie)),C.quaternion.copy(Fe.slerp(ge,Ie)),C.position.sub(new I(0,it*.5,0).applyQuaternion(C.quaternion))},N=null,Ne=K=>{let _t=-.75+(K-nt.a1)*.16;O.position.set($t.x,$t.y+Math.sin(K*1.1)*.15,$t.z),O.rotation.set(.05,_t,0)},Zt=-1.88,qt=K=>{F.position.set(0,0,.5),F.rotation.set(0,0,0),V.rotation.x=Zt*Q(nt.b1+.1,nt.open1,K)},At=p?9e3:18e3;function ee(K,_t,yt){K.updateMatrixWorld(!0);let Lt=[],zt=0;K.traverse(ge=>{if(ge.isMesh&&!ge.isInstancedMesh&&ge.geometry.attributes.position){let on=ge.geometry.index?ge.geometry.toNonIndexed():ge.geometry,On=on.attributes.position,S=ge.matrixWorld,D=0,z=new I,k=new I,U=new I;for(let rt=0;rt<On.count;rt+=3)z.fromBufferAttribute(On,rt).applyMatrix4(S),k.fromBufferAttribute(On,rt+1).applyMatrix4(S),U.fromBufferAttribute(On,rt+2).applyMatrix4(S),D+=k.sub(z).cross(U.sub(z)).length()*.5;let et=new Vt(on,ge.material);Lt.push({s:new Ur(et).build(),m:S,area:D,col:(ge.material.color||new Rt(1,1,1)).clone()}),zt+=D}});let te=new Float32Array(_t*3),Fe=new Float32Array(_t*3),Ee=new I,Ie=0;return Lt.forEach((ge,on)=>{let On=on===Lt.length-1?_t-Ie:Math.round(_t*ge.area/zt),S=ge.col.clone().lerp(yt,.82).multiplyScalar(1.1).add(yt.clone().multiplyScalar(.18));for(let D=0;D<On&&Ie<_t;D++,Ie++)ge.s.sample(Ee),Ee.applyMatrix4(ge.m),te.set([Ee.x,Ee.y,Ee.z],Ie*3),Fe.set([S.r,S.g,S.b],Ie*3)}),{pos:te,col:Fe}}let Ct=new Rt(.62,.72,1),w=new Rt(.32,.52,1.25),y=new Rt(.78,.84,1);fe(nt.lift1),Ne(nt.a1),qt(nt.b1),V.rotation.x=0;let B=ee(C,At,Ct),Z=ee(O,At,w);Ne(nt.b0);let $=ee(O,At,w),q=ee(F,At,y),St=new ve({transparent:!0,depthWrite:!1,blending:Bi,uniforms:{uP:{value:0},uT:{value:0},uC:{value:$t.clone()},uPix:{value:c.getPixelRatio()*innerHeight/900}},vertexShader:`
    attribute vec3 aB; attribute vec3 aCA; attribute vec3 aCB; attribute vec4 aR;
    uniform float uP, uT, uPix; uniform vec3 uC; varying vec3 vC; varying float vA;
    void main(){
      float d = aR.x * 0.3; float e = clamp((uP - d) / 0.7, 0., 1.); e = e*e*e*(e*(e*6.-15.)+10.);
      float arc = sin(e * 3.14159);
      vec3 p = mix(position, aB, e);
      vec3 rel = p - uC; float ang = arc * (0.9 + aR.y * 1.3);
      float cs = cos(ang), sn = sin(ang); rel.xz = mat2(cs, -sn, sn, cs) * rel.xz;
      p = uC + rel * (1. + arc * (0.06 + 0.22 * aR.z));
      p.y += arc * (aR.w - 0.4) * 1.2;
      p += vec3(sin(uT*2.3 + aR.x*50.), cos(uT*1.9 + aR.y*40.), sin(uT*2.7 + aR.z*30.)) * 0.12 * arc;
      vC = mix(aCA, aCB, e) * (0.85 + arc * 0.9) * mix(1.0, 1.7, step(0.985, aR.y));
      vA = smoothstep(0.0, 0.12, uP) * (1. - smoothstep(0.86, 1.0, uP));
      vec4 mv = modelViewMatrix * vec4(p, 1.);
      gl_PointSize = (1.6 + aR.z * 2.4) * (1. + arc * 0.8) * uPix * 12. / -mv.z;
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`varying vec3 vC; varying float vA;
    void main(){ vec2 q = gl_PointCoord - .5; float r = dot(q, q); if(r > .25) discard;
      float a = exp(-r * 22.); gl_FragColor = vec4(vC * a * vA * 0.8, a * vA); }`}),lt=(K,_t)=>{let yt=new we;yt.setAttribute("position",new Te(K.pos,3)),yt.setAttribute("aB",new Te(_t.pos,3)),yt.setAttribute("aCA",new Te(K.col,3)),yt.setAttribute("aCB",new Te(_t.col,3));let Lt=new Float32Array(At*4);for(let te=0;te<Lt.length;te++)Lt[te]=Math.random();yt.setAttribute("aR",new Te(Lt,4));let zt=new yr(yt,St.clone());return zt.frustumCulled=!1,zt.visible=!1,g.add(zt),zt},ft=lt(B,Z),Wt=lt($,q);Wt.material.uniforms.uC.value=new I(0,3.6,.5);let tt=new Map,pt=(K,_t)=>{K.visible=_t>.001,K.traverse(yt=>{if(!yt.isMesh)return;(Array.isArray(yt.material)?yt.material:[yt.material]).forEach(zt=>{tt.has(zt)||tt.set(zt,{t:zt.transparent,dw:zt.depthWrite});let te=tt.get(zt);zt.transparent=_t<1?!0:te.t,zt.opacity=_t,zt.depthWrite=_t>.6?te.dw:!1})})},It=(K,_t,yt)=>K.clone().lerp(_t,yt),mt=(()=>{qt(nt.end),F.updateMatrixWorld(!0);let K=j.getWorldPosition(new I),_t=new I(0,0,1).applyQuaternion(j.getWorldQuaternion(new pn));return{c:K,n:_t}})(),Xt=[[0,[-6.4,1.6,4.4],[-4.4,.25,2.2]],[2.4,[-1.8,2.5,5.6],[-1,.25,1.2]],[4.6,[3.6,3.4,7.2],[2,.6,1.8]],[5.9,[-3,10,23],[0,5.8,0]],[7,[-12,10,21],[0,6.4,0]],[9.8,[13,11,19],[0,6.2,.6]],[11.4,[0,12.5,24],[0,3,0]],[12.6,[-3.5,9,19],[0,3.4,-1.5]],[nt.push1,mt.c.clone().add(mt.n.clone().multiplyScalar(10.6)).toArray(),mt.c.toArray()]],Ot=K=>{let _t=Bt((K-nt.w0)/(nt.w1-nt.w0)),yt=T.write(_t);return b(yt.x,yt.y)},ae=K=>{let _t=new I;for(let yt=0;yt<8;yt++)_t.add(Ot(Math.max(0,K-yt*.09)));return _t.multiplyScalar(1/8),Ot(K),_t},L=K=>{if(K<nt.w1+1.3){let _t=ae(Math.min(K,nt.w1)),yt=X(0,nt.w1,K),Lt=_t.clone().add(new I(-4.6+yt*.8,2.2+yt*1.2,3.4+yt*1.8)),zt=_t.clone().add(new I(1,.9,-.6)),te=Q(nt.w1-.2,nt.w1+1.3,K);if(te<=0){Lt.x+=Math.sin(Qt*.7)*.05,m.position.copy(Lt),m.lookAt(zt);return}G(K);let Fe=m.position.clone(),Ee=at.clone();m.position.copy(Lt.lerp(Fe,te)),m.lookAt(zt.lerp(Ee,te));return}G(K)},at=new I,G=K=>{let _t=0;for(;_t<Xt.length-2&&K>Xt[_t+1][0];)_t++;let[yt,Lt,zt]=Xt[_t],[te,Fe,Ee]=Xt[_t+1],Ie=Q(yt,te,K),ge=It(new I(...Lt),new I(...Fe),Ie),on=It(new I(...zt),new I(...Ee),Ie);ge.x+=Math.sin(Qt*.7)*.1,ge.y+=Math.sin(Qt*1.1+1)*.07,m.position.copy(ge),m.lookAt(on),at.copy(on)},Y=new Br(c);Y.addPass(new zr(g,m));let ut=new is(new Mt(innerWidth,innerHeight),.5,.6,.94);Y.addPass(ut),Y.addPass(new kr);let ct=()=>{let K=innerWidth,_t=innerHeight,yt=K/_t;m.aspect=yt;let Lt=2*Math.atan(Math.tan(Pr.degToRad(32)/2)*(16/9));m.fov=Pr.clamp(Pr.radToDeg(2*Math.atan(Math.tan(Lt/2)/yt)),32,70),m.updateProjectionMatrix(),c.setSize(K,_t),Y.setSize(K,_t),[ft,Wt].forEach(zt=>zt.material.uniforms.uPix.value=c.getPixelRatio()*_t/900)};addEventListener("resize",ct),ct();let Nt=-1,Qt=0,ye=(K,_t=K)=>{if(Qt=_t,fe(Math.min(K,nt.lift1+.6)),K>nt.lift1){let Ee=Yt(K);C.quaternion.copy(Ee),C.position.copy($t).add(new I(0,Math.sin(K*1.3)*.15,0)).sub(new I(0,it*.5,0).applyQuaternion(Ee))}Ne(K),qt(K);let yt=Bt((K-nt.lift1)/(nt.a1-nt.lift1));ft.visible=yt>0&&yt<1,ft.material.uniforms.uP.value=yt,ft.material.uniforms.uT.value=K,pt(C,1-X(.02,.22,yt));let Lt=Bt((K-nt.b0)/(nt.b1-nt.b0));Wt.visible=Lt>0&&Lt<1,Wt.material.uniforms.uP.value=Lt,Wt.material.uniforms.uT.value=K,pt(O,X(.78,.98,yt)*(1-X(.02,.22,Lt))),pt(F,X(.78,.98,Lt)),pt(P,1-X(nt.b0,nt.b0+1.2,K)),st.material.color.setRGB(Math.floor(Qt*1.6)%2?.25:4,.1,.06),dt.rotation.z=Math.sin(Qt*.6)*.5;let zt=Math.floor(Qt*15);zt!==Nt&&(Nt=zt,O.visible&&H.draw(Qt),F.visible&&J.draw(Qt));let te=X(nt.b1+.6,nt.open1+.2,K);j.material.color.setRGB(te*1.25,te*1.25,te*1.25),xt.material.color.setRGB(.04+.3*te,.06+.6*te,.15+1.9*te),L(K);let Fe=[[.7,4.9],[7.3,9.7],[12,14]];e.forEach((Ee,Ie)=>Ee.classList.toggle("on",K>Fe[Ie][0]&&K<Fe[Ie][1])),n.classList.toggle("on",K>14.2),s.style.opacity=K>.35?0:1,Y.render()};if(t.querySelector(".fi-load").style.opacity=0,Qc){window.__fi={seek:K=>(ye(K),!0),T:nt},ye(0);return}let Kt=.9,Pe=0,Ye=performance.now(),Rs=Ye,ss=K=>{if(o)return;let _t=Math.min(.1,(K-Ye)/1e3);Ye=K;let yt=Math.max(1,t.scrollHeight-t.clientHeight),Lt=Bt(t.scrollTop/yt),zt=Bt(Lt/Kt)*nt.push1;Pe+=(zt-Pe)*(1-Math.exp(-_t*5)),Math.abs(zt-Pe)<.002&&(Pe=zt),ye(Pe,(K-Rs)/1e3),r.style.height=(Lt*100).toFixed(1)+"%";let te=Bt((Lt-Kt)/(1-Kt));a.style.opacity=String(1-te*te),Lt>.995&&h(),l=requestAnimationFrame(ss)};l=requestAnimationFrame(ss)}}})();
