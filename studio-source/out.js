(()=>{var Ll=0,Yo=1,Dl=2;var Q1=1,Ul=2,In=3,Kn=0,Dt=1,jt=2,Jn=0,Ui=1,Ks=2,Zo=3,Jo=4,Nl=5,oi=100,Fl=101,Ol=102,Bl=103,zl=104,kl=200,Vl=201,Hl=202,Gl=203,oa=204,la=205,Wl=206,Xl=207,ql=208,Yl=209,Zl=210,Jl=211,$l=212,Kl=213,Ql=214,ca=0,ha=1,ua=2,Bi=3,fa=4,da=5,pa=6,ma=7,j1=0,jl=1,ec=2,$n=0,tc=1,nc=2,ic=3,Io=4,sc=5,rc=6,ac=7;var el=300,zi=301,ki=302,ga=303,va=304,Mr=306,_a=1e3,hi=1001,xa=1002,pn=1003,oc=1004;var Ss=1005;var en=1006,Er=1007;var ui=1008;var Nn=1009,tl=1010,nl=1011,hs=1012,Lo=1013,fi=1014,Ln=1015,gs=1016,Do=1017,Uo=1018,Vi=1020,il=35902,sl=1021,rl=1022,dn=1023,al=1024,ol=1025,Ni=1026,Hi=1027,ll=1028,No=1029,cl=1030,Fo=1031;var Oo=1033,qs=33776,Ys=33777,Zs=33778,Js=33779,ya=35840,Ma=35841,ba=35842,Sa=35843,wa=36196,Ta=37492,Ea=37496,Aa=37808,Ca=37809,Ra=37810,Pa=37811,Ia=37812,La=37813,Da=37814,Ua=37815,Na=37816,Fa=37817,Oa=37818,Ba=37819,za=37820,ka=37821,$s=36492,Va=36494,Ha=36495,hl=36283,Ga=36284,Wa=36285,Xa=36286;var Qs=2300,qa=2301,Ar=2302,$o=2400,Ko=2401,Qo=2402;var lc=3200,cc=3201;var ul=0,hc=1,Zn="",zt="srgb",Yi="srgb-linear",br="linear",ut="srgb";var xi=7680;var jo=519,uc=512,fc=513,dc=514,fl=515,pc=516,mc=517,gc=518,vc=519,e1=35044;var t1="300 es",Dn=2e3,js=2001,Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cr=Math.PI/180,Ya=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function _c(i,e){return(i%e+e)%e}function Rr(i,e,t){return(1-t)*i+t*e}function ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],E=s[1],S=s[4],M=s[7],F=s[2],C=s[5],A=s[8];return r[0]=a*_+o*E+l*F,r[3]=a*m+o*S+l*C,r[6]=a*d+o*M+l*A,r[1]=c*_+h*E+u*F,r[4]=c*m+h*S+u*C,r[7]=c*d+h*M+u*A,r[2]=f*_+p*E+g*F,r[5]=f*m+p*S+g*C,r[8]=f*d+p*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pr.makeScale(e,t)),this}rotate(e){return this.premultiply(Pr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pr=new Ze;function dl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xc(){let i=er("canvas");return i.style.display="block",i}var n1={};function rs(i){i in n1||(n1[i]=!0,console.warn(i))}function yc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mc(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bc(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var je={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?br:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var i1=[.64,.33,.3,.6,.15,.06],s1=[.2126,.7152,.0722],r1=[.3127,.329],a1=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o1=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[Yi]:{primaries:i1,whitePoint:r1,transfer:br,toXYZ:a1,fromXYZ:o1,luminanceCoefficients:s1,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:i1,whitePoint:r1,transfer:ut,toXYZ:a1,fromXYZ:o1,luminanceCoefficients:s1,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});var yi,Za=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=er("canvas")),yi.width=e.width,yi.height=e.height;let n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sc=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ir(s[a].image)):r.push(Ir(s[a]))}else r=Ir(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ir(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wc=0,qt=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=en,a=ui,o=dn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=vs(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==el)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=el;qt.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(p+1)/2,F=(d+1)/2,C=(h+f)/4,A=(u+_)/4,D=(g+m)/4;return S>M&&S>F?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=A/n):M>F?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=D/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=A/r,s=D/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Qn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new tr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*_,E=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let F=Math.sqrt(S),C=Math.atan2(F,d*E);m=Math.sin(m*C)/F,o=Math.sin(o*C)/F}let M=o*E;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+_*M,m===1-o){let F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lr.copy(this).projectOnVector(e),this.sub(Lr)}reflect(e){return this.sub(Lr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lr=new I,l1=new Yt,di=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Ts.subVectors(this.max,es),Mi.subVectors(e.a,es),bi.subVectors(e.b,es),Si.subVectors(e.c,es),Hn.subVectors(bi,Mi),Gn.subVectors(Si,bi),ei.subVectors(Mi,Si);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ei.z,ei.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ei.z,0,-ei.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ei.y,ei.x,0];return!Dr(t,Mi,bi,Si,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Dr(t,Mi,bi,Si,Ts))?!1:(Es.crossVectors(Hn,Gn),t=[Es.x,Es.y,Es.z],Dr(t,Mi,bi,Si,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},En=[new I,new I,new I,new I,new I,new I,new I,new I],hn=new I,ws=new di,Mi=new I,bi=new I,Si=new I,Hn=new I,Gn=new I,ei=new I,es=new I,Ts=new I,Es=new I,ti=new I;function Dr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=e.dot(ti),c=t.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tc=new di,ts=new I,Ur=new I,us=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tc.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ur.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(Ur)),this.expandByPoint(ts.copy(e.center).sub(Ur))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new I,Nr=new I,As=new I,Wn=new I,Fr=new I,Cs=new I,Or=new I,ir=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nr.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Nr);let r=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=Wn.dot(this.direction),l=-Wn.dot(As),c=Wn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nr).addScaledVector(As,f),p}intersectSphere(e,t){An.subVectors(e.center,this.origin);let n=An.dot(this.direction),s=An.dot(An)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,s,r){Fr.subVectors(t,e),Cs.subVectors(n,e),Or.crossVectors(Fr,Cs);let a=this.direction.dot(Or),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,e);let l=o*this.direction.dot(Cs.crossVectors(Wn,Cs));if(l<0)return null;let c=o*this.direction.dot(Fr.cross(Wn));if(c<0||l+c>a)return null;let h=-o*Wn.dot(Or);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ec,e,Ac)}lookAt(e,t,n){let s=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Xn.crossVectors(n,Wt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Xn.crossVectors(n,Wt)),Xn.normalize(),Rs.crossVectors(Wt,Xn),s[0]=Xn.x,s[4]=Rs.x,s[8]=Wt.x,s[1]=Xn.y,s[5]=Rs.y,s[9]=Wt.y,s[2]=Xn.z,s[6]=Rs.z,s[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],E=n[3],S=n[7],M=n[11],F=n[15],C=s[0],A=s[4],D=s[8],b=s[12],y=s[1],T=s[5],O=s[9],z=s[13],W=s[2],Z=s[6],G=s[10],Q=s[14],H=s[3],te=s[7],re=s[11],me=s[15];return r[0]=a*C+o*y+l*W+c*H,r[4]=a*A+o*T+l*Z+c*te,r[8]=a*D+o*O+l*G+c*re,r[12]=a*b+o*z+l*Q+c*me,r[1]=h*C+u*y+f*W+p*H,r[5]=h*A+u*T+f*Z+p*te,r[9]=h*D+u*O+f*G+p*re,r[13]=h*b+u*z+f*Q+p*me,r[2]=g*C+_*y+m*W+d*H,r[6]=g*A+_*T+m*Z+d*te,r[10]=g*D+_*O+m*G+d*re,r[14]=g*b+_*z+m*Q+d*me,r[3]=E*C+S*y+M*W+F*H,r[7]=E*A+S*T+M*Z+F*te,r[11]=E*D+S*O+M*G+F*re,r[15]=E*b+S*z+M*Q+F*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+_*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],E=u*m*c-_*f*c+_*l*p-o*m*p-u*l*d+o*f*d,S=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,M=h*_*c-g*u*c+g*o*p-a*_*p-h*o*d+a*u*d,F=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,C=t*E+n*S+s*M+r*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=E*A,e[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*A,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*d+n*l*d)*A,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*A,e[4]=S*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*A,e[8]=M*A,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*d-t*u*d)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=F*A,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*A,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,E=l*c,S=l*h,M=l*u,F=n.x,C=n.y,A=n.z;return s[0]=(1-(_+d))*F,s[1]=(p+M)*F,s[2]=(g-S)*F,s[3]=0,s[4]=(p-M)*C,s[5]=(1-(f+d))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+S)*A,s[9]=(m-E)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=wi.set(s[0],s[1],s[2]).length(),a=wi.set(s[4],s[5],s[6]).length(),o=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);let c=1/r,h=1/a,u=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Dn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===Dn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,_;if(o===Dn)g=(a+r)*u,_=-2*u;else if(o===js)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wi=new I,un=new dt,Ec=new I(0,0,0),Ac=new I(1,1,1),Xn=new I,Rs=new I,Wt=new I,c1=new dt,h1=new Yt,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return c1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(c1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return h1.setFromEuler(this),this.setFromQuaternion(h1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cc=0,u1=new I,Ti=new Yt,Cn=new dt,Ps=new I,ns=new I,Rc=new I,Pc=new Yt,f1=new I(1,0,0),d1=new I(0,1,0),p1=new I(0,0,1),m1={type:"added"},Ic={type:"removed"},Ei={type:"childadded",child:null},Br={type:"childremoved",child:null},kt=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new bn,n=new Yt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(f1,e)}rotateY(e){return this.rotateOnAxis(d1,e)}rotateZ(e){return this.rotateOnAxis(p1,e)}translateOnAxis(e,t){return u1.copy(e).applyQuaternion(this.quaternion),this.position.add(u1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(f1,e)}translateY(e){return this.translateOnAxis(d1,e)}translateZ(e){return this.translateOnAxis(p1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ps.copy(e):Ps.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ns,Ps,this.up):Cn.lookAt(Ps,ns,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(m1),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ic),Br.child=e,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(m1),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Rc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Pc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new I(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new I,Rn=new I,zr=new I,Pn=new I,Ai=new I,Ci=new I,g1=new I,kr=new I,Vr=new I,Hr=new I,Gr=new ft,Wr=new ft,Xr=new ft,li=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Rn.subVectors(n,t),zr.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Rn),l=fn.dot(zr),c=Rn.dot(Rn),h=Rn.dot(zr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Gr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Gr.fromBufferAttribute(e,t),Wr.fromBufferAttribute(e,n),Xr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gr,r.x),a.addScaledVector(Wr,r.y),a.addScaledVector(Xr,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Rn.subVectors(e,t),fn.cross(Rn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),fn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ai.subVectors(s,n),Ci.subVectors(r,n),kr.subVectors(e,n);let l=Ai.dot(kr),c=Ci.dot(kr);if(l<=0&&c<=0)return t.copy(n);Vr.subVectors(e,s);let h=Ai.dot(Vr),u=Ci.dot(Vr);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ai,a);Hr.subVectors(e,r);let p=Ai.dot(Hr),g=Ci.dot(Hr);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ci,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return g1.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(g1,o);let d=1/(m+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Ai,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function qr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=_c(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qr(a,r,e+1/3),this.g=qr(a,r,e),this.b=qr(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=pl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return je.fromWorkingColorSpace(Pt.copy(this),e),Math.round(It(Pt.r*255,0,255))*65536+Math.round(It(Pt.g*255,0,255))*256+Math.round(It(Pt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=zt){je.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Is);let n=Rr(qn.h,Is.h,t),s=Rr(qn.s,Is.s,t),r=Rr(qn.l,Is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new et;et.NAMES=pl;var Lc=0,pi=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=vs(),this.name="",this.blending=Ui,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=la,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mn=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=j1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new I,Ls=new Fe,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=e1,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==e1&&(e.usage=this.usage),e}};var sr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dc=0,Kt=new dt,Yr=new kt,Ri=new I,Xt=new di,is=new di,At=new I,nn=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dl(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Yr.lookAt(e),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];is.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Xt.min,is.min),Xt.expandByPoint(At),At.addVectors(Xt.max,is.max),Xt.expandByPoint(At)):(Xt.expandByPoint(is.min),Xt.expandByPoint(is.max))}Xt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(e,c),At.add(Ri)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;let c=new I,h=new I,u=new I,f=new Fe,p=new Fe,g=new Fe,_=new I,m=new I;function d(D,b,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[D].add(_),o[b].add(_),o[y].add(_),l[D].add(m),l[b].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,b=E.length;D<b;++D){let y=E[D],T=y.start,O=y.count;for(let z=T,W=T+O;z<W;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new I,M=new I,F=new I,C=new I;function A(D){F.fromBufferAttribute(s,D),C.copy(F);let b=o[D];S.copy(b),S.sub(F.multiplyScalar(F.dot(b))).normalize(),M.crossVectors(C,b);let T=M.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,T)}for(let D=0,b=E.length;D<b;++D){let y=E[D],T=y.start,O=y.count;for(let z=T,W=T+O;z<W;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Ct(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},v1=new dt,ni=new ir,Ds=new us,_1=new I,Us=new I,Ns=new I,Fs=new I,Zr=new I,Os=new I,x1=new I,Bs=new I,Qe=class extends kt{constructor(e=new nn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Os.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Zr.fromBufferAttribute(u,e),a?Os.addScaledVector(Zr,h):Os.addScaledVector(Zr.sub(t),h))}t.add(Os)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(r),ni.copy(e.ray).recast(e.near),!(Ds.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Ds,_1)===null||ni.origin.distanceToSquared(_1)>(e.far-e.near)**2))&&(v1.copy(r).invert(),ni.copy(e.ray).applyMatrix4(v1),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,F=S;M<F;M+=3){let C=o.getX(M),A=o.getX(M+1),D=o.getX(M+2);s=zs(this,d,e,n,c,h,u,C,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let E=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=zs(this,a,e,n,c,h,u,E,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,F=S;M<F;M+=3){let C=M,A=M+1,D=M+2;s=zs(this,d,e,n,c,h,u,C,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let E=m,S=m+1,M=m+2;s=zs(this,a,e,n,c,h,u,E,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Uc(i,e,t,n,s,r,a,o){let l;if(e.side===Dt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Kn,o),l===null)return null;Bs.copy(o),Bs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bs);return c<t.near||c>t.far?null:{distance:c,point:Bs.clone(),object:i}}function zs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Us),i.getVertexPosition(l,Ns),i.getVertexPosition(c,Fs);let h=Uc(i,e,t,n,Us,Ns,Fs,x1);if(h){let u=new I;li.getBarycoord(x1,Us,Ns,Fs,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,l,c,u,new Fe)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,l,c,u,new Fe)),a&&(h.normal=li.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};li.getNormal(Us,Ns,Fs,f.normal),h.face=f,h.barycoord=u}return h}var On=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(_,m,d,E,S,M,F,C,A,D,b){let y=M/A,T=F/D,O=M/2,z=F/2,W=C/2,Z=A+1,G=D+1,Q=0,H=0,te=new I;for(let re=0;re<G;re++){let me=re*T-z;for(let Te=0;Te<Z;Te++){let Xe=Te*y-O;te[_]=Xe*E,te[m]=me*S,te[d]=W,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[d]=C>0?1:-1,h.push(te.x,te.y,te.z),u.push(Te/A),u.push(1-re/D),Q+=1}}for(let re=0;re<D;re++)for(let me=0;me<A;me++){let Te=f+me+Z*re,Xe=f+me+Z*(re+1),q=f+(me+1)+Z*(re+1),ee=f+(me+1)+Z*re;l.push(Te,Xe,ee),l.push(Xe,q,ee),H+=6}o.addGroup(p,H,b),p+=H,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function Nc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Fc={clone:Gi,merge:Nt},Oc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends pi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oc,this.fragmentShader=Bc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Nc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new I,y1=new Fe,M1=new Fe,Lt=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,y1,M1),t.subVectors(M1,y1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pi=-90,Ii=1,Ka=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Pi,Ii,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Pi,Ii,e,t);r.layers=this.layers,this.add(r);let a=new Lt(Pi,Ii,e,t);a.layers=this.layers,this.add(a);let o=new Lt(Pi,Ii,e,t);o.layers=this.layers,this.add(o);let l=new Lt(Pi,Ii,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Pi,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},or=class extends qt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:zi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Jn});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=en),new Ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jr=new I,zc=new I,kc=new Ze,Qt=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jr.subVectors(n,t).cross(zc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kc.getNormalMatrix(e),s=this.coplanarPoint(Jr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new us,ks=new I,ds=class{constructor(e=new Qt,t=new Qt,n=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],E=s[13],S=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,m-p,M-d).normalize(),n[1].setComponents(l+r,f+c,m+p,M+d).normalize(),n[2].setComponents(l+a,f+h,m+g,M+E).normalize(),n[3].setComponents(l-a,f-h,m-g,M-E).normalize(),n[4].setComponents(l-o,f-u,m-_,M-S).normalize(),t===Dn)n[5].setComponents(l+o,f+u,m+_,M+S).normalize();else if(t===js)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ks.x=s.normal.x>0?e.max.x:e.min.x,ks.y=s.normal.y>0?e.max.y:e.min.y,ks.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gl(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vc(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mi=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let E=d*f-a;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-E,0),_.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let S=E+c*d,M=E+c*(d+1),F=E+1+c*(d+1),C=E+1+c*d;p.push(S,M,C),p.push(M,F,C)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Hc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gc=`#ifdef USE_ALPHAHASH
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
#endif`,Wc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zc=`#ifdef USE_AOMAP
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
#endif`,Jc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$c=`#ifdef USE_BATCHING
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
#endif`,Kc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,th=`#ifdef USE_IRIDESCENCE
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
#endif`,nh=`#ifdef USE_BUMPMAP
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uh=`#define PI 3.141592653589793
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
} // validated`,fh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dh=`vec3 transformedNormal = objectNormal;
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
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_h="gl_FragColor = linearToOutputTexel( gl_FragColor );",xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yh=`#ifdef USE_ENVMAP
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
#endif`,Mh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wh=`#ifdef USE_ENVMAP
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
#endif`,Th=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ah=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rh=`#ifdef USE_GRADIENTMAP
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
}`,Ph=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dh=`uniform bool receiveShadow;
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
#endif`,Uh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zh=`PhysicalMaterial material;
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
#endif`,kh=`struct PhysicalMaterial {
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
}`,Vh=`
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$h=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kh=`#if defined( USE_POINTS_UV )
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
#endif`,Qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iu=`#ifdef USE_MORPHTARGETS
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
#endif`,su=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,au=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hu=`#ifdef USE_NORMALMAP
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
#endif`,uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,du=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eu=`float getShadowMask() {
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
}`,Au=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cu=`#ifdef USE_SKINNING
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
#endif`,Ru=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pu=`#ifdef USE_SKINNING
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
#endif`,Iu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Du=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nu=`#ifdef USE_TRANSMISSION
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
#endif`,Fu=`#ifdef USE_TRANSMISSION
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
#endif`,Ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hu=`uniform sampler2D t2D;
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
}`,Gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`#include <common>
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
}`,Zu=`#if DEPTH_PACKING == 3200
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
}`,Ju=`#define DISTANCE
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
}`,$u=`#define DISTANCE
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
}`,Ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ju=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Hc,alphahash_pars_fragment:Gc,alphamap_fragment:Wc,alphamap_pars_fragment:Xc,alphatest_fragment:qc,alphatest_pars_fragment:Yc,aomap_fragment:Zc,aomap_pars_fragment:Jc,batching_pars_vertex:$c,batching_vertex:Kc,begin_vertex:Qc,beginnormal_vertex:jc,bsdfs:eh,iridescence_fragment:th,bumpmap_pars_fragment:nh,clipping_planes_fragment:ih,clipping_planes_pars_fragment:sh,clipping_planes_pars_vertex:rh,clipping_planes_vertex:ah,color_fragment:oh,color_pars_fragment:lh,color_pars_vertex:ch,color_vertex:hh,common:uh,cube_uv_reflection_fragment:fh,defaultnormal_vertex:dh,displacementmap_pars_vertex:ph,displacementmap_vertex:mh,emissivemap_fragment:gh,emissivemap_pars_fragment:vh,colorspace_fragment:_h,colorspace_pars_fragment:xh,envmap_fragment:yh,envmap_common_pars_fragment:Mh,envmap_pars_fragment:bh,envmap_pars_vertex:Sh,envmap_physical_pars_fragment:Uh,envmap_vertex:wh,fog_vertex:Th,fog_pars_vertex:Eh,fog_fragment:Ah,fog_pars_fragment:Ch,gradientmap_pars_fragment:Rh,lightmap_pars_fragment:Ph,lights_lambert_fragment:Ih,lights_lambert_pars_fragment:Lh,lights_pars_begin:Dh,lights_toon_fragment:Nh,lights_toon_pars_fragment:Fh,lights_phong_fragment:Oh,lights_phong_pars_fragment:Bh,lights_physical_fragment:zh,lights_physical_pars_fragment:kh,lights_fragment_begin:Vh,lights_fragment_maps:Hh,lights_fragment_end:Gh,logdepthbuf_fragment:Wh,logdepthbuf_pars_fragment:Xh,logdepthbuf_pars_vertex:qh,logdepthbuf_vertex:Yh,map_fragment:Zh,map_pars_fragment:Jh,map_particle_fragment:$h,map_particle_pars_fragment:Kh,metalnessmap_fragment:Qh,metalnessmap_pars_fragment:jh,morphinstance_vertex:eu,morphcolor_vertex:tu,morphnormal_vertex:nu,morphtarget_pars_vertex:iu,morphtarget_vertex:su,normal_fragment_begin:ru,normal_fragment_maps:au,normal_pars_fragment:ou,normal_pars_vertex:lu,normal_vertex:cu,normalmap_pars_fragment:hu,clearcoat_normal_fragment_begin:uu,clearcoat_normal_fragment_maps:fu,clearcoat_pars_fragment:du,iridescence_pars_fragment:pu,opaque_fragment:mu,packing:gu,premultiplied_alpha_fragment:vu,project_vertex:_u,dithering_fragment:xu,dithering_pars_fragment:yu,roughnessmap_fragment:Mu,roughnessmap_pars_fragment:bu,shadowmap_pars_fragment:Su,shadowmap_pars_vertex:wu,shadowmap_vertex:Tu,shadowmask_pars_fragment:Eu,skinbase_vertex:Au,skinning_pars_vertex:Cu,skinning_vertex:Ru,skinnormal_vertex:Pu,specularmap_fragment:Iu,specularmap_pars_fragment:Lu,tonemapping_fragment:Du,tonemapping_pars_fragment:Uu,transmission_fragment:Nu,transmission_pars_fragment:Fu,uv_pars_fragment:Ou,uv_pars_vertex:Bu,uv_vertex:zu,worldpos_vertex:ku,background_vert:Vu,background_frag:Hu,backgroundCube_vert:Gu,backgroundCube_frag:Wu,cube_vert:Xu,cube_frag:qu,depth_vert:Yu,depth_frag:Zu,distanceRGBA_vert:Ju,distanceRGBA_frag:$u,equirect_vert:Ku,equirect_frag:Qu,linedashed_vert:ju,linedashed_frag:e0,meshbasic_vert:t0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:o0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:f0,meshtoon_vert:d0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:v0,shadow_frag:_0,sprite_vert:x0,sprite_frag:y0},fe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Mn={basic:{uniforms:Nt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Nt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Nt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Nt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Nt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Nt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Nt([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Nt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Nt([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Nt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Nt([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Nt([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Nt([fe.lights,fe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Mn.physical={uniforms:Nt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Vs={r:0,b:0,g:0},si=new bn,M0=new dt;function b0(i,e,t,n,s,r,a){let o=new et(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function _(E){let S=!1,M=g(E);M===null?d(o,l):M&&M.isColor&&(d(M,1),S=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===Mr)?(h===void 0&&(h=new Qe(new On(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Gi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(S.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(si)),h.material.toneMapped=je.getTransfer(M.colorSpace)!==ut,(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qe(new mi(2,2),new Sn({name:"BackgroundMaterial",uniforms:Gi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=je.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,S){E.getRGB(Vs,ml(i)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(o,l)},render:_,addToRenderList:m}}function S0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,T,O,z,W){let Z=!1,G=u(z,O,T);r!==G&&(r=G,c(r.object)),Z=p(y,z,O,W),Z&&g(y,z,O,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(y,T,O,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,T,O){let z=O.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let Z=W[T.id];Z===void 0&&(Z={},W[T.id]=Z);let G=Z[z];return G===void 0&&(G=f(l()),Z[z]=G),G}function f(y){let T=[],O=[],z=[];for(let W=0;W<t;W++)T[W]=0,O[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:O,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,T,O,z){let W=r.attributes,Z=T.attributes,G=0,Q=O.getAttributes();for(let H in Q)if(Q[H].location>=0){let re=W[H],me=Z[H];if(me===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(me=y.instanceColor)),re===void 0||re.attribute!==me||me&&re.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(y,T,O,z){let W={},Z=T.attributes,G=0,Q=O.getAttributes();for(let H in Q)if(Q[H].location>=0){let re=Z[H];re===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let me={};me.attribute=re,re&&re.data&&(me.data=re.data),W[H]=me,G++}r.attributes=W,r.attributesNum=G,r.index=z}function _(){let y=r.newAttributes;for(let T=0,O=y.length;T<O;T++)y[T]=0}function m(y){d(y,0)}function d(y,T){let O=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;O[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),W[y]!==T&&(i.vertexAttribDivisor(y,T),W[y]=T)}function E(){let y=r.newAttributes,T=r.enabledAttributes;for(let O=0,z=T.length;O<z;O++)T[O]!==y[O]&&(i.disableVertexAttribArray(O),T[O]=0)}function S(y,T,O,z,W,Z,G){G===!0?i.vertexAttribIPointer(y,T,O,W,Z):i.vertexAttribPointer(y,T,O,z,W,Z)}function M(y,T,O,z){_();let W=z.attributes,Z=O.getAttributes(),G=T.defaultAttributeValues;for(let Q in Z){let H=Z[Q];if(H.location>=0){let te=W[Q];if(te===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let re=te.normalized,me=te.itemSize,Te=e.get(te);if(Te===void 0)continue;let Xe=Te.buffer,q=Te.type,ee=Te.bytesPerElement,ve=q===i.INT||q===i.UNSIGNED_INT||te.gpuType===Lo;if(te.isInterleavedBufferAttribute){let ie=te.data,Ee=ie.stride,Ue=te.offset;if(ie.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)d(H.location+ye,ie.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ye=0;ye<H.locationSize;ye++)S(H.location+ye,me/H.locationSize,q,re,Ee*ee,(Ue+me/H.locationSize*ye)*ee,ve)}else{if(te.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)d(H.location+ie,te.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ie=0;ie<H.locationSize;ie++)S(H.location+ie,me/H.locationSize,q,re,me*ee,me/H.locationSize*ie*ee,ve)}}else if(G!==void 0){let re=G[Q];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(H.location,re);break;case 3:i.vertexAttrib3fv(H.location,re);break;case 4:i.vertexAttrib4fv(H.location,re);break;default:i.vertexAttrib1fv(H.location,re)}}}}E()}function F(){D();for(let y in n){let T=n[y];for(let O in T){let z=T[O];for(let W in z)h(z[W].object),delete z[W];delete T[O]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let O in T){let z=T[O];for(let W in z)h(z[W].object),delete z[W];delete T[O]}delete n[y.id]}function A(y){for(let T in n){let O=n[T];if(O[y.id]===void 0)continue;let z=O[y.id];for(let W in z)h(z[W].object),delete z[W];delete O[y.id]}}function D(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function w0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function T0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let D=A===gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ln&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:F,maxSamples:C}}function E0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qt,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,S=E*4,M=d.clippingState||null;l.value=M,M=h(g,f,S,p);for(let F=0;F!==S;++F)M[F]=t[F];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,M=p;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function A0(i){let e=new WeakMap;function t(a,o){return o===ga?a.mapping=zi:o===va&&(a.mapping=ki),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ga||o===va)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Di=4,b1=[.125,.215,.35,.446,.526,.582],ci=20,$r=new lr,S1=new et,Kr=null,Qr=0,jr=0,ea=!1,ai=(1+Math.sqrt(5))/2,Li=1/ai,w1=[new I(-ai,Li,0),new I(ai,Li,0),new I(-Li,0,ai),new I(Li,0,ai),new I(0,ai,-Li),new I(0,ai,Li),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Wi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kr,Qr,jr),this._renderer.xr.enabled=ea,e.scissorTest=!1,Hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:gs,format:dn,colorSpace:Yi,depthBuffer:!1},s=T1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T1(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C0(r)),this._blurMaterial=R0(r,e,t)}return s}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,$r)}_sceneToCubeUV(e,t,n,s){let o=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(S1),h.toneMapping=$n,h.autoClear=!1;let p=new mn({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new Qe(new On,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(S1),_=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):E===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;Hs(s,E*S,d>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zi||e.mapping===ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=A1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E1());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Hs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,$r)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=w1[(s-r-1)%w1.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ci-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);let d=[],E=0;for(let A=0;A<ci;++A){let D=A/_,b=Math.exp(-D*D/2);d.push(b),A===0?E+=b:A<m&&(E+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let M=this._sizeLods[s],F=3*M*(s>S-Di?s-S+Di:0),C=4*(this._cubeSize-M);Hs(t,F,C,3*M,2*M),l.setRenderTarget(t),l.render(u,$r)}};function C0(i){let e=[],t=[],n=[],s=i,r=i-Di+1+b1.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Di?l=b1[a-i+Di-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,E=new Float32Array(_*g*p),S=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let C=0;C<p;C++){let A=C%3*2/3-1,D=C>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];E.set(b,_*g*C),S.set(f,m*g*C);let y=[C,C,C,C,C,C];M.set(y,d*g*C)}let F=new nn;F.setAttribute("position",new Ct(E,_)),F.setAttribute("uv",new Ct(S,m)),F.setAttribute("faceIndex",new Ct(M,d)),e.push(F),s>Di&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function T1(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function R0(i,e,t){let n=new Float32Array(ci),s=new I(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function E1(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function A1(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function P0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ga||l===va,h=l===zi||l===ki;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Wi(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Wi(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function I0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L0(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,d=_.length;m<d;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let E=p.array;_=p.version;for(let S=0,M=E.length;S<M;S+=3){let F=E[S+0],C=E[S+1],A=E[S+2];f.push(F,C,C,A,A,F)}}else if(g!==void 0){let E=g.array;_=g.version;for(let S=0,M=E.length/3-1;S<M;S+=3){let F=S+0,C=S+1,A=S+2;f.push(F,C,C,A,A,F)}}else return;let m=new(dl(f)?rr:sr)(f,1);m.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function D0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let E=0;E<g;E++)d+=p[E]*_[E];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N0(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*F*4*u),A=new nr(C,M,F,u);A.type=Ln,A.needsUpdate=!0;let D=S*4;for(let y=0;y<u;y++){let T=m[y],O=d[y],z=E[y],W=M*F*4*y;for(let Z=0;Z<T.count;Z++){let G=Z*D;p===!0&&(s.fromBufferAttribute(T,Z),C[W+G+0]=s.x,C[W+G+1]=s.y,C[W+G+2]=s.z,C[W+G+3]=0),g===!0&&(s.fromBufferAttribute(O,Z),C[W+G+4]=s.x,C[W+G+5]=s.y,C[W+G+6]=s.z,C[W+G+7]=0),_===!0&&(s.fromBufferAttribute(z,Z),C[W+G+8]=s.x,C[W+G+9]=s.y,C[W+G+10]=s.z,C[W+G+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Fe(M,F)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function F0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var cr=class extends qt{constructor(e,t,n,s,r,a,o,l,c,h=Ni){if(h!==Ni&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=fi),n===void 0&&h===Hi&&(n=Vi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vl=new qt,C1=new cr(1,1),_l=new nr,xl=new $a,yl=new or,R1=[],P1=[],I1=new Float32Array(16),L1=new Float32Array(9),D1=new Float32Array(4);function Zi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=R1[s];if(r===void 0&&(r=new Float32Array(s),R1[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sr(i,e){let t=P1[e];t===void 0&&(t=new Int32Array(e),P1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function V0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;D1.set(n),i.uniformMatrix2fv(this.addr,!1,D1),Tt(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;L1.set(n),i.uniformMatrix3fv(this.addr,!1,L1),Tt(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;I1.set(n),i.uniformMatrix4fv(this.addr,!1,I1),Tt(t,n)}}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(C1.compareFunction=fl,r=C1):r=vl,t.setTexture2D(e||r,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xl,s)}function ef(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yl,s)}function tf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_l,s)}function nf(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return V0;case 35675:return H0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return $0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return ef;case 36289:case 36303:case 36311:case 36292:return tf}}function sf(i,e){i.uniform1fv(this.addr,e)}function rf(i,e){let t=Zi(e,this.size,2);i.uniform2fv(this.addr,t)}function af(i,e){let t=Zi(e,this.size,3);i.uniform3fv(this.addr,t)}function of(i,e){let t=Zi(e,this.size,4);i.uniform4fv(this.addr,t)}function lf(i,e){let t=Zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cf(i,e){let t=Zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hf(i,e){let t=Zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uf(i,e){i.uniform1iv(this.addr,e)}function ff(i,e){i.uniform2iv(this.addr,e)}function df(i,e){i.uniform3iv(this.addr,e)}function pf(i,e){i.uniform4iv(this.addr,e)}function mf(i,e){i.uniform1uiv(this.addr,e)}function gf(i,e){i.uniform2uiv(this.addr,e)}function vf(i,e){i.uniform3uiv(this.addr,e)}function _f(i,e){i.uniform4uiv(this.addr,e)}function xf(i,e,t){let n=this.cache,s=e.length,r=Sr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||vl,r[a])}function yf(i,e,t){let n=this.cache,s=e.length,r=Sr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xl,r[a])}function Mf(i,e,t){let n=this.cache,s=e.length,r=Sr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yl,r[a])}function bf(i,e,t){let n=this.cache,s=e.length,r=Sr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_l,r[a])}function Sf(i){switch(i){case 5126:return sf;case 35664:return rf;case 35665:return af;case 35666:return of;case 35674:return lf;case 35675:return cf;case 35676:return hf;case 5124:case 35670:return uf;case 35667:case 35671:return ff;case 35668:case 35672:return df;case 35669:case 35673:return pf;case 5125:return mf;case 36294:return gf;case 36295:return vf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return xf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return bf}}var ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nf(t.type)}},eo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sf(t.type)}},to=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ta=/(\w+)(\])?(\[|\.)?/g;function U1(i,e){i.seq.push(e),i.map[e.id]=e}function wf(i,e,t){let n=i.name,s=n.length;for(ta.lastIndex=0;;){let r=ta.exec(n),a=ta.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){U1(t,c===void 0?new ja(o,i,e):new eo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new to(o),U1(t,u)),t=u}}}var Oi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);wf(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function N1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tf=37297,Ef=0;function Af(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var F1=new Ze;function Cf(i){je._getMatrix(F1,je.workingColorSpace,i);let e=`mat3( ${F1.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function O1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Af(i.getShaderSource(e),a)}else return s}function Rf(i,e){let t=Cf(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pf(i,e){let t;switch(e){case tc:t="Linear";break;case nc:t="Reinhard";break;case ic:t="Cineon";break;case Io:t="ACESFilmic";break;case rc:t="AgX";break;case ac:t="Neutral";break;case sc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gs=new I;function If(){je.getLuminanceCoefficients(Gs);let i=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function Df(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uf(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function as(i){return i!==""}function B1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nf=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(i){return i.replace(Nf,Of)}var Ff=new Map;function Of(i,e){let t=Je[e];if(t===void 0){let n=Ff.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return no(t)}var Bf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k1(i){return i.replace(Bf,zf)}function zf(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function V1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function kf(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Q1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function Vf(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case ki:e="ENVMAP_TYPE_CUBE";break;case Mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hf(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ki&&(e="ENVMAP_MODE_REFRACTION"),e}function Gf(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case j1:e="ENVMAP_BLENDING_MULTIPLY";break;case jl:e="ENVMAP_BLENDING_MIX";break;case ec:e="ENVMAP_BLENDING_ADD";break}return e}function Wf(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xf(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=kf(t),c=Vf(t),h=Hf(t),u=Gf(t),f=Wf(t),p=Lf(t),g=Df(r),_=s.createProgram(),m,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),d.length>0&&(d+=`
`)):(m=[V1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),d=[V1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Je.tonemapping_pars_fragment:"",t.toneMapping!==$n?Pf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Rf("linearToOutputTexel",t.outputColorSpace),If(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=no(a),a=B1(a,t),a=z1(a,t),o=no(o),o=B1(o,t),o=z1(o,t),a=k1(a),o=k1(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===t1?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===t1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=E+m+a,M=E+d+o,F=N1(s,s.VERTEX_SHADER,S),C=N1(s,s.FRAGMENT_SHADER,M);s.attachShader(_,F),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(T){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(F).trim(),W=s.getShaderInfoLog(C).trim(),Z=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,C);else{let Q=O1(s,F,"vertex"),H=O1(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+Q+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||W==="")&&(G=!1);G&&(T.diagnostics={runnable:Z,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(F),s.deleteShader(C),D=new Oi(s,_),b=Uf(s,_)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Tf)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ef++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=C,this}var qf=0,io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new so(e),t.set(e,n)),n}},so=class{constructor(e){this.id=qf++,this.code=e,this.usedTimes=0}};function Yf(i,e,t,n,s,r,a){let o=new fs,l=new io,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,T,O,z){let W=O.fog,Z=z.geometry,G=b.isMeshStandardMaterial?O.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),H=Q&&Q.mapping===Mr?Q.image.height:null,te=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,me=re!==void 0?re.length:0,Te=0;Z.morphAttributes.position!==void 0&&(Te=1),Z.morphAttributes.normal!==void 0&&(Te=2),Z.morphAttributes.color!==void 0&&(Te=3);let Xe,q,ee,ve;if(te){let it=Mn[te];Xe=it.vertexShader,q=it.fragmentShader}else Xe=b.vertexShader,q=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);let ie=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ue=z.isInstancedMesh===!0,ye=z.isBatchedMesh===!0,ke=!!b.map,Ne=!!b.matcap,Ve=!!Q,P=!!b.aoMap,yt=!!b.lightMap,Ge=!!b.bumpMap,qe=!!b.normalMap,Ce=!!b.displacementMap,nt=!!b.emissiveMap,Le=!!b.metalnessMap,w=!!b.roughnessMap,v=b.anisotropy>0,k=b.clearcoat>0,K=b.dispersion>0,j=b.iridescence>0,J=b.sheen>0,Se=b.transmission>0,ae=v&&!!b.anisotropyMap,he=k&&!!b.clearcoatMap,$e=k&&!!b.clearcoatNormalMap,se=k&&!!b.clearcoatRoughnessMap,de=j&&!!b.iridescenceMap,Pe=j&&!!b.iridescenceThicknessMap,De=J&&!!b.sheenColorMap,Me=J&&!!b.sheenRoughnessMap,He=!!b.specularMap,Re=!!b.specularColorMap,ot=!!b.specularIntensityMap,L=Se&&!!b.transmissionMap,ue=Se&&!!b.thicknessMap,X=!!b.gradientMap,$=!!b.alphaMap,pe=b.alphaTest>0,ce=!!b.alphaHash,We=!!b.extensions,lt=$n;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Mt={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:q,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ye,batchingColor:ye&&z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&z.instanceColor!==null,instancingMorph:Ue&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Yi,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:Ne,envMap:Ve,envMapMode:Ve&&Q.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:yt,bumpMap:Ge,normalMap:qe,displacementMap:f&&Ce,emissiveMap:nt,normalMapObjectSpace:qe&&b.normalMapType===hc,normalMapTangentSpace:qe&&b.normalMapType===ul,metalnessMap:Le,roughnessMap:w,anisotropy:v,anisotropyMap:ae,clearcoat:k,clearcoatMap:he,clearcoatNormalMap:$e,clearcoatRoughnessMap:se,dispersion:K,iridescence:j,iridescenceMap:de,iridescenceThicknessMap:Pe,sheen:J,sheenColorMap:De,sheenRoughnessMap:Me,specularMap:He,specularColorMap:Re,specularIntensityMap:ot,transmission:Se,transmissionMap:L,thicknessMap:ue,gradientMap:X,opaque:b.transparent===!1&&b.blending===Ui&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:pe,alphaHash:ce,combine:b.combine,mapUv:ke&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:yt&&_(b.lightMap.channel),bumpMapUv:Ge&&_(b.bumpMap.channel),normalMapUv:qe&&_(b.normalMap.channel),displacementMapUv:Ce&&_(b.displacementMap.channel),emissiveMapUv:nt&&_(b.emissiveMap.channel),metalnessMapUv:Le&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:ae&&_(b.anisotropyMap.channel),clearcoatMapUv:he&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(b.sheenRoughnessMap.channel),specularMapUv:He&&_(b.specularMap.channel),specularColorMapUv:Re&&_(b.specularColorMap.channel),specularIntensityMapUv:ot&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:ue&&_(b.thicknessMap.channel),alphaMapUv:$&&_(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(qe||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(ke||$),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&je.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:nt&&b.emissiveMap.isVideoTexture===!0&&je.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jt,flipSided:b.side===Dt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)y.push(T),y.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(E(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function E(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){let y=g[b.type],T;if(y){let O=Mn[y];T=Fc.clone(O.uniforms)}else T=b.uniforms;return T}function F(b,y){let T;for(let O=0,z=h.length;O<z;O++){let W=h[O];if(W.cacheKey===y){T=W,++T.usedTimes;break}}return T===void 0&&(T=new Xf(i,y,b,r),h.push(T)),T}function C(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:F,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:D}}function Zf(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function H1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function G1(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function o(u,f,p,g,_,m){let d=a(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,_,m){let d=a(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Jf),n.length>1&&n.sort(f||H1),s.length>1&&s.sort(f||H1)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $f(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new G1,i.set(n,[a])):s>=r.length?(a=new G1,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new et};break;case"SpotLight":t={position:new I,direction:new I,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Qf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jf=0;function ed(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function td(i){let e=new Kf,t=Qf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new dt,a=new dt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,E=0,S=0,M=0,F=0,C=0,A=0;c.sort(ed);for(let b=0,y=c.length;b<y;b++){let T=c[b],O=T.color,z=T.intensity,W=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],z);A++}else if(T.isDirectionalLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,H=t.get(T);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=T.shadow.matrix,E++}n.directional[p]=G,p++}else if(T.isSpotLight){let G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(O).multiplyScalar(z),G.distance=W,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[_]=G;let Q=T.shadow;if(T.map&&(n.spotLightMap[F]=T.map,F++,Q.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[_]=Q.matrix,T.castShadow){let H=t.get(T);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=Z,M++}_++}else if(T.isRectAreaLight){let G=e.get(T);G.color.copy(O).multiplyScalar(z),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=G,m++}else if(T.isPointLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let Q=T.shadow,H=t.get(T);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=G,g++}else if(T.isHemisphereLight){let G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(z),G.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==M||D.numSpotMaps!==F||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+F-C,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=M,D.numSpotMaps=F,D.numLightProbes=A,n.version=jf++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let S=c[d];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function W1(i){let e=new td(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function nd(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new W1(i),e.set(s,[o])):r>=a.length?(o=new W1(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ro=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},id=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sd=`uniform sampler2D shadow_pass;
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
}`;function rd(i,e,t){let n=new ds,s=new Fe,r=new Fe,a=new ft,o=new ro({depthPacking:cc}),l=new ao,c={},h=t.maxTextureSize,u={[Kn]:Dt,[Dt]:Kn,[jt]:jt},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:id,fragmentShader:sd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Q1;let d=this.type;this.render=function(C,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Jn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=d!==In&&this.type===In,W=d===In&&this.type!==In;for(let Z=0,G=C.length;Z<G;Z++){let Q=C[Z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();if(s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y)),H.map===null||z===!0||W===!0){let me=this.type!==In?{minFilter:pn,magFilter:pn}:{};H.map!==null&&H.map.dispose(),H.map=new Fn(s.x,s.y,me),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let re=H.getViewportCount();for(let me=0;me<re;me++){let Te=H.getViewport(me);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),O.viewport(a),H.updateMatrices(Q,me),n=H.getFrustum(),M(A,D,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===In&&E(H,D),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,T)};function E(C,A){let D=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,D,f,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,D,p,_,null)}function S(C,A,D,b){let y=null,T=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)y=T;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=y.uuid,z=A.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let Z=W[z];Z===void 0&&(Z=y.clone(),W[z]=Z,A.addEventListener("dispose",F)),y=Z}if(y.visible=A.visible,y.wireframe=A.wireframe,b===In?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=i.properties.get(y);O.light=D}return y}function M(C,A,D,b,y){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===In)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let z=e.update(C),W=C.material;if(Array.isArray(W)){let Z=z.groups;for(let G=0,Q=Z.length;G<Q;G++){let H=Z[G],te=W[H.materialIndex];if(te&&te.visible){let re=S(C,te,b,y);C.onBeforeShadow(i,C,A,D,z,re,H),i.renderBufferDirect(D,null,z,re,C,H),C.onAfterShadow(i,C,A,D,z,re,H)}}}else if(W.visible){let Z=S(C,W,b,y);C.onBeforeShadow(i,C,A,D,z,Z,null),i.renderBufferDirect(D,null,z,Z,C,null),C.onAfterShadow(i,C,A,D,z,Z,null)}}let O=C.children;for(let z=0,W=O.length;z<W;z++)M(O[z],A,D,b,y)}function F(C){C.target.removeEventListener("dispose",F);for(let D in c){let b=c[D],y=C.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var ad={[ca]:ha,[ua]:pa,[fa]:ma,[Bi]:da,[ha]:ca,[pa]:ua,[ma]:fa,[da]:Bi};function od(i,e){function t(){let L=!1,ue=new ft,X=null,$=new ft(0,0,0,0);return{setMask:function(pe){X!==pe&&!L&&(i.colorMask(pe,pe,pe,pe),X=pe)},setLocked:function(pe){L=pe},setClear:function(pe,ce,We,lt,Mt){Mt===!0&&(pe*=lt,ce*=lt,We*=lt),ue.set(pe,ce,We,lt),$.equals(ue)===!1&&(i.clearColor(pe,ce,We,lt),$.copy(ue))},reset:function(){L=!1,X=null,$.set(-1,0,0,0)}}}function n(){let L=!1,ue=!1,X=null,$=null,pe=null;return{setReversed:function(ce){if(ue!==ce){let We=e.get("EXT_clip_control");ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let lt=pe;pe=null,this.setClear(lt)}ue=ce},getReversed:function(){return ue},setTest:function(ce){ce?ie(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ce){X!==ce&&!L&&(i.depthMask(ce),X=ce)},setFunc:function(ce){if(ue&&(ce=ad[ce]),$!==ce){switch(ce){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ce}},setLocked:function(ce){L=ce},setClear:function(ce){pe!==ce&&(ue&&(ce=1-ce),i.clearDepth(ce),pe=ce)},reset:function(){L=!1,X=null,$=null,pe=null,ue=!1}}}function s(){let L=!1,ue=null,X=null,$=null,pe=null,ce=null,We=null,lt=null,Mt=null;return{setTest:function(it){L||(it?ie(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(it){ue!==it&&!L&&(i.stencilMask(it),ue=it)},setFunc:function(it,Ut,B){(X!==it||$!==Ut||pe!==B)&&(i.stencilFunc(it,Ut,B),X=it,$=Ut,pe=B)},setOp:function(it,Ut,B){(ce!==it||We!==Ut||lt!==B)&&(i.stencilOp(it,Ut,B),ce=it,We=Ut,lt=B)},setLocked:function(it){L=it},setClear:function(it){Mt!==it&&(i.clearStencil(it),Mt=it)},reset:function(){L=!1,ue=null,X=null,$=null,pe=null,ce=null,We=null,lt=null,Mt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,E=null,S=null,M=null,F=null,C=null,A=new et(0,0,0),D=0,b=!1,y=null,T=null,O=null,z=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Q>=2);let te=null,re={},me=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),Xe=new ft().fromArray(me),q=new ft().fromArray(Te);function ee(L,ue,X,$){let pe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(L,ce),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<X;We++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ue+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ce}let ve={};ve[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Bi),Ge(!1),qe(Yo),ie(i.CULL_FACE),P(Jn);function ie(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ee(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ue(L,ue){return u[L]!==ue?(i.bindFramebuffer(L,ue),u[L]=ue,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ye(L,ue){let X=p,$=!1;if(L){X=f.get(ue),X===void 0&&(X=[],f.set(ue,X));let pe=L.textures;if(X.length!==pe.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,We=pe.length;ce<We;ce++)X[ce]=i.COLOR_ATTACHMENT0+ce;X.length=pe.length,$=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,$=!0);$&&i.drawBuffers(X)}function ke(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ne={[oi]:i.FUNC_ADD,[Fl]:i.FUNC_SUBTRACT,[Ol]:i.FUNC_REVERSE_SUBTRACT};Ne[Bl]=i.MIN,Ne[zl]=i.MAX;let Ve={[kl]:i.ZERO,[Vl]:i.ONE,[Hl]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[Zl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Wl]:i.DST_ALPHA,[Gl]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[Yl]:i.ONE_MINUS_DST_COLOR,[Xl]:i.ONE_MINUS_DST_ALPHA,[Jl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[Kl]:i.CONSTANT_ALPHA,[Ql]:i.ONE_MINUS_CONSTANT_ALPHA};function P(L,ue,X,$,pe,ce,We,lt,Mt,it){if(L===Jn){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(ie(i.BLEND),_=!0),L!==Nl){if(L!==m||it!==b){if((d!==oi||M!==oi)&&(i.blendEquation(i.FUNC_ADD),d=oi,M=oi),it)switch(L){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFunc(i.ONE,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,S=null,F=null,C=null,A.set(0,0,0),D=0,m=L,b=it}return}pe=pe||ue,ce=ce||X,We=We||$,(ue!==d||pe!==M)&&(i.blendEquationSeparate(Ne[ue],Ne[pe]),d=ue,M=pe),(X!==E||$!==S||ce!==F||We!==C)&&(i.blendFuncSeparate(Ve[X],Ve[$],Ve[ce],Ve[We]),E=X,S=$,F=ce,C=We),(lt.equals(A)===!1||Mt!==D)&&(i.blendColor(lt.r,lt.g,lt.b,Mt),A.copy(lt),D=Mt),m=L,b=!1}function yt(L,ue){L.side===jt?Ee(i.CULL_FACE):ie(i.CULL_FACE);let X=L.side===Dt;ue&&(X=!X),Ge(X),L.blending===Ui&&L.transparent===!1?P(Jn):P(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function qe(L){L!==Ll?(ie(i.CULL_FACE),L!==T&&(L===Yo?i.cullFace(i.BACK):L===Dl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),T=L}function Ce(L){L!==O&&(G&&i.lineWidth(L),O=L)}function nt(L,ue,X){L?(ie(i.POLYGON_OFFSET_FILL),(z!==ue||W!==X)&&(i.polygonOffset(ue,X),z=ue,W=X)):Ee(i.POLYGON_OFFSET_FILL)}function Le(L){L?ie(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+Z-1),te!==L&&(i.activeTexture(L),te=L)}function v(L,ue,X){X===void 0&&(te===null?X=i.TEXTURE0+Z-1:X=te);let $=re[X];$===void 0&&($={type:void 0,texture:void 0},re[X]=$),($.type!==L||$.texture!==ue)&&(te!==X&&(i.activeTexture(X),te=X),i.bindTexture(L,ue||ve[L]),$.type=L,$.texture=ue)}function k(){let L=re[te];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(L){Xe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Xe.copy(L))}function Me(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function He(L,ue){let X=c.get(ue);X===void 0&&(X=new WeakMap,c.set(ue,X));let $=X.get(L);$===void 0&&($=i.getUniformBlockIndex(ue,L.name),X.set(L,$))}function Re(L,ue){let $=c.get(ue).get(L);l.get(ue)!==$&&(i.uniformBlockBinding(ue,$,L.__bindingPointIndex),l.set(ue,$))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,re={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,E=null,S=null,M=null,F=null,C=null,A=new et(0,0,0),D=0,b=!1,y=null,T=null,O=null,z=null,W=null,Xe.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ee,bindFramebuffer:Ue,drawBuffers:ye,useProgram:ke,setBlending:P,setMaterial:yt,setFlipSided:Ge,setCullFace:qe,setLineWidth:Ce,setPolygonOffset:nt,setScissorTest:Le,activeTexture:w,bindTexture:v,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:j,texImage2D:de,texImage3D:Pe,updateUBOMapping:He,uniformBlockBinding:Re,texStorage2D:$e,texStorage3D:se,texSubImage2D:J,texSubImage3D:Se,compressedTexSubImage2D:ae,compressedTexSubImage3D:he,scissor:De,viewport:Me,reset:ot}}function X1(i,e,t,n){let s=ld(n);switch(t){case sl:return i*e;case al:return i*e;case ol:return i*e*2;case ll:return i*e/s.components*s.byteLength;case No:return i*e/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case rl:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case Oo:return i*e*4/s.components*s.byteLength;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case Sa:return Math.max(i,16)*Math.max(e,8)/4;case ya:case ba:return Math.max(i,8)*Math.max(e,8)/2;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $s:case Va:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ld(i){switch(i){case Nn:case tl:return{byteLength:1,components:1};case hs:case nl:case gs:return{byteLength:2,components:1};case Do:case Uo:return{byteLength:2,components:4};case fi:case Lo:case Ln:return{byteLength:4,components:1};case il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function cd(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return p?new OffscreenCanvas(w,v):er("canvas")}function _(w,v,k){let K=1,j=Le(w);if((j.width>k||j.height>k)&&(K=k/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let J=Math.floor(K*j.width),Se=Math.floor(K*j.height);u===void 0&&(u=g(J,Se));let ae=v?g(J,Se):u;return ae.width=J,ae.height=Se,ae.getContext("2d").drawImage(w,0,0,J,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+J+"x"+Se+")."),ae}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,k,K,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=v;if(v===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),v===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),v===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),v===i.RGBA){let Se=j?br:je.getTransfer(K);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Se===ut?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(w,v){let k;return w?v===null||v===fi||v===Vi?k=i.DEPTH24_STENCIL8:v===Ln?k=i.DEPTH32F_STENCIL8:v===hs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fi||v===Vi?k=i.DEPTH_COMPONENT24:v===Ln?k=i.DEPTH_COMPONENT32F:v===hs&&(k=i.DEPTH_COMPONENT16),k}function F(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==pn&&w.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function C(w){let v=w.target;v.removeEventListener("dispose",C),D(v),v.isVideoTexture&&h.delete(v)}function A(w){let v=w.target;v.removeEventListener("dispose",A),y(v)}function D(w){let v=n.get(w);if(v.__webglInit===void 0)return;let k=w.source,K=f.get(k);if(K){let j=K[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(w),Object.keys(K).length===0&&f.delete(k)}n.remove(w)}function b(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let k=w.source,K=f.get(k);delete K[v.__cacheKey],a.memory.textures--}function y(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let j=0;j<v.__webglFramebuffer[K].length;j++)i.deleteFramebuffer(v.__webglFramebuffer[K][j]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=w.textures;for(let K=0,j=k.length;K<j;K++){let J=n.get(k[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[K])}n.remove(w)}let T=0;function O(){T=0}function z(){let w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function W(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Z(w,v){let k=n.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,w,v);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function G(w,v){let k=n.get(w);if(w.version>0&&k.__version!==w.version){q(k,w,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Q(w,v){let k=n.get(w);if(w.version>0&&k.__version!==w.version){q(k,w,v);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function H(w,v){let k=n.get(w);if(w.version>0&&k.__version!==w.version){ee(k,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let te={[_a]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},re={[pn]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Er]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},me={[uc]:i.NEVER,[vc]:i.ALWAYS,[fc]:i.LESS,[fl]:i.LEQUAL,[dc]:i.EQUAL,[gc]:i.GEQUAL,[pc]:i.GREATER,[mc]:i.NOTEQUAL};function Te(w,v){if(v.type===Ln&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===en||v.magFilter===Er||v.magFilter===Ss||v.magFilter===ui||v.minFilter===en||v.minFilter===Er||v.minFilter===Ss||v.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,te[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,te[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,te[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,re[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,re[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==Ss&&v.minFilter!==ui||v.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(w,v){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C));let K=v.source,j=f.get(K);j===void 0&&(j={},f.set(K,j));let J=W(v);if(J!==w.__cacheKey){j[J]===void 0&&(j[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[J].usedTimes++;let Se=j[w.__cacheKey];Se!==void 0&&(j[w.__cacheKey].usedTimes--,Se.usedTimes===0&&b(v)),w.__cacheKey=J,w.__webglTexture=j[J].texture}return k}function q(w,v,k){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);let j=Xe(w,v),J=v.source;t.bindTexture(K,w.__webglTexture,i.TEXTURE0+k);let Se=n.get(J);if(J.version!==Se.__version||j===!0){t.activeTexture(i.TEXTURE0+k);let ae=je.getPrimaries(je.workingColorSpace),he=v.colorSpace===Zn?null:je.getPrimaries(v.colorSpace),$e=v.colorSpace===Zn||ae===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let se=_(v.image,!1,s.maxTextureSize);se=nt(v,se);let de=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),De=S(v.internalFormat,de,Pe,v.colorSpace,v.isVideoTexture);Te(K,v);let Me,He=v.mipmaps,Re=v.isVideoTexture!==!0,ot=Se.__version===void 0||j===!0,L=J.dataReady,ue=F(v,se);if(v.isDepthTexture)De=M(v.format===Hi,v.type),ot&&(Re?t.texStorage2D(i.TEXTURE_2D,1,De,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,de,Pe,null));else if(v.isDataTexture)if(He.length>0){Re&&ot&&t.texStorage2D(i.TEXTURE_2D,ue,De,He[0].width,He[0].height);for(let X=0,$=He.length;X<$;X++)Me=He[X],Re?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Me.width,Me.height,de,Pe,Me.data):t.texImage2D(i.TEXTURE_2D,X,De,Me.width,Me.height,0,de,Pe,Me.data);v.generateMipmaps=!1}else Re?(ot&&t.texStorage2D(i.TEXTURE_2D,ue,De,se.width,se.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,de,Pe,se.data)):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,de,Pe,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Re&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,De,He[0].width,He[0].height,se.depth);for(let X=0,$=He.length;X<$;X++)if(Me=He[X],v.format!==dn)if(de!==null)if(Re){if(L)if(v.layerUpdates.size>0){let pe=X1(Me.width,Me.height,v.format,v.type);for(let ce of v.layerUpdates){let We=Me.data.subarray(ce*pe/Me.data.BYTES_PER_ELEMENT,(ce+1)*pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ce,Me.width,Me.height,1,de,We)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Me.width,Me.height,se.depth,de,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,De,Me.width,Me.height,se.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Me.width,Me.height,se.depth,de,Pe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,De,Me.width,Me.height,se.depth,0,de,Pe,Me.data)}else{Re&&ot&&t.texStorage2D(i.TEXTURE_2D,ue,De,He[0].width,He[0].height);for(let X=0,$=He.length;X<$;X++)Me=He[X],v.format!==dn?de!==null?Re?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Me.width,Me.height,de,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,X,De,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Me.width,Me.height,de,Pe,Me.data):t.texImage2D(i.TEXTURE_2D,X,De,Me.width,Me.height,0,de,Pe,Me.data)}else if(v.isDataArrayTexture)if(Re){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,De,se.width,se.height,se.depth),L)if(v.layerUpdates.size>0){let X=X1(se.width,se.height,v.format,v.type);for(let $ of v.layerUpdates){let pe=se.data.subarray($*X/se.data.BYTES_PER_ELEMENT,($+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,de,Pe,pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,de,Pe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,de,Pe,se.data);else if(v.isData3DTexture)Re?(ot&&t.texStorage3D(i.TEXTURE_3D,ue,De,se.width,se.height,se.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,de,Pe,se.data)):t.texImage3D(i.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,de,Pe,se.data);else if(v.isFramebufferTexture){if(ot)if(Re)t.texStorage2D(i.TEXTURE_2D,ue,De,se.width,se.height);else{let X=se.width,$=se.height;for(let pe=0;pe<ue;pe++)t.texImage2D(i.TEXTURE_2D,pe,De,X,$,0,de,Pe,null),X>>=1,$>>=1}}else if(He.length>0){if(Re&&ot){let X=Le(He[0]);t.texStorage2D(i.TEXTURE_2D,ue,De,X.width,X.height)}for(let X=0,$=He.length;X<$;X++)Me=He[X],Re?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,de,Pe,Me):t.texImage2D(i.TEXTURE_2D,X,De,de,Pe,Me);v.generateMipmaps=!1}else if(Re){if(ot){let X=Le(se);t.texStorage2D(i.TEXTURE_2D,ue,De,X.width,X.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Pe,se)}else t.texImage2D(i.TEXTURE_2D,0,De,de,Pe,se);m(v)&&d(K),Se.__version=J.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ee(w,v,k){if(v.image.length!==6)return;let K=Xe(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let J=n.get(j);if(j.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let Se=je.getPrimaries(je.workingColorSpace),ae=v.colorSpace===Zn?null:je.getPrimaries(v.colorSpace),he=v.colorSpace===Zn||Se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let $e=v.isCompressedTexture||v.image[0].isCompressedTexture,se=v.image[0]&&v.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!$e&&!se?de[$]=_(v.image[$],!0,s.maxCubemapSize):de[$]=se?v.image[$].image:v.image[$],de[$]=nt(v,de[$]);let Pe=de[0],De=r.convert(v.format,v.colorSpace),Me=r.convert(v.type),He=S(v.internalFormat,De,Me,v.colorSpace),Re=v.isVideoTexture!==!0,ot=J.__version===void 0||K===!0,L=j.dataReady,ue=F(v,Pe);Te(i.TEXTURE_CUBE_MAP,v);let X;if($e){Re&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,He,Pe.width,Pe.height);for(let $=0;$<6;$++){X=de[$].mipmaps;for(let pe=0;pe<X.length;pe++){let ce=X[pe];v.format!==dn?De!==null?Re?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,0,0,ce.width,ce.height,De,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,He,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,0,0,ce.width,ce.height,De,Me,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,He,ce.width,ce.height,0,De,Me,ce.data)}}}else{if(X=v.mipmaps,Re&&ot){X.length>0&&ue++;let $=Le(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,He,$.width,$.height)}for(let $=0;$<6;$++)if(se){Re?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,De,Me,de[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,de[$].width,de[$].height,0,De,Me,de[$].data);for(let pe=0;pe<X.length;pe++){let We=X[pe].image[$].image;Re?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,0,0,We.width,We.height,De,Me,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,He,We.width,We.height,0,De,Me,We.data)}}else{Re?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,De,Me,de[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,De,Me,de[$]);for(let pe=0;pe<X.length;pe++){let ce=X[pe];Re?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,0,0,De,Me,ce.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,He,De,Me,ce.image[$])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),J.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ve(w,v,k,K,j,J){let Se=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),he=S(k.internalFormat,Se,ae,k.colorSpace),$e=n.get(v),se=n.get(k);if(se.__renderTarget=v,!$e.__hasExternalTextures){let de=Math.max(1,v.width>>J),Pe=Math.max(1,v.height>>J);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,J,he,de,Pe,v.depth,0,Se,ae,null):t.texImage2D(j,J,he,de,Pe,0,Se,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,j,se.__webglTexture,0,Ge(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,j,se.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(w,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let K=v.depthTexture,j=K&&K.isDepthTexture?K.type:null,J=M(v.stencilBuffer,j),Se=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Ge(v);qe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,J,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,w)}else{let K=v.textures;for(let j=0;j<K.length;j++){let J=K[j],Se=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),he=S(J.internalFormat,Se,ae,J.colorSpace),$e=Ge(v);k&&qe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,he,v.width,v.height):qe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let j=K.__webglTexture,J=Ge(v);if(v.depthTexture.format===Ni)qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(v.depthTexture.format===Hi)qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ue(w){let v=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=K}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ee(v.__webglFramebuffer,w)}else if(k){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),ie(v.__webglDepthbuffer[K],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ie(v.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(w,v,k){let K=n.get(w);v!==void 0&&ve(K.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ue(w)}function ke(w){let v=w.texture,k=n.get(w),K=n.get(v);w.addEventListener("dispose",A);let j=w.textures,J=w.isWebGLCubeRenderTarget===!0,Se=j.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let he=0;he<v.mipmaps.length;he++)k.__webglFramebuffer[ae][he]=i.createFramebuffer()}else k.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<v.mipmaps.length;ae++)k.__webglFramebuffer[ae]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ae=0,he=j.length;ae<he;ae++){let $e=n.get(j[ae]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&qe(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<j.length;ae++){let he=j[ae];k.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let $e=r.convert(he.format,he.colorSpace),se=r.convert(he.type),de=S(he.internalFormat,$e,se,he.colorSpace,w.isXRRenderTarget===!0),Pe=Ge(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Te(i.TEXTURE_CUBE_MAP,v);for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)ve(k.__webglFramebuffer[ae][he],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else ve(k.__webglFramebuffer[ae],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ae=0,he=j.length;ae<he;ae++){let $e=j[ae],se=n.get($e);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Te(i.TEXTURE_2D,$e),ve(k.__webglFramebuffer,w,$e,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),m($e)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),Te(ae,v),v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)ve(k.__webglFramebuffer[he],w,v,i.COLOR_ATTACHMENT0,ae,he);else ve(k.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,ae,0);m(v)&&d(ae),t.unbindTexture()}w.depthBuffer&&Ue(w)}function Ne(w){let v=w.textures;for(let k=0,K=v.length;k<K;k++){let j=v[k];if(m(j)){let J=E(w),Se=n.get(j).__webglTexture;t.bindTexture(J,Se),d(J),t.unbindTexture()}}}let Ve=[],P=[];function yt(w){if(w.samples>0){if(qe(w)===!1){let v=w.textures,k=w.width,K=w.height,j=i.COLOR_BUFFER_BIT,J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(w),ae=v.length>1;if(ae)for(let he=0;he<v.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let he=0;he<v.length;he++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);let $e=n.get(v[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,j,i.NEAREST),l===!0&&(Ve.length=0,P.length=0,Ve.push(i.COLOR_ATTACHMENT0+he),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ve.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let he=0;he<v.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);let $e=n.get(v[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ge(w){return Math.min(s.maxSamples,w.samples)}function qe(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function nt(w,v){let k=w.colorSpace,K=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Yi&&k!==Zn&&(je.getTransfer(k)===ut?(K!==dn||j!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function Le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=ye,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=qe}function hd(i,e){function t(n,s=Zn){let r,a=je.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return i.BYTE;if(n===nl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===sl)return i.ALPHA;if(n===rl)return i.RGB;if(n===dn)return i.RGBA;if(n===al)return i.LUMINANCE;if(n===ol)return i.LUMINANCE_ALPHA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===No)return i.RED_INTEGER;if(n===cl)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===qs||n===Ys||n===Zs||n===Js)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Ma||n===ba||n===Sa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ta||n===Ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ta)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ia)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===Va||n===Ha)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$s)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===Ga||n===Wa||n===Xa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$s)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oo=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ud={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dd=`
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

}`,lo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:fd,fragmentShader:dd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},co=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=new lo,m=t.getContextAttributes(),d=null,E=null,S=[],M=[],F=new Fe,C=null,A=new Lt;A.viewport=new ft;let D=new Lt;D.viewport=new ft;let b=[A,D],y=new oo,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=S[q];return ee===void 0&&(ee=new os,S[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=S[q];return ee===void 0&&(ee=new os,S[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=S[q];return ee===void 0&&(ee=new os,S[q]=ee),ee.getHandSpace()};function z(q){let ee=M.indexOf(q.inputSource);if(ee===-1)return;let ve=S[ee];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<S.length;q++){let ee=M[q];ee!==null&&(M[q]=null,S[q].disconnect(ee))}T=null,O=null,_.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,E=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Fn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ve=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Hi:Ni,ve=m.stencil?Vi:fi);let Ee={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Fn(f.textureWidth,f.textureHeight,{format:dn,type:Nn,depthTexture:new cr(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(q){for(let ee=0;ee<q.removed.length;ee++){let ve=q.removed[ee],ie=M.indexOf(ve);ie>=0&&(M[ie]=null,S[ie].disconnect(ve))}for(let ee=0;ee<q.added.length;ee++){let ve=q.added[ee],ie=M.indexOf(ve);if(ie===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=M.length){M.push(ve),ie=Ue;break}else if(M[Ue]===null){M[Ue]=ve,ie=Ue;break}if(ie===-1)break}let Ee=S[ie];Ee&&Ee.connect(ve)}}let G=new I,Q=new I;function H(q,ee,ve){G.setFromMatrixPosition(ee.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);let ie=G.distanceTo(Q),Ee=ee.projectionMatrix.elements,Ue=ve.projectionMatrix.elements,ye=Ee[14]/(Ee[10]-1),ke=Ee[14]/(Ee[10]+1),Ne=(Ee[9]+1)/Ee[5],Ve=(Ee[9]-1)/Ee[5],P=(Ee[8]-1)/Ee[0],yt=(Ue[8]+1)/Ue[0],Ge=ye*P,qe=ye*yt,Ce=ie/(-P+yt),nt=Ce*-P;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(nt),q.translateZ(Ce),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Le=ye+Ce,w=ke+Ce,v=Ge-nt,k=qe+(ie-nt),K=Ne*ke/w*Le,j=Ve*ke/w*Le;q.projectionMatrix.makePerspective(v,k,K,j,Le,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ee=q.near,ve=q.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=D.near=A.near=ee,y.far=D.far=A.far=ve,(T!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,O=y.far),A.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|D.layers.mask;let ie=q.parent,Ee=y.cameras;te(y,ie);for(let Ue=0;Ue<Ee.length;Ue++)te(Ee[Ue],ie);Ee.length===2?H(y,A,D):y.projectionMatrix.copy(A.projectionMatrix),re(q,y,ie)};function re(q,ee,ve){ve===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ya*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let me=null;function Te(q,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ie=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,ie=!0);for(let Ue=0;Ue<ve.length;Ue++){let ye=ve[Ue],ke=null;if(p!==null)ke=p.getViewport(ye);else{let Ve=u.getViewSubImage(f,ye);ke=Ve.viewport,Ue===0&&(e.setRenderTargetTextures(E,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(E))}let Ne=b[Ue];Ne===void 0&&(Ne=new Lt,Ne.layers.enable(Ue),Ne.viewport=new ft,b[Ue]=Ne),Ne.matrix.fromArray(ye.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ye.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(ke.x,ke.y,ke.width,ke.height),Ue===0&&(y.matrix.copy(Ne.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ie===!0&&y.cameras.push(Ne)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let Ue=u.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(e,Ue,s.renderState)}}for(let ve=0;ve<S.length;ve++){let ie=M[ve],Ee=S[ve];ie!==null&&Ee!==void 0&&Ee.update(ie,ee,c||a)}me&&me(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Xe=new gl;Xe.setAnimationLoop(Te),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}},ri=new bn,pd=new dt;function md(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ml(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Dt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Dt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),S=E.envMap,M=E.envMapRotation;S&&(m.envMap.value=S,ri.copy(M),ri.x*=-1,ri.y*=-1,ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(pd.makeRotationFromEuler(ri)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gd(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let M=S.program;n.uniformBlockBinding(E,M)}function c(E,S){let M=s[E.id];M===void 0&&(g(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",m));let F=S.program;n.updateUBOMapping(E,F);let C=e.render.frame;r[E.id]!==C&&(f(E),r[E.id]=C)}function h(E){let S=u();E.__bindingPointIndex=S;let M=i.createBuffer(),F=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,F,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],M=E.uniforms,F=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,A=M.length;C<A;C++){let D=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,y=D.length;b<y;b++){let T=D[b];if(p(T,C,b,F)===!0){let O=T.__offset,z=Array.isArray(T.value)?T.value:[T.value],W=0;for(let Z=0;Z<z.length;Z++){let G=z[Z],Q=_(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,O+W,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,S,M,F){let C=E.value,A=S+"_"+M;if(F[A]===void 0)return typeof C=="number"||typeof C=="boolean"?F[A]=C:F[A]=C.clone(),!0;{let D=F[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return F[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(E){let S=E.uniforms,M=0,F=16;for(let A=0,D=S.length;A<D;A++){let b=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,T=b.length;y<T;y++){let O=b[y],z=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Z=z.length;W<Z;W++){let G=z[W],Q=_(G),H=M%F,te=H%Q.boundary,re=H+te;M+=te,re!==0&&F-re<Q.storage&&(M+=F-re),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=Q.storage}}}let C=M%F;return C>0&&(M+=F-C),E.__size=M,E.__cache={},this}function _(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var hr=class{constructor(e={}){let{canvas:t=xc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=$n,this.toneMappingExposure=1;let M=this,F=!1,C=0,A=0,D=null,b=-1,y=null,T=new ft,O=new ft,z=null,W=new et(0),Z=0,G=t.width,Q=t.height,H=1,te=null,re=null,me=new ft(0,0,G,Q),Te=new ft(0,0,G,Q),Xe=!1,q=new ds,ee=!1,ve=!1,ie=new dt,Ee=new dt,Ue=new I,ye=new ft,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Ve(){return D===null?H:1}let P=n;function yt(x,U){return t.getContext(x,U)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ce,!1),P===null){let U="webgl2";if(P=yt(U,x),P===null)throw yt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ge,qe,Ce,nt,Le,w,v,k,K,j,J,Se,ae,he,$e,se,de,Pe,De,Me,He,Re,ot,L;function ue(){Ge=new I0(P),Ge.init(),Re=new hd(P,Ge),qe=new T0(P,Ge,e,Re),Ce=new od(P,Ge),qe.reverseDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),nt=new U0(P),Le=new Zf,w=new cd(P,Ge,Ce,Le,qe,Re,nt),v=new A0(M),k=new P0(M),K=new Vc(P),ot=new S0(P,K),j=new L0(P,K,nt,ot),J=new F0(P,j,K,nt),De=new N0(P,qe,w),se=new E0(Le),Se=new Yf(M,v,k,Ge,qe,ot,se),ae=new md(M,Le),he=new $f,$e=new nd(Ge),Pe=new b0(M,v,k,Ce,J,p,l),de=new rd(M,J,qe),L=new gd(P,nt,qe,Ce),Me=new w0(P,Ge,nt),He=new D0(P,Ge,nt),nt.programs=Se.programs,M.capabilities=qe,M.extensions=Ge,M.properties=Le,M.renderLists=he,M.shadowMap=de,M.state=Ce,M.info=nt}ue();let X=new co(M,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=Ge.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ge.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(x){x!==void 0&&(H=x,this.setSize(G,Q,!1))},this.getSize=function(x){return x.set(G,Q)},this.setSize=function(x,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,Q=U,t.width=Math.floor(x*H),t.height=Math.floor(U*H),V===!0&&(t.style.width=x+"px",t.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(G*H,Q*H).floor()},this.setDrawingBufferSize=function(x,U,V){G=x,Q=U,H=V,t.width=Math.floor(x*V),t.height=Math.floor(U*V),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(T)},this.getViewport=function(x){return x.copy(me)},this.setViewport=function(x,U,V,N){x.isVector4?me.set(x.x,x.y,x.z,x.w):me.set(x,U,V,N),Ce.viewport(T.copy(me).multiplyScalar(H).round())},this.getScissor=function(x){return x.copy(Te)},this.setScissor=function(x,U,V,N){x.isVector4?Te.set(x.x,x.y,x.z,x.w):Te.set(x,U,V,N),Ce.scissor(O.copy(Te).multiplyScalar(H).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(x){Ce.setScissorTest(Xe=x)},this.setOpaqueSort=function(x){te=x},this.setTransparentSort=function(x){re=x},this.getClearColor=function(x){return x.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(x=!0,U=!0,V=!0){let N=0;if(x){let R=!1;if(D!==null){let Y=D.texture.format;R=Y===Oo||Y===Fo||Y===No}if(R){let Y=D.texture.type,le=Y===Nn||Y===fi||Y===hs||Y===Vi||Y===Do||Y===Uo,we=Pe.getClearColor(),_e=Pe.getClearAlpha(),Be=we.r,ze=we.g,Ae=we.b;le?(g[0]=Be,g[1]=ze,g[2]=Ae,g[3]=_e,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Be,_[1]=ze,_[2]=Ae,_[3]=_e,P.clearBufferiv(P.COLOR,0,_))}else N|=P.COLOR_BUFFER_BIT}U&&(N|=P.DEPTH_BUFFER_BIT),V&&(N|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),he.dispose(),$e.dispose(),Le.dispose(),v.dispose(),k.dispose(),J.dispose(),ot.dispose(),L.dispose(),Se.dispose(),X.dispose(),X.removeEventListener("sessionstart",ne),X.removeEventListener("sessionend",oe),be.stop()};function $(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let x=nt.autoReset,U=de.enabled,V=de.autoUpdate,N=de.needsUpdate,R=de.type;ue(),nt.autoReset=x,de.enabled=U,de.autoUpdate=V,de.needsUpdate=N,de.type=R}function ce(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function We(x){let U=x.target;U.removeEventListener("dispose",We),lt(U)}function lt(x){Mt(x),Le.remove(x)}function Mt(x){let U=Le.get(x).programs;U!==void 0&&(U.forEach(function(V){Se.releaseProgram(V)}),x.isShaderMaterial&&Se.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,V,N,R,Y){U===null&&(U=ke);let le=R.isMesh&&R.matrixWorld.determinant()<0,we=ln(x,U,V,N,R);Ce.setMaterial(N,le);let _e=V.index,Be=1;if(N.wireframe===!0){if(_e=j.getWireframeAttribute(V),_e===void 0)return;Be=2}let ze=V.drawRange,Ae=V.attributes.position,tt=ze.start*Be,pt=(ze.start+ze.count)*Be;Y!==null&&(tt=Math.max(tt,Y.start*Be),pt=Math.min(pt,(Y.start+Y.count)*Be)),_e!==null?(tt=Math.max(tt,0),pt=Math.min(pt,_e.count)):Ae!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,Ae.count));let gt=pt-tt;if(gt<0||gt===1/0)return;ot.setup(R,N,we,V,_e);let Ot,rt=Me;if(_e!==null&&(Ot=K.get(_e),rt=He,rt.setIndex(Ot)),R.isMesh)N.wireframe===!0?(Ce.setLineWidth(N.wireframeLinewidth*Ve()),rt.setMode(P.LINES)):rt.setMode(P.TRIANGLES);else if(R.isLine){let Ie=N.linewidth;Ie===void 0&&(Ie=1),Ce.setLineWidth(Ie*Ve()),R.isLineSegments?rt.setMode(P.LINES):R.isLineLoop?rt.setMode(P.LINE_LOOP):rt.setMode(P.LINE_STRIP)}else R.isPoints?rt.setMode(P.POINTS):R.isSprite&&rt.setMode(P.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)rt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))rt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Ie=R._multiDrawStarts,Tn=R._multiDrawCounts,at=R._multiDrawCount,cn=_e?K.get(_e).bytesPerElement:1,_i=Le.get(N).currentProgram.getUniforms();for(let Gt=0;Gt<at;Gt++)_i.setValue(P,"_gl_DrawID",Gt),rt.render(Ie[Gt]/cn,Tn[Gt])}else if(R.isInstancedMesh)rt.renderInstances(tt,gt,R.count);else if(V.isInstancedBufferGeometry){let Ie=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tn=Math.min(V.instanceCount,Ie);rt.renderInstances(tt,gt,Tn)}else rt.render(tt,gt)};function it(x,U,V){x.transparent===!0&&x.side===jt&&x.forceSinglePass===!1?(x.side=Dt,x.needsUpdate=!0,bt(x,U,V),x.side=Kn,x.needsUpdate=!0,bt(x,U,V),x.side=jt):bt(x,U,V)}this.compile=function(x,U,V=null){V===null&&(V=x),d=$e.get(V),d.init(U),S.push(d),V.traverseVisible(function(R){R.isLight&&R.layers.test(U.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),x!==V&&x.traverseVisible(function(R){R.isLight&&R.layers.test(U.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),d.setupLights();let N=new Set;return x.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let Y=R.material;if(Y)if(Array.isArray(Y))for(let le=0;le<Y.length;le++){let we=Y[le];it(we,V,R),N.add(we)}else it(Y,V,R),N.add(Y)}),S.pop(),d=null,N},this.compileAsync=function(x,U,V=null){let N=this.compile(x,U,V);return new Promise(R=>{function Y(){if(N.forEach(function(le){Le.get(le).currentProgram.isReady()&&N.delete(le)}),N.size===0){R(x);return}setTimeout(Y,10)}Ge.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let Ut=null;function B(x){Ut&&Ut(x)}function ne(){be.stop()}function oe(){be.start()}let be=new gl;be.setAnimationLoop(B),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(x){Ut=x,X.setAnimationLoop(x),x===null?be.stop():be.start()},X.addEventListener("sessionstart",ne),X.addEventListener("sessionend",oe),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,U,D),d=$e.get(x,S.length),d.init(U),S.push(d),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ee),ve=this.localClippingEnabled,ee=se.init(this.clippingPlanes,ve),m=he.get(x,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){let Y=M.xr.getDepthSensingMesh();Y!==null&&Oe(Y,U,-1/0,M.sortObjects)}Oe(x,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(te,re),Ne=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ne&&Pe.addToRenderList(m,x),this.info.render.frame++,ee===!0&&se.beginShadows();let V=d.state.shadowsArray;de.render(V,x,U),ee===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=m.opaque,R=m.transmissive;if(d.setupLights(),U.isArrayCamera){let Y=U.cameras;if(R.length>0)for(let le=0,we=Y.length;le<we;le++){let _e=Y[le];ct(N,R,x,_e)}Ne&&Pe.render(x);for(let le=0,we=Y.length;le<we;le++){let _e=Y[le];Ye(m,x,_e,_e.viewport)}}else R.length>0&&ct(N,R,x,U),Ne&&Pe.render(x),Ye(m,x,U);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),x.isScene===!0&&x.onAfterRender(M,x,U),ot.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],ee===!0&&se.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Oe(x,U,V,N){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||q.intersectsSprite(x)){N&&ye.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ee);let le=J.update(x),we=x.material;we.visible&&m.push(x,le,we,V,ye.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||q.intersectsObject(x))){let le=J.update(x),we=x.material;if(N&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ye.copy(x.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),ye.copy(le.boundingSphere.center)),ye.applyMatrix4(x.matrixWorld).applyMatrix4(Ee)),Array.isArray(we)){let _e=le.groups;for(let Be=0,ze=_e.length;Be<ze;Be++){let Ae=_e[Be],tt=we[Ae.materialIndex];tt&&tt.visible&&m.push(x,le,tt,V,ye.z,Ae)}}else we.visible&&m.push(x,le,we,V,ye.z,null)}}let Y=x.children;for(let le=0,we=Y.length;le<we;le++)Oe(Y[le],U,V,N)}function Ye(x,U,V,N){let R=x.opaque,Y=x.transmissive,le=x.transparent;d.setupLightsView(V),ee===!0&&se.setGlobalState(M.clippingPlanes,V),N&&Ce.viewport(T.copy(N)),R.length>0&&ht(R,U,V),Y.length>0&&ht(Y,U,V),le.length>0&&ht(le,U,V),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function ct(x,U,V,N){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[N.id]===void 0&&(d.state.transmissionRenderTarget[N.id]=new Fn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?gs:Nn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let Y=d.state.transmissionRenderTarget[N.id],le=N.viewport||T;Y.setSize(le.z,le.w);let we=M.getRenderTarget();M.setRenderTarget(Y),M.getClearColor(W),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&Pe.render(V);let _e=M.toneMapping;M.toneMapping=$n;let Be=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),d.setupLightsView(N),ee===!0&&se.setGlobalState(M.clippingPlanes,N),ht(x,V,N),w.updateMultisampleRenderTarget(Y),w.updateRenderTargetMipmap(Y),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ae=0,tt=U.length;Ae<tt;Ae++){let pt=U[Ae],gt=pt.object,Ot=pt.geometry,rt=pt.material,Ie=pt.group;if(rt.side===jt&&gt.layers.test(N.layers)){let Tn=rt.side;rt.side=Dt,rt.needsUpdate=!0,xt(gt,V,N,Ot,rt,Ie),rt.side=Tn,rt.needsUpdate=!0,ze=!0}}ze===!0&&(w.updateMultisampleRenderTarget(Y),w.updateRenderTargetMipmap(Y))}M.setRenderTarget(we),M.setClearColor(W,Z),Be!==void 0&&(N.viewport=Be),M.toneMapping=_e}function ht(x,U,V){let N=U.isScene===!0?U.overrideMaterial:null;for(let R=0,Y=x.length;R<Y;R++){let le=x[R],we=le.object,_e=le.geometry,Be=N===null?le.material:N,ze=le.group;we.layers.test(V.layers)&&xt(we,U,V,_e,Be,ze)}}function xt(x,U,V,N,R,Y){x.onBeforeRender(M,U,V,N,R,Y),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),R.onBeforeRender(M,U,V,N,x,Y),R.transparent===!0&&R.side===jt&&R.forceSinglePass===!1?(R.side=Dt,R.needsUpdate=!0,M.renderBufferDirect(V,U,N,R,x,Y),R.side=Kn,R.needsUpdate=!0,M.renderBufferDirect(V,U,N,R,x,Y),R.side=jt):M.renderBufferDirect(V,U,N,R,x,Y),x.onAfterRender(M,U,V,N,R,Y)}function bt(x,U,V){U.isScene!==!0&&(U=ke);let N=Le.get(x),R=d.state.lights,Y=d.state.shadowsArray,le=R.state.version,we=Se.getParameters(x,R.state,Y,U,V),_e=Se.getProgramCacheKey(we),Be=N.programs;N.environment=x.isMeshStandardMaterial?U.environment:null,N.fog=U.fog,N.envMap=(x.isMeshStandardMaterial?k:v).get(x.envMap||N.environment),N.envMapRotation=N.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Be===void 0&&(x.addEventListener("dispose",We),Be=new Map,N.programs=Be);let ze=Be.get(_e);if(ze!==void 0){if(N.currentProgram===ze&&N.lightsStateVersion===le)return Jt(x,we),ze}else we.uniforms=Se.getUniforms(x),x.onBeforeCompile(we,M),ze=Se.acquireProgram(we,_e),Be.set(_e,ze),N.uniforms=we.uniforms;let Ae=N.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ae.clippingPlanes=se.uniform),Jt(x,we),N.needsLights=xn(x),N.lightsStateVersion=le,N.needsLights&&(Ae.ambientLightColor.value=R.state.ambient,Ae.lightProbe.value=R.state.probe,Ae.directionalLights.value=R.state.directional,Ae.directionalLightShadows.value=R.state.directionalShadow,Ae.spotLights.value=R.state.spot,Ae.spotLightShadows.value=R.state.spotShadow,Ae.rectAreaLights.value=R.state.rectArea,Ae.ltc_1.value=R.state.rectAreaLTC1,Ae.ltc_2.value=R.state.rectAreaLTC2,Ae.pointLights.value=R.state.point,Ae.pointLightShadows.value=R.state.pointShadow,Ae.hemisphereLights.value=R.state.hemi,Ae.directionalShadowMap.value=R.state.directionalShadowMap,Ae.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ae.spotShadowMap.value=R.state.spotShadowMap,Ae.spotLightMatrix.value=R.state.spotLightMatrix,Ae.spotLightMap.value=R.state.spotLightMap,Ae.pointShadowMap.value=R.state.pointShadowMap,Ae.pointShadowMatrix.value=R.state.pointShadowMatrix),N.currentProgram=ze,N.uniformsList=null,ze}function mt(x){if(x.uniformsList===null){let U=x.currentProgram.getUniforms();x.uniformsList=Oi.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function Jt(x,U){let V=Le.get(x);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function ln(x,U,V,N,R){U.isScene!==!0&&(U=ke),w.resetTextureUnits();let Y=U.fog,le=N.isMeshStandardMaterial?U.environment:null,we=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Yi,_e=(N.isMeshStandardMaterial?k:v).get(N.envMap||le),Be=N.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ae=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color,gt=$n;N.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(gt=M.toneMapping);let Ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,rt=Ot!==void 0?Ot.length:0,Ie=Le.get(N),Tn=d.state.lights;if(ee===!0&&(ve===!0||x!==y)){let $t=x===y&&N.id===b;se.setState(N,x,$t)}let at=!1;N.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Tn.state.version||Ie.outputColorSpace!==we||R.isBatchedMesh&&Ie.batching===!1||!R.isBatchedMesh&&Ie.batching===!0||R.isBatchedMesh&&Ie.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Ie.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Ie.instancing===!1||!R.isInstancedMesh&&Ie.instancing===!0||R.isSkinnedMesh&&Ie.skinning===!1||!R.isSkinnedMesh&&Ie.skinning===!0||R.isInstancedMesh&&Ie.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Ie.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Ie.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Ie.instancingMorph===!1&&R.morphTexture!==null||Ie.envMap!==_e||N.fog===!0&&Ie.fog!==Y||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==se.numPlanes||Ie.numIntersection!==se.numIntersection)||Ie.vertexAlphas!==Be||Ie.vertexTangents!==ze||Ie.morphTargets!==Ae||Ie.morphNormals!==tt||Ie.morphColors!==pt||Ie.toneMapping!==gt||Ie.morphTargetsCount!==rt)&&(at=!0):(at=!0,Ie.__version=N.version);let cn=Ie.currentProgram;at===!0&&(cn=bt(N,U,R));let _i=!1,Gt=!1,Ki=!1,vt=cn.getUniforms(),yn=Ie.uniforms;if(Ce.useProgram(cn.program)&&(_i=!0,Gt=!0,Ki=!0),N.id!==b&&(b=N.id,Gt=!0),_i||y!==x){Ce.buffers.depth.getReversed()?(ie.copy(x.projectionMatrix),Mc(ie),bc(ie),vt.setValue(P,"projectionMatrix",ie)):vt.setValue(P,"projectionMatrix",x.projectionMatrix),vt.setValue(P,"viewMatrix",x.matrixWorldInverse);let kn=vt.map.cameraPosition;kn!==void 0&&kn.setValue(P,Ue.setFromMatrixPosition(x.matrixWorld)),qe.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&vt.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,Gt=!0,Ki=!0)}if(R.isSkinnedMesh){vt.setOptional(P,R,"bindMatrix"),vt.setOptional(P,R,"bindMatrixInverse");let $t=R.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),vt.setValue(P,"boneTexture",$t.boneTexture,w))}R.isBatchedMesh&&(vt.setOptional(P,R,"batchingTexture"),vt.setValue(P,"batchingTexture",R._matricesTexture,w),vt.setOptional(P,R,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",R._indirectTexture,w),vt.setOptional(P,R,"batchingColorTexture"),R._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",R._colorsTexture,w));let Qi=V.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&De.update(R,V,cn),(Gt||Ie.receiveShadow!==R.receiveShadow)&&(Ie.receiveShadow=R.receiveShadow,vt.setValue(P,"receiveShadow",R.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(yn.envMap.value=_e,yn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&U.environment!==null&&(yn.envMapIntensity.value=U.environmentIntensity),Gt&&(vt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ie.needsLights&&Ht(yn,Ki),Y&&N.fog===!0&&ae.refreshFogUniforms(yn,Y),ae.refreshMaterialUniforms(yn,N,H,Q,d.state.transmissionRenderTarget[x.id]),Oi.upload(P,mt(Ie),yn,w)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Oi.upload(P,mt(Ie),yn,w),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&vt.setValue(P,"center",R.center),vt.setValue(P,"modelViewMatrix",R.modelViewMatrix),vt.setValue(P,"normalMatrix",R.normalMatrix),vt.setValue(P,"modelMatrix",R.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let $t=N.uniformsGroups;for(let kn=0,Vn=$t.length;kn<Vn;kn++){let qo=$t[kn];L.update(qo,cn),L.bind(qo,cn)}}return cn}function Ht(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function xn(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,U,V){Le.get(x.texture).__webglTexture=U,Le.get(x.depthTexture).__webglTexture=V;let N=Le.get(x);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=V===void 0,N.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,U){let V=Le.get(x);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,V=0){D=x,C=U,A=V;let N=!0,R=null,Y=!1,le=!1;if(x){let _e=Le.get(x);if(_e.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(P.FRAMEBUFFER,null),N=!1;else if(_e.__webglFramebuffer===void 0)w.setupRenderTarget(x);else if(_e.__hasExternalTextures)w.rebindTextures(x,Le.get(x.texture).__webglTexture,Le.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ae=x.depthTexture;if(_e.__boundDepthTexture!==Ae){if(Ae!==null&&Le.has(Ae)&&(x.width!==Ae.image.width||x.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(x)}}let Be=x.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(le=!0);let ze=Le.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?R=ze[U][V]:R=ze[U],Y=!0):x.samples>0&&w.useMultisampledRTT(x)===!1?R=Le.get(x).__webglMultisampledFramebuffer:Array.isArray(ze)?R=ze[V]:R=ze,T.copy(x.viewport),O.copy(x.scissor),z=x.scissorTest}else T.copy(me).multiplyScalar(H).floor(),O.copy(Te).multiplyScalar(H).floor(),z=Xe;if(Ce.bindFramebuffer(P.FRAMEBUFFER,R)&&N&&Ce.drawBuffers(x,R),Ce.viewport(T),Ce.scissor(O),Ce.setScissorTest(z),Y){let _e=Le.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,V)}else if(le){let _e=Le.get(x.texture),Be=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.__webglTexture,V||0,Be)}b=-1},this.readRenderTargetPixels=function(x,U,V,N,R,Y,le){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Le.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&le!==void 0&&(we=we[le]),we){Ce.bindFramebuffer(P.FRAMEBUFFER,we);try{let _e=x.texture,Be=_e.format,ze=_e.type;if(!qe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-N&&V>=0&&V<=x.height-R&&P.readPixels(U,V,N,R,Re.convert(Be),Re.convert(ze),Y)}finally{let _e=D!==null?Le.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(x,U,V,N,R,Y,le){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Le.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&le!==void 0&&(we=we[le]),we){let _e=x.texture,Be=_e.format,ze=_e.type;if(!qe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=x.width-N&&V>=0&&V<=x.height-R){Ce.bindFramebuffer(P.FRAMEBUFFER,we);let Ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.bufferData(P.PIXEL_PACK_BUFFER,Y.byteLength,P.STREAM_READ),P.readPixels(U,V,N,R,Re.convert(Be),Re.convert(ze),0);let tt=D!==null?Le.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,tt);let pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await yc(P,pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Y),P.deleteBuffer(Ae),P.deleteSync(pt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,U=null,V=0){x.isTexture!==!0&&(rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,x=arguments[1]);let N=Math.pow(2,-V),R=Math.floor(x.image.width*N),Y=Math.floor(x.image.height*N),le=U!==null?U.x:0,we=U!==null?U.y:0;w.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,le,we,R,Y),Ce.unbindTexture()},this.copyTextureToTexture=function(x,U,V=null,N=null,R=0){x.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,x=arguments[1],U=arguments[2],R=arguments[3]||0,V=null);let Y,le,we,_e,Be,ze,Ae,tt,pt,gt=x.isCompressedTexture?x.mipmaps[R]:x.image;V!==null?(Y=V.max.x-V.min.x,le=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,_e=V.min.x,Be=V.min.y,ze=V.isBox3?V.min.z:0):(Y=gt.width,le=gt.height,we=gt.depth||1,_e=0,Be=0,ze=0),N!==null?(Ae=N.x,tt=N.y,pt=N.z):(Ae=0,tt=0,pt=0);let Ot=Re.convert(U.format),rt=Re.convert(U.type),Ie;U.isData3DTexture?(w.setTexture3D(U,0),Ie=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Ie=P.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Ie=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Tn=P.getParameter(P.UNPACK_ROW_LENGTH),at=P.getParameter(P.UNPACK_IMAGE_HEIGHT),cn=P.getParameter(P.UNPACK_SKIP_PIXELS),_i=P.getParameter(P.UNPACK_SKIP_ROWS),Gt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_e),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let Ki=x.isDataArrayTexture||x.isData3DTexture,vt=U.isDataArrayTexture||U.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let yn=Le.get(x),Qi=Le.get(U),$t=Le.get(yn.__renderTarget),kn=Le.get(Qi.__renderTarget);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,$t.__webglFramebuffer),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Vn=0;Vn<we;Vn++)Ki&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(x).__webglTexture,R,ze+Vn),x.isDepthTexture?(vt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,R,pt+Vn),P.blitFramebuffer(_e,Be,Y,le,Ae,tt,Y,le,P.DEPTH_BUFFER_BIT,P.NEAREST)):vt?P.copyTexSubImage3D(Ie,R,Ae,tt,pt+Vn,_e,Be,Y,le):P.copyTexSubImage2D(Ie,R,Ae,tt,pt+Vn,_e,Be,Y,le);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vt?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(Ie,R,Ae,tt,pt,Y,le,we,Ot,rt,gt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ie,R,Ae,tt,pt,Y,le,we,Ot,gt.data):P.texSubImage3D(Ie,R,Ae,tt,pt,Y,le,we,Ot,rt,gt):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,R,Ae,tt,Y,le,Ot,rt,gt.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,R,Ae,tt,gt.width,gt.height,Ot,gt.data):P.texSubImage2D(P.TEXTURE_2D,R,Ae,tt,Y,le,Ot,rt,gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Tn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,at),P.pixelStorei(P.UNPACK_SKIP_PIXELS,cn),P.pixelStorei(P.UNPACK_SKIP_ROWS,_i),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt),R===0&&U.generateMipmaps&&P.generateMipmap(Ie),Ce.unbindTexture()},this.copyTextureToTexture3D=function(x,U,V=null,N=null,R=0){return x.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,N=arguments[1]||null,x=arguments[2],U=arguments[3],R=arguments[4]||0),rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,U,V,N,R)},this.initRenderTarget=function(x){Le.get(x).__webglFramebuffer===void 0&&w.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?w.setTextureCube(x,0):x.isData3DTexture?w.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?w.setTexture2DArray(x,0):w.setTexture2D(x,0),Ce.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,Ce.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Xi=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ps=class extends qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Fe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,l=new dt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(It(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends ur{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ws=new I,na=new zo,ia=new zo,sa=new zo,ms=class extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ws.subVectors(s[0],s[1]).add(s[0]),c=Ws);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ws.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ws),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),na.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),ia.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),sa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ia.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),sa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(na.calc(l),ia.calc(l),sa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function q1(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function vd(i,e){let t=1-i;return t*t*e}function _d(i,e){return 2*(1-i)*i*e}function xd(i,e){return i*i*e}function ls(i,e,t,n){return vd(i,e)+_d(i,t)+xd(i,n)}function yd(i,e){let t=1-i;return t*t*t*e}function Md(i,e){let t=1-i;return 3*t*t*i*e}function bd(i,e){return 3*(1-i)*i*i*e}function Sd(i,e){return i*i*i*e}function cs(i,e,t,n,s){return yd(i,e)+Md(i,t)+bd(i,n)+Sd(i,s)}var uo=class extends gn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(e,s.x,r.x,a.x,o.x),cs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends gn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(e,s.x,r.x,a.x,o.x),cs(e,s.y,r.y,a.y,o.y),cs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends gn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends gn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends gn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ls(e,s.x,r.x,a.x),ls(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends gn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ls(e,s.x,r.x,a.x),ls(e,s.y,r.y,a.y),ls(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(q1(o,l.x,c.x,h.x,u.x),q1(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},wd=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:ms,CubicBezierCurve:uo,CubicBezierCurve3:fo,EllipseCurve:ur,LineCurve:po,LineCurve3:mo,QuadraticBezierCurve:go,QuadraticBezierCurve3:fr,SplineCurve:vo});var dr=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function E(){let M=new I,F=new I,C=0,A=(t-e)/n;for(let D=0;D<=r;D++){let b=[],y=D/r,T=y*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,W=z*l+o,Z=Math.sin(W),G=Math.cos(W);F.x=T*Z,F.y=-y*n+m,F.z=T*G,u.push(F.x,F.y,F.z),M.set(Z,A,G).normalize(),f.push(M.x,M.y,M.z),p.push(z,1-y),b.push(g++)}_.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let y=_[b][D],T=_[b+1][D],O=_[b+1][D+1],z=_[b][D+1];(e>0||b!==0)&&(h.push(y,T,z),C+=3),(t>0||b!==r-1)&&(h.push(T,O,z),C+=3)}c.addGroup(d,C,0),d+=C}function S(M){let F=g,C=new Fe,A=new I,D=0,b=M===!0?e:t,y=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let T=g;for(let O=0;O<=s;O++){let W=O/s*l+o,Z=Math.cos(W),G=Math.sin(W);A.x=b*G,A.y=m*y,A.z=b*Z,u.push(A.x,A.y,A.z),f.push(0,y,0),C.x=Z*.5+.5,C.y=G*.5*y+.5,p.push(C.x,C.y),g++}for(let O=0;O<s;O++){let z=F+O,W=T+O;M===!0?h.push(W,W+1,z):h.push(W+1,W,z),D+=3}c.addGroup(d,D,M===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pr=class i extends nn{constructor(e=new fr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new Fe,h=new I,u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),E(),d()}function m(S){h=e.getPointAt(S/t,h);let M=a.normals[S],F=a.binormals[S];for(let C=0;C<=s;C++){let A=C/s*Math.PI*2,D=Math.sin(A),b=-Math.cos(A);l.x=b*M.x+D*F.x,l.y=b*M.y+D*F.y,l.z=b*M.z+D*F.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let F=(s+1)*(S-1)+(M-1),C=(s+1)*S+(M-1),A=(s+1)*S+M,D=(s+1)*(S-1)+M;g.push(F,C,D),g.push(C,A,D)}}function E(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wn=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xs(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$o,endingEnd:$o}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ko:r=e,o=2*t-n;break;case Qo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ko:a=e,l=2*n-t;break;case Qo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,E=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let F=0;F!==o;++F)r[F]=d*a[h+F]+E*a[c+F]+S*a[l+F]+M*a[u+F];return r}},xo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},yo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Ar:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ar}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Td(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ar,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=qa;var gi=class extends vn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Qs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends vn{};Mo.prototype.ValueTypeName="color";var bo=class extends vn{};bo.prototype.ValueTypeName="number";var So=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends vn{InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends vn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Qs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends vn{};wo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Ed=new To,Eo=class{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ra=new dt,Y1=new I,Z1=new I,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Y1.setFromMatrixPosition(e.matrixWorld),t.position.copy(Y1),Z1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Z1),t.updateMatrixWorld(),ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var J1=new dt,ss=new I,aa=new I,Ao=class extends vr{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ss.setFromMatrixPosition(e.matrixWorld),n.position.copy(ss),aa.copy(n.position),aa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(aa),n.updateMatrixWorld(),s.makeTranslation(-ss.x,-ss.y,-ss.z),J1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J1)}},_r=class extends gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ao}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Co=class extends vr{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Co}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ko="\\[\\]\\.:\\/",Ad=new RegExp("["+ko+"]","g"),Vo="[^"+ko+"]",Cd="[^"+ko.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",Vo),Pd=/(WCOD+)?/.source.replace("WCOD",Cd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo),Dd=new RegExp("^"+Rd+Pd+Id+Ld+"$"),Ud=["material","materials","bones","map"],Ro=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(e){let t=Dd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Ro;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jd=new Float32Array(1);var $1=new dt,yr=class{constructor(e,t,n=0,s=1/0){this.ray=new ir(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($1),this}intersectObject(e,t=!0,n=[]){return Po(e,this,n,t),n.sort(K1),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Po(e[s],this,n,t);return n.sort(K1),n}};function K1(i,e){return i.distance-e.distance}function Po(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Po(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var wr=class extends Xi{constructor(){super();let e=new On;e.deleteAttribute("uv");let t=new wn({side:Dt}),n=new wn,s=new _r(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Qe(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Qe(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Qe(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Qe(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Qe(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Qe(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Qe(e,Ji(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new Qe(e,Ji(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Qe(e,Ji(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new Qe(e,Ji(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Qe(e,Ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new Qe(e,Ji(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ji(i){let e=new mn;return e.color.setScalar(i),e}var Zt=Uint8Array,$i=Uint16Array,Fd=Int32Array,Ml=new Zt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bl=new Zt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Od=new Zt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Sl=function(i,e){for(var t=new $i(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Fd(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},wl=Sl(Ml,2),Tl=wl.b,Bd=wl.r;Tl[28]=258,Bd[258]=28;var El=Sl(bl,0),zd=El.b,np=El.r,Wo=new $i(32768);for(st=0;st<32768;++st)Bn=(st&43690)>>1|(st&21845)<<1,Bn=(Bn&52428)>>2|(Bn&13107)<<2,Bn=(Bn&61680)>>4|(Bn&3855)<<4,Wo[st]=((Bn&65280)>>8|(Bn&255)<<8)>>1;var Bn,st,_s=(function(i,e,t){for(var n=i.length,s=0,r=new $i(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new $i(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new $i(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Wo[u]>>l]=c}else for(o=new $i(n),s=0;s<n;++s)i[s]&&(o[s]=Wo[a[i[s]-1]++]>>15-i[s]);return o}),xs=new Zt(288);for(st=0;st<144;++st)xs[st]=8;var st;for(st=144;st<256;++st)xs[st]=9;var st;for(st=256;st<280;++st)xs[st]=7;var st;for(st=280;st<288;++st)xs[st]=8;var st,Al=new Zt(32);for(st=0;st<32;++st)Al[st]=5;var st;var kd=_s(xs,9,1);var Vd=_s(Al,5,1),Ho=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},_n=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Go=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Hd=function(i){return(i+7)/8|0},Cl=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Zt(i.subarray(e,t))};var Gd=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],sn=function(i,e,t){var n=new Error(e||Gd[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,sn),!t)throw n;return n},Wd=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,f=e.b||0,p=e.l,g=e.d,_=e.m,m=e.n;if(!s||h&&!p)return o?new Zt(0):t.subarray(0,e.b||0);o&&(t=new Zt(s*3));var d=function(ke){var Ne=t.length;if(ke>Ne){var Ve=new Zt(Math.max(Ne*2,ke));Ve.set(t),t=Ve}};do{if(!p){h=_n(i,u,1);var E=_n(i,u+1,3);if(u+=3,E)if(E==1)p=kd,g=Vd,_=9,m=5;else if(E==2){var C=_n(i,u,31)+257,A=_n(i,u+10,15)+4,D=C+_n(i,u+5,31)+1;u+=14;for(var b=new Zt(D),y=new Zt(19),T=0;T<A;++T)y[Od[T]]=_n(i,u+T*3,7);u+=A*3;for(var O=Ho(y),z=(1<<O)-1,W=_s(y,O,1),T=0;T<D;){var Z=W[_n(i,u,z)];u+=Z&15;var S=Z>>4;if(S<16)b[T++]=S;else{var G=0,Q=0;for(S==16?(Q=3+_n(i,u,3),u+=2,G=b[T-1]):S==17?(Q=3+_n(i,u,7),u+=3):S==18&&(Q=11+_n(i,u,127),u+=7);Q--;)b[T++]=G}}var H=b.subarray(0,C),te=b.subarray(C);_=Ho(H),m=Ho(te),p=_s(H,_,1),g=_s(te,m,1)}else sn(1);else{var S=Hd(u)+4,M=i[S-4]|i[S-3]<<8,F=S+M;if(F>s){l&&sn(0);break}c&&d(f+M),t.set(i.subarray(S,Math.min(F,S+t.length-f)),f),e.b=f+=M,e.p=u=F*8,e.f=h;continue}if(u>a){l&&sn(0);break}}c&&d(f+131072);for(var re=(1<<_)-1,me=(1<<m)-1,Te=u;;Te=u){var G=p[Go(i,u)&re],Xe=G>>4;if(u+=G&15,u>a){l&&sn(0);break}if(G||sn(2),Xe<256)t[f++]=Xe;else if(Xe==256){Te=u,p=null;break}else{var q=Xe-254;if(Xe>264){var T=Xe-257,ee=Ml[T];q=_n(i,u,(1<<ee)-1)+Tl[T],u+=ee}var ve=g[Go(i,u)&me],ie=ve>>4;ve||sn(3),u+=ve&15;var te=zd[ie];if(ie>3){var ee=bl[ie];te+=Go(i,u)&(1<<ee)-1,u+=ee}if(u>a){l&&sn(0);break}c&&d(f+131072);var Ee=f+q;if(f<te){var Ue=r-te,ye=Math.min(te,Ee);for(Ue+f<0&&sn(3);f<ye;++f)t[f]=n[Ue+f]}for(;f<Ee;++f)t[f]=t[f-te]}}e.l=p,e.p=Te,e.b=f,e.f=h,p&&(h=1,e.m=_,e.d=g,e.n=m)}while(!h&&(c||f<t.length));return f!=t.length&&o?Cl(t,0,f):t.subarray(0,f)};var Xd=new Zt(0);var qd=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&sn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Yd=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Rl(i,e){var t=qd(i),n=i.length-t-8,s=Yd(i);return(n<0||s>n*1032)&&sn(6,"invalid gzip data"),Wd(i.subarray(t,-8),{i:2},e&&e.out||new Zt(s),e&&e.dictionary)}var Xo=typeof TextDecoder<"u"&&new TextDecoder,Zd=0;try{Xo.decode(Xd,{stream:!0}),Zd=1}catch{}var Jd=function(i){for(var e="",t=0;;){var n=i[t++],s=(n>127)+(n>223)+(n>239);if(t+s>i.length)return{s:e,r:Cl(i,t-1)};s?s==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}};function Pl(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(Xo)return Xo.decode(i);var s=Jd(i),r=s.s,t=s.r;return t.length&&sn(8),r}}var Il=i=>document.getElementById(i),{sin:Ke,cos:an,PI:zn,abs:ap,min:Et,max:on,exp:rn}=Math,ys=zn/180,bs=document.createElement("canvas");bs.width=320;bs.height=240;var xe=bs.getContext("2d"),Tr=location.hash==="#hero"||location.hash==="#build";Tr&&document.documentElement.classList.add("mini");function jn(i,e,t,n){xe.fillStyle=n,xe.beginPath(),xe.arc(i,e,t,0,7),xe.fill()}function $d(i,e){xe.fillStyle="#000",xe.fillRect(0,0,320,240);let t=(r,a=.4)=>Et(1,on(0,(e-r)/a)),n=(r,a=.14)=>rn(-(((e-r)/a)**2)),s=1-.96*n(3.1,.08);for(let r of[-1,1]){xe.save();let a=160+r*53+([18,19,22,51].includes(i)?16*Ke(2*e):i===29?-18:i===30?18:(i===9?0:5)*Ke(e)),o=(i===9?59.607843:62)+(i===21&&r>0?27*(t(.4)-t(2)):[34,35,46].includes(i)?15:i===45?-14:0);xe.translate(a,o),i===9&&(xe.translate(r*47.392157,0),xe.scale(1.876751,1.876751)),i!==9&&![24,36].includes(i)&&(xe.translate(r*14,0),xe.scale(1.28,1.28));let l=56*s;if(i===10&&(l+=r*9),i===11&&(l=30+r*7),i===12&&(l=13),i===13&&(l=e<.6?50*(1-t(.1,.5)):r<0&&e>2&&e<4?10:0),i===14&&r>0&&(l*=1-.97*n(.8)),i===17&&(l=28,xe.rotate(-r*.2)),i===27&&(l*=1-.8*n(.4)),i===28&&(l*=1-.55*t(0,2)-.38*n(1)),i===43&&(l=4),i===44&&(l*=.07+.93*t(r<0?.2:1)),i===15){xe.beginPath(),xe.arc(0,12,24,3.48,5.95),xe.lineWidth=10,xe.lineCap="round",xe.strokeStyle="#e5fff9",xe.stroke(),xe.restore();continue}if(i===24||i===36){for(let u=0;u<144;u++){let f=Ke(u*48.2)*.5+.5;if(i===36&&f>e/2)continue;let p=i===24?Ke(Et(1,e/4)*zn):0,g=r*53+u%12*4.5-25,_=Math.floor(u/12)*4.5-25;xe.fillStyle="#dceaff",xe.fillRect((g*an(p*4)-_*Ke(p*4))*(1-p*.95)-r*53,(_*an(p*4)+g*Ke(p*4))*(1-p*.95),4,4)}xe.restore();continue}if(l<.5){xe.restore();continue}xe.beginPath(),xe.roundRect(-28,-l/2,56,l,9),xe.shadowColor="#c4ddff88",xe.shadowBlur=10,xe.fillStyle="#deebff",xe.fill(),xe.clip(),xe.shadowBlur=0;let c=xe.createLinearGradient(0,-30,0,30),h=i<9?["#18304a","#719bbc"]:i===16?["#fff","#ffbba8"]:i===38?["#fff","#78e7c9"]:[17,34].includes(i)?["#fff5da","#ffbc70"]:i===43?["#a391d2","#8879ae"]:["#fcffff","#c4d4f6"];if(c.addColorStop(0,h[0]),c.addColorStop(1,h[1]),xe.fillStyle=c,xe.fillRect(-30,-45,60,90),[0,3,4,6,7,26].includes(i))for(let u=0;u<32;u++){let f=26*Ke(u*73+r),p=(u*11.83+e*([3,26].includes(i)?0:i===6?9:31))%72-36;i===0&&(xe.fillStyle="#e6faff88",xe.fillRect(f,p-8,1,8)),i===4&&(f=24*Ke(e+u),p=24*an(e*.72+u*3)),jn(f,p,i===4?1.7:1,i===4||i===7?"#ffc16d":"#f0faff")}if([1,2,23,37,39].includes(i))for(let u=0;u<3;u++){xe.fillStyle=i===39?"#f1a04c":i===2?["#aa95ff","#6ef3c5","#173149"][u]:["#b1f5f1","#54bad5","#277ea6"][u];for(let f=-28;f<=28;f++){let p=(i===37?25-55*t(0,4):i===39?16:i===2?-15:0)+u*5+4*Ke(f*.1+e*2+r+u)+(i===23?f*.55*Ke(e):0);xe.fillRect(f,p,1,90)}}if(i===5&&(xe.fillStyle="#efac7e",xe.fillRect(-30,-30,60,60),jn(8,22-35*t(0,4),10,"#fff0bd"),xe.fillStyle="#59475f",xe.fillRect(-30,12,60,22)),i===8&&e%4>1&&e%4<1.3&&(xe.fillStyle="white",xe.fillRect(-30,-30,60,60)),[25,31,32,41].includes(i)){xe.fillStyle="#12324b",xe.fillRect(-30,-30,60,60);for(let u=-28;u<29;u++){let f=Ke(e*(i===32?10:5)+u*.17+r*(1-t(0,3)))*16*an(u*.05);jn(u,f,1.5,"#aff4ff")}}i===40&&(xe.fillStyle="#274868",xe.fillRect(-30,-30,60,60),xe.beginPath(),xe.roundRect(-24,-24,48,48,7),xe.strokeStyle="white",xe.lineWidth=3,xe.setLineDash([27,157]),xe.lineDashOffset=-e*77,xe.stroke()),i===42&&(xe.fillStyle="#25374b",xe.fillRect(-30,24*Ke(e*14+r),60,3)),i===38&&(xe.beginPath(),xe.arc(0,0,e%2*30,0,7),xe.lineWidth=3,xe.strokeStyle="white",xe.stroke()),xe.fillStyle="#12182a18";for(let u=-30;u<31;u+=3)xe.fillRect(u,-44,.6,90);xe.restore()}if(i===18&&jn(160+126*Ke(2*e),120+70*an(3*e),2,"#fff"),i===19&&jn(108+100*Ke(Et(1,e/4)*zn),120-69*Ke(e*1.57),2,"#fff"),i===20&&e<2&&jn(108+10*Ke(e*15),120+20*Ke(8*e),2,"#ff9d55"),i===22&&jn(160+22*Ke(e*4),120+18*Ke(e*8),3,"white"),i===26)for(let r=0;r<6;r++)jn(106+r*22,55+10*Ke(r*3.4),1.7,"white")}function Kd(){let i=document.createElement("canvas"),e=i.getContext("2d"),t=new dt,n=new dt,s=new I,r,a,o,l,c,h=new Float64Array(0);function u(p,g){let _=Et(1.5,1250/on(p,g));r=i.width=Math.round(p*_),a=i.height=Math.round(g*_),o=e.createImageData(r,a),c=new Uint32Array(o.data.buffer),l=new Float32Array(r*a)}function f(p,g){p.updateMatrixWorld(),g.updateMatrixWorld(),n.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),c.fill(0),l.fill(-1e8);let _=new Uint32Array(xe.getImageData(0,0,320,240).data.buffer);p.traverseVisible(d=>{if(!d.isMesh||d.material.map&&d.material.map.image!==bs)return;let E=!!d.material.map,S=d.geometry,M=S.attributes.position.array,F=S.index.array,C=d.material,A=C.color.getHex(),D=A>>16,b=A>>8&255,y=A&255;h.length<M.length&&(h=new Float64Array(M.length)),t.multiplyMatrices(n,d.matrixWorld);for(let T=0;T<M.length;T+=3)s.fromArray(M,T).applyMatrix4(t),h[T]=(1+s.x)*r/2,h[T+1]=(1-s.y)*a/2,h[T+2]=(1-s.z)*1e5;for(let T=0;T<Math.min(F.length,S.drawRange.count);T+=3){let O=3*F[T],z=3*F[T+1],W=3*F[T+2],Z=h[O],G=h[O+1],Q=h[z]-Z,H=h[z+1]-G,te=h[W]-Z,re=h[W+1]-G,me=Q*re-H*te;if(me>=-.03||h[O+2]<=0)continue;let Te=on(0,Math.ceil(Z+Et(0,Q,te))),Xe=Et(r-1,Math.floor(Z+on(0,Q,te))),q=on(0,Math.ceil(G+Et(0,H,re))),ee=Et(a-1,Math.floor(G+on(0,H,re)));if(Te>Xe||q>ee)continue;let ve=h[z+2]-h[O+2],ie=h[W+2]-h[O+2],Ee=(ve*re-ie*H)/me*r*.25/h[O+2],Ue=(ie*Q-ve*te)/me*r*.25/h[O+2],ye=C.emissive?.r?45:0,ke=C.isMeshBasicMaterial?1:.57+.56*on(0,(.72+Ee*.45+Ue*.68)/Math.hypot(1,Ee,Ue)),Ne=28/(1+18*((Ee-.26)**2+(Ue-.44)**2)),Ve=4278190080|Et(255,D*ke+Ne+ye)|Et(255,b*ke+Ne+ye*.5)<<8|Et(255,y*ke+Ne)<<16;for(let P=q;P<=ee;P++)for(let yt=Te;yt<=Xe;yt++){let Ge=((yt-Z)*re-(P-G)*te)/me,qe=((P-G)*Q-(yt-Z)*H)/me;if(Ge<0||qe<0||Ge+qe>1)continue;let Ce=P*r+yt,nt=h[O+2]+Ge*ve+qe*ie;if(!(nt<=l[Ce])&&(l[Ce]=nt,c[Ce]=Ve,E)){let Le=(M[O]+Ge*(M[z]-M[O])+qe*(M[W]-M[O]))/40.8+.5,w=.5-(M[O+1]+Ge*(M[z+1]-M[O+1])+qe*(M[W+1]-M[O+1]))/30.6,v=_[Et(239,w*240|0)*320+Et(319,Le*320|0)];v&16777215&&(c[Ce]=v)}}}}),e.putImageData(o,0,0);let m=p.children.find(d=>d.isMesh&&d.visible&&d.material.map);if(m){s.set(0,0,0).applyMatrix4(n),e.save(),e.globalCompositeOperation="destination-over";let d=a*2.16*100/g.position.length();e.translate((1+s.x)*r/2,(1-s.y)*a/2),e.scale(1,on(.09,g.position.z/g.position.length()*.45)),e.globalAlpha=m.material.opacity,e.drawImage(m.material.map.image,-d,-d,d*2,d*2),e.restore()}}return{domElement:i,setSize:u,setPixelRatio(){},render:f,software:!0}}var Ms=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t},Vt=Il("stage"),ge=Il;async function Qd(){let{shapes:i,items:e,names:t,details:n}=JSON.parse(Pl(Rl(Ms(payload)))),s;try{s=new hr({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{s=Kd()}Vt.appendChild(s.domElement);let r=new Xi,a=new Lt(26,1,1,4e3);if(a.up.set(0,0,1),s.toneMapping=Io,s.toneMappingExposure=1.12,!s.software){let B=new Wi(s),ne=new wr;r.environment=B.fromScene(ne,.045).texture,r.environmentIntensity=.48,ne.dispose(),B.dispose()}function o(B,ne,oe,be,Oe){let Ye=new xr(Oe,be);Ye.position.set(B,ne,oe),r.add(Ye)}o(-3,-4,6,2.1,16770769),o(4,-3,2,1.2,14477567),o(-3,4,3,3.5,16759179),o(2,1,-3,.6,14805754);let l=(...B)=>new I(...B),c={},h=[],u=[],f=new tn;r.add(f);function p(B,ne){let oe=["Smoked glass","Range glass"].includes(ne.n),be=!1,Oe=[14,15,16,17,18].includes(ne.src)||/Rim|Caster|Bearing/.test(ne.n);return be?new mn({color:16774123,toneMapped:!1}):new wn({color:"#"+(oe?"08080c":B),metalness:oe?.36:Oe?.64:.12,roughness:oe?.16:Oe?.29:.43,envMapIntensity:oe?.32:.74,side:jt})}let g,_;e.forEach((B,ne)=>{let oe=new tn,be=new tn,Oe=B.src||B.n;f.add(oe),oe.add(be),h.push(oe);let Ye=B.R;be.applyMatrix4(new dt().set(...Ye[0],B.p[0],...Ye[1],B.p[1],...Ye[2],B.p[2],0,0,0,1)),c[Oe]||(c[Oe]=i[Oe].map(([ct,ht,xt])=>{let bt=new nn,mt=new Float32Array(Ms(ht).buffer);return bt.setAttribute("position",new Ct(mt,3)),bt.setIndex(new Ct(new Uint32Array(Ms(xt).buffer),1)),bt.computeVertexNormals(),[bt,ct]}));for(let[ct,ht]of c[Oe]){let xt=new Qe(ct,p(ht,B));xt.userData.id=ne,be.add(xt),u.push(xt),B.n==="Neck cuff"&&(g=ct,_=ct.attributes.position.array.slice())}ge("part").add(new Option("P"+String(ne).padStart(3,"0")+" \xB7 "+B.n.replace(/([a-z])(-?1)$/,"$1 $2"),ne))});let m=Object.entries(n).map(([B,[ne,oe,be]])=>{let Oe=new nn;Oe.setAttribute("position",new Ct(new Float32Array(Ms(oe).buffer),3)),Oe.setIndex(new Ct(new Uint32Array(Ms(be).buffer),1)),Oe.computeVertexNormals();let Ye=new Qe(Oe,new wn({color:15429679,roughness:.52,side:jt}));return f.add(Ye),[B,Ye]}),d=new ps(bs);d.colorSpace=zt,d.minFilter=en,d.generateMipmaps=!1;let E=new Qe(new mi(40.8,30.6),new mn({map:d,toneMapped:!1,transparent:!0,blending:Ks,depthWrite:!1}));E.rotation.x=zn/2,E.position.set(0,-31.9,104.3),h[e.findIndex(B=>B.n==="Smoked glass")].add(E);let S=document.createElement("canvas");S.width=S.height=256;let M=S.getContext("2d"),F=M.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,"#000f"),F.addColorStop(.52,"#0009"),F.addColorStop(1,"#0000"),M.fillStyle=F,M.fillRect(0,0,256,256);let C=new Qe(new mi(202,156),new mn({map:new ps(S),transparent:!0,depthWrite:!1}));C.position.z=-.3,r.add(C),t.forEach((B,ne)=>ge("scene").add(new Option(B,ne))),ge("scene").value=9;let A=0,D=!1,b=!1,y=!1,T="home",O=!1,z=-1,W=performance.now(),Z=W,G=0,Q=0,H=1,te=-.55,re=.045,me=0,Te=0,Xe=205,q=l(0,0,76),ee=!0,ve=[{title:"Inside VIX",ids:[],note:"Pick an operation or scroll through the build. Ghost fades the shell. Section is an optional manual cut.",view:[-.82,.36,525,0,0,78],move:null,tag:"Exploded",present:[],ref:""},{title:"Drive deck",ids:[52],note:"The two tall columns carry the servo strap. The low bosses take the motor bridges and three cradle screws.",view:[-.6,.94,118,0,0,21],move:null,tag:"Fit",present:[52],ref:"P052"},{title:"Motor inserts",ids:[21],note:"Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.",view:[-.43,.8,32,-29,-10.6,28],move:[0,0,10],tag:"Heat set \xB7 1 / 4",present:[52,21],ref:"P021"},{title:"Motor inserts",ids:[23],note:"Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.",view:[-.43,.8,32,-29,10.6,28],move:[0,0,10],tag:"Heat set \xB7 2 / 4",present:[52,21,23],ref:"P023"},{title:"Motor inserts",ids:[37],note:"Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.",view:[-.43,.8,32,29,-10.6,28],move:[0,0,10],tag:"Heat set \xB7 3 / 4",present:[52,21,23,37],ref:"P037"},{title:"Motor inserts",ids:[39],note:"Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.",view:[-.43,.8,32,29,10.6,28],move:[0,0,10],tag:"Heat set \xB7 4 / 4",present:[52,21,23,37,39],ref:"P039"},{title:"Motor insert",ids:[115],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,-20.5,-10.6,28],present:[52,21,23,37,39,115],ref:"P115"},{title:"Motor insert",ids:[117],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,-20.5,10.6,28],present:[52,21,23,37,39,115,117],ref:"P117"},{title:"Motor insert",ids:[119],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[.48,1.06,42,20.5,-10.6,28],present:[52,21,23,37,39,115,117,119],ref:"P119"},{title:"Motor insert",ids:[121],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[.48,1.06,42,20.5,10.6,28],present:[52,21,23,37,39,115,117,119,121],ref:"P121"},{title:"Cradle insert",ids:[123],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,0,-10.3,29.275],present:[52,21,23,37,39,115,117,119,121,123],ref:"P123"},{title:"Cradle insert",ids:[125],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,0,10.299999999999999,29.275],present:[52,21,23,37,39,115,117,119,121,123,125],ref:"P125"},{title:"Cradle insert",ids:[127],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,-7.699999999999999,-10.25,29.275],present:[52,21,23,37,39,115,117,119,121,123,125,127],ref:"P127"},{title:"Strap insert",ids:[129],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,-14,-9.55,53.975],present:[52,21,23,37,39,115,117,119,121,123,125,127,129],ref:"P129"},{title:"Strap insert",ids:[131],tag:"Heat set",note:"Press the M2 insert straight into this boss. Let it cool before loading the thread.",move:[0,0,10],view:[-.5,1.06,42,-14,9.549999999999999,53.975],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131],ref:"P131"},{title:"Floor inserts",ids:[42],note:"Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.",view:[-.38,-.81,32,-28,19,6],move:[-0,-0,-10],tag:"Heat set \xB7 1 / 4",present:[52,21,23,37,39,42,115,117,119,121,123,125,127,129,131],ref:"P042"},{title:"Floor inserts",ids:[44],note:"Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.",view:[-.38,-.81,32,28,19,6],move:[-0,-0,-10],tag:"Heat set \xB7 2 / 4",present:[52,21,23,37,39,42,44,115,117,119,121,123,125,127,129,131],ref:"P044"},{title:"Floor inserts",ids:[46],note:"Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.",view:[-.38,-.81,32,-7,-9,6],move:[-0,-0,-10],tag:"Heat set \xB7 3 / 4",present:[52,21,23,37,39,42,44,46,115,117,119,121,123,125,127,129,131],ref:"P046"},{title:"Floor inserts",ids:[48],note:"Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.",view:[-.38,-.81,32,7,-9,6],move:[-0,-0,-10],tag:"Heat set \xB7 4 / 4",present:[52,21,23,37,39,42,44,46,48,115,117,119,121,123,125,127,129,131],ref:"P048"},{title:"Left gearmotor",ids:[19],note:"Lower the N20 between the rails with its shaft pointing out. Keep the encoder clear of the centre posts.",view:[-.36,.85,84,-23.25,4.25,22],move:[0,0,18],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,115,117,119,121,123,125,127,129,131],ref:"P019"},{title:"Left bridge",ids:[24],note:"Locate the fork over the outer gearbox plate. The longer bridge also bears over the motor can. Check the gears turn freely.",view:[-.91,.55,60,-26.35,0,26],move:[0,0,18],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,115,117,119,121,123,125,127,129,131],ref:"P024"},{title:"Left clamp",ids:[20],note:"Start the gearbox-side M2 \xD7 6. Leave it loose until the other three screws engage.",view:[-.55,.6,32,-29,-10.6,27.85],move:[0,0,12],tag:"Drive \xB7 1 / 2",present:[52,21,23,37,39,42,44,46,48,19,24,20,115,117,119,121,123,125,127,129,131],ref:"P020"},{title:"Left clamp",ids:[22],note:"Start the gearbox-side M2 \xD7 6. Leave it loose until the other three screws engage.",view:[-.55,.6,32,-29,10.6,27.85],move:[0,0,12],tag:"Drive \xB7 2 / 2",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,115,117,119,121,123,125,127,129,131],ref:"P022"},{title:"Motor screw",ids:[116],tag:"Drive",note:"Start the M2 \xD7 6 by hand. Seat the opposing screws in stages and check that the can stays still.",move:[0,0,12],view:[-.5,1.06,42,-20.5,-10.6,27.85],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116],ref:"P116"},{title:"Motor screw",ids:[118],tag:"Drive",note:"Start the M2 \xD7 6 by hand. Seat the opposing screws in stages and check that the can stays still.",move:[0,0,12],view:[-.5,1.06,42,-20.5,10.6,27.85],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118],ref:"P118"},{title:"Right gearmotor",ids:[35],note:"Lower the N20 between the rails with its shaft pointing out. Keep the encoder clear of the centre posts.",view:[.36,.85,84,23.25,4.25,22],move:[0,0,18],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,115,116,117,118,119,121,123,125,127,129,131],ref:"P035"},{title:"Right bridge",ids:[40],note:"Locate the fork over the outer gearbox plate. The longer bridge also bears over the motor can. Check the gears turn freely.",view:[.91,.55,60,26.35,0,26],move:[0,0,18],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,115,116,117,118,119,121,123,125,127,129,131],ref:"P040"},{title:"Right clamp",ids:[36],note:"Start the gearbox-side M2 \xD7 6. Leave it loose until the other three screws engage.",view:[.55,.6,32,29,-10.6,27.85],move:[0,0,12],tag:"Drive \xB7 1 / 2",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,115,116,117,118,119,121,123,125,127,129,131],ref:"P036"},{title:"Right clamp",ids:[38],note:"Start the gearbox-side M2 \xD7 6. Leave it loose until the other three screws engage.",view:[.55,.6,32,29,10.6,27.85],move:[0,0,12],tag:"Drive \xB7 2 / 2",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,115,116,117,118,119,121,123,125,127,129,131],ref:"P038"},{title:"Motor screw",ids:[120],tag:"Drive",note:"Start the M2 \xD7 6 by hand. Seat the opposing screws in stages and check that the can stays still.",move:[0,0,12],view:[.48,1.06,42,20.5,-10.6,27.85],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120],ref:"P120"},{title:"Motor screw",ids:[122],tag:"Drive",note:"Start the M2 \xD7 6 by hand. Seat the opposing screws in stages and check that the can stays still.",move:[0,0,12],view:[.48,1.06,42,20.5,10.6,27.85],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122],ref:"P122"},{title:"Three-point cradle",ids:[114],tag:"Revised tray",note:"Lower the cradle between the tall columns. Register all three clearance holes with the low bosses.",view:[.63,.88,71,-4,0,31],move:[0,0,14],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,115,116,117,118,119,120,121,122,123,125,127,129,131],ref:"P114"},{title:"Cradle screw",ids:[124],tag:"Drive",note:"Run the M2 \xD7 6 through the cradle foot into the deck insert. Check all three feet for rocking.",move:[0,0,12],view:[-.5,1.06,42,0,-10.3,29.125],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122,114,124],ref:"P124"},{title:"Cradle screw",ids:[126],tag:"Drive",note:"Run the M2 \xD7 6 through the cradle foot into the deck insert. Check all three feet for rocking.",move:[0,0,12],view:[-.5,1.06,42,0,10.299999999999999,29.125],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122,114,124,126],ref:"P126"},{title:"Cradle screw",ids:[128],tag:"Drive",note:"Run the M2 \xD7 6 through the cradle foot into the deck insert. Check all three feet for rocking.",move:[0,0,12],view:[-.5,1.06,42,-7.699999999999999,-10.25,29.125],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122,114,124,126,128],ref:"P128"},{title:"Pan servo",ids:[64],note:"Lower the MG90S into the pocket with its spline on the pan axis. The raised edges locate the case. The strap goes on next.",view:[.65,.35,92,-5,0,43],move:[0,0,18],tag:"Servo fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,131],ref:"P064"},{title:"Pan hold-down",ids:[112],tag:"Servo fit",view:[-.51,.58,69,-11,0,51],move:[0,0,16],note:"Set the strap across the case shoulder. Its centre pad contacts the case and both ends seat on deck columns.",present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122,114,124,126,128,64,112],ref:"P112"},{title:"Strap screw",ids:[130],tag:"Drive",note:"Tighten the M2 \xD7 6 in alternating passes. Stop if the servo case flexes or the output binds.",move:[0,0,12],view:[-.5,1.06,42,-14,-9.55,53.825],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122,114,124,126,128,64,112,130],ref:"P130"},{title:"Strap screw",ids:[132],tag:"Drive",note:"Tighten the M2 \xD7 6 in alternating passes. Stop if the servo case flexes or the output binds.",move:[0,0,12],view:[-.5,1.06,42,-14,9.549999999999999,53.825],present:[52,21,23,37,39,115,117,119,121,123,125,127,129,131,42,44,46,48,19,24,20,22,116,118,35,40,36,38,120,122,114,124,126,128,64,112,130,132],ref:"P132"},{title:"Battery cradle",ids:[55,113],note:"Lower the empty holder onto the two ribs. The fences set its lateral position. Align the two diagonal holes.",view:[.65,.61,112,24,0,36],move:[0,0,18],tag:"Open fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132],blocked:[113],post:!0,ref:"P055 \xB7 P113",local:[55,54,113,173,174,52],base:52,features:[]},{title:"Holder screw",ids:[173],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173],note:"Fit the M2 \xD7 6 into the rib before inserting the cell. Check that the head clears the cell jacket.",move:[0,0,10],view:[.44,1,54,17.5,-22,34.65],tag:"Drive",local:[55,54,113,173,174,52],base:52,features:[],ref:"P173"},{title:"Holder screw",ids:[174],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174],note:"Fit the M2 \xD7 6 into the rib before inserting the cell. Check that the head clears the cell jacket.",move:[0,0,10],view:[.44,1,54,30.5,22,34.65],tag:"Drive",local:[55,54,113,173,174,52],base:52,features:[],ref:"P174"},{title:"Cell fit",ids:[54],note:"Dummy cell only. Confirm terminal clearance and add a cell latch before powered tests.",view:[.7,.58,106,24,0,46],move:[0,0,18],tag:"Open fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174],ref:"P054",local:[55,54,113,173,174,52],base:52,features:[]},{title:"Front caster",ids:[15],note:"Locate the flange on the two short pins. The two blind holes stop inside the caster. Clamp the outer ears next.",view:[-.61,-.71,51,0,-22,7.79],move:[0,0,-16],tag:"Review",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174],ref:"P015",local:[15,169,170,165,166,52],base:52,features:["52_0","52_1"]},{title:"Caster keeper",ids:[169],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174,169],note:"Hook the toe under the flange. Seat the upright against the underside of the deck.",move:[0,0,-10],view:[.45,-.48,58,-10.780000000000001,-22,9.8085],tag:"Locate",local:[15,169,170,165,166,52],base:52,features:["52_0","52_1"],ref:"P169"},{title:"Keeper screw",ids:[165],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174,169,165],note:"Drive the M1.6 \xD7 12 through the keeper into the deck. Check that the ball rolls freely.",move:[-0,-0,-10],view:[.63,-.72,58,-12.100000000000001,-22,11.032],tag:"Drive",local:[15,169,170,165,166,52],base:52,features:["52_0","52_1"],ref:"P165"},{title:"Caster keeper",ids:[170],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174,169,165,170],note:"Hook the toe under the flange. Seat the upright against the underside of the deck.",move:[0,0,-10],view:[.45,-.48,58,10.780000000000001,-22,9.8085],tag:"Locate",local:[15,169,170,165,166,52],base:52,features:["52_0","52_1"],ref:"P170"},{title:"Keeper screw",ids:[166],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,173,174,169,165,170,166],note:"Drive the M1.6 \xD7 12 through the keeper into the deck. Check that the ball rolls freely.",move:[-0,-0,-10],view:[.63,-.72,58,12.100000000000001,-22,11.032],tag:"Drive",local:[15,169,170,165,166,52],base:52,features:["52_0","52_1"],ref:"P166"},{title:"Rear caster",ids:[31],note:"Repeat at the rear. Check that the ball touches the desk with both tyres under load.",view:[-.61,-.71,51,0,22,7.79],move:[0,0,-16],tag:"Review",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,165,166,169,170,173,174],ref:"P031",local:[31,171,172,167,168,52],base:52,features:["52_2","52_3"]},{title:"Caster keeper",ids:[171],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,165,166,169,170,173,174,171],note:"Hook the toe under the flange. Seat the upright against the underside of the deck.",move:[0,0,-10],view:[.45,-.48,58,-10.780000000000001,22,9.8085],tag:"Locate",local:[31,171,172,167,168,52],base:52,features:["52_2","52_3"],ref:"P171"},{title:"Keeper screw",ids:[167],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,165,166,169,170,173,174,171,167],note:"Drive the M1.6 \xD7 12 through the keeper into the deck. Check that the ball rolls freely.",move:[-0,-0,-10],view:[.63,-.72,58,-12.100000000000001,22,11.032],tag:"Drive",local:[31,171,172,167,168,52],base:52,features:["52_2","52_3"],ref:"P167"},{title:"Caster keeper",ids:[172],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,165,166,169,170,173,174,171,167,172],note:"Hook the toe under the flange. Seat the upright against the underside of the deck.",move:[0,0,-10],view:[.45,-.48,58,10.780000000000001,22,9.8085],tag:"Locate",local:[31,171,172,167,168,52],base:52,features:["52_2","52_3"],ref:"P172"},{title:"Keeper screw",ids:[168],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,165,166,169,170,173,174,171,167,172,168],note:"Drive the M1.6 \xD7 12 through the keeper into the deck. Check that the ball rolls freely.",move:[-0,-0,-10],view:[.63,-.72,58,12.100000000000001,22,11.032],tag:"Drive",local:[31,171,172,167,168,52],base:52,features:["52_2","52_3"],ref:"P168"},{title:"Upper body",ids:[53],note:"Switch to the orange shell. Look up through its open base at the deck bosses and board ledges.",view:[.59,-.78,155,0,0,36],move:null,tag:"New station",present:[53],ref:"P053"},{title:"Deck inserts",ids:[2],note:"Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.",view:[-.35,-.73,39,-30,-33,18.16],move:[-0,-0,-10],tag:"Heat set \xB7 1 / 4",present:[53,2],ref:"P002"},{title:"Deck inserts",ids:[4],note:"Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.",view:[-.35,-.73,39,-30,33,18.16],move:[-0,-0,-10],tag:"Heat set \xB7 2 / 4",present:[53,2,4],ref:"P004"},{title:"Deck inserts",ids:[6],note:"Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.",view:[-.35,-.73,39,8,35,18.16],move:[-0,-0,-10],tag:"Heat set \xB7 3 / 4",present:[53,2,4,6],ref:"P006"},{title:"Deck inserts",ids:[8],note:"Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.",view:[-.35,-.73,39,8,-35,18.16],move:[-0,-0,-10],tag:"Heat set \xB7 4 / 4",present:[53,2,4,6,8],ref:"P008"},{title:"Motion sensor",ids:[59,99],note:"Align the two 3 mm holes with the cylindrical bosses. Keep the connector clear.",view:[.48,.91,65,-4,24,55],move:[0,0,2],tag:"Seat detail",present:[53,2,4,6,8,59,99],ref:"P059 \xB7 P099",local:[59,99,135,151,152,53],base:53,features:["53_4","53_5"]},{title:"IMU screw",ids:[151],present:[53,2,4,6,8,59,99,151],note:"Seat an M2 \xD7 5 at the boss. Check bearing area around the hole and clearance to nearby pads.",move:[0,0,10],view:[.4,.85,44,-11.620000000000001,28.2,54.075],tag:"Drive",local:[59,99,135,151,152,53],base:53,features:["53_4","53_5"],ref:"P151"},{title:"IMU screw",ids:[152],present:[53,2,4,6,8,59,99,151,152],note:"Seat an M2 \xD7 5 at the boss. Check bearing area around the hole and clearance to nearby pads.",move:[0,0,10],view:[.4,.85,44,3.62,28.2,54.075],tag:"Drive",local:[59,99,135,151,152,53],base:53,features:["53_4","53_5"],ref:"P152"},{ids:[135],ref:"P135",present:[53,2,4,6,8,59,99,135,151,152],move:null,view:[-.68,.43,55,-4,23,56.3],tag:"Bond proposal",title:"Retain MPU6050",note:"These insulating edge tabs are optional. The two screws carry the retention load.",local:[59,99,135,151,152,53],base:53,features:["53_4","53_5"]},{title:"Charge controller",ids:[60],note:"The end stops react plug force. The four lips capture the PCB edges. USB access still requires a removable rear opening.",view:[.7,.91,86,-2,23,42],move:null,tag:"Fit review",present:[53,2,4,6,8,59,60,99,135,151,152],blocked:[53],ref:"P060",local:[60,136,53],base:53,features:["53_0","53_1","53_2","53_3"]},{ids:[136],ref:"P136",present:[53,2,4,6,8,59,60,99,135,136,151,152],move:null,view:[-.68,.43,58.6,-2,22.75,42.27],tag:"Bond proposal",title:"Retain TP4056",note:"Optional insulation wraps. Confirm that no tab covers the components beside the socket.",local:[60,136,53],base:53,features:["53_0","53_1","53_2","53_3"]},{title:"Auxiliary controller",ids:[56,98],note:"Seat the RP2040 Zero on the two proposed lower spacers. Check header and plug access.",view:[-.68,.43,90,-5,25,29.9],move:[0,0,3],tag:"Seat detail",present:[53,2,4,6,8,59,60,56,98,99,135,136,151,152],ref:"P056 \xB7 P098",local:[56,98,137,53],base:53,features:[]},{ids:[137],ref:"P137",present:[53,2,4,6,8,59,60,56,98,99,135,136,137,151,152],move:null,view:[-.68,.43,55,-5,25,29.9],tag:"Bond proposal",title:"Retain RP2040",note:"Bond the four insulating tabs over clear PCB edges and under the rails. Verify the solder keep-outs and access before curing.",local:[56,98,137,53],base:53,features:[]},{title:"Upper converter",ids:[50,97],note:"Support both short edges on insulating spacers. Confirm adjustment access before installing the second board.",view:[.68,.43,90,-26.5,0,45.8],move:[0,0,5],tag:"Seat detail",present:[53,2,4,6,8,59,60,56,50,97,98,99,135,136,137,151,152],ref:"P050 \xB7 P097",local:[50,97,138,53],base:53,features:[]},{ids:[138],ref:"P138",present:[53,2,4,6,8,59,60,56,50,97,98,99,135,136,137,138,151,152],move:null,view:[.68,.43,73.4,-26.5,0,45.8],tag:"Access review",title:"Retain MT3608",note:"Wrap the end ledges and board edges together. The integral shelves obstruct access. Verify a removable cassette before building.",local:[50,97,138,53],base:53,features:[]},{title:"Lower converter",ids:[49,96],note:"Only the last 0.46 mm is shown. The upper converter blocks a top-down installation. Use a removable rail for access.",view:[.68,.43,90,-26.5,0,38.55],move:[0,0,.46],tag:"Seat detail",present:[53,2,4,6,8,59,60,56,50,49,96,97,98,99,135,136,137,138,151,152],ref:"P049 \xB7 P096",local:[49,96,139,53],base:53,features:[]},{ids:[139],ref:"P139",present:[53,2,4,6,8,59,60,56,50,49,96,97,98,99,135,136,137,138,139,151,152],move:null,view:[.68,.43,73.4,-26.5,0,38.55],tag:"Access review",title:"Retain MT3608",note:"Wrap the end ledges and board edges together. The integral shelves obstruct access. Verify a removable cassette before building.",local:[49,96,139,53],base:53,features:[]},{title:"Power switch",ids:[61],note:"No switch latch is modelled. A removable rear panel must retain the switch and clear the converter.",view:[-.68,.43,90,-23,31.5,47],move:null,tag:"Open fit",present:[53,2,4,6,8,59,60,56,50,49,61,96,97,98,99,135,136,137,138,139,151,152],blocked:[50,53,97],ref:"P061",local:[61,53],base:53,features:[]},{title:"Range sensor",ids:[62,63],note:"The range board needs a bracket at both ends. Front wall interference remains open. Keep the optical path clear.",view:[-.68,.43,90,0,-31,43.5],move:null,tag:"Open fit",present:[53,2,4,6,8,59,60,56,50,49,61,62,63,96,97,98,99,135,136,137,138,139,151,152],blocked:[53],ref:"P062 \xB7 P063",local:[62,63,53],base:53,features:[]},{title:"Range window",ids:[0],note:"The optical window has a line-to-line fit. Verify a perimeter clearance and the sensor response before bonding.",view:[-.52,.82,54,0,-36.7,42],move:null,tag:"Fit review",present:[53,2,4,6,8,59,60,56,50,49,61,62,63,0,96,97,98,99,135,136,137,138,139,151,152],ref:"P000"},{title:"Motor driver",ids:[57,58],note:"Seat the DRV8833 on the front rails. Route motor leads away from the gearboxes. The chip belongs to the board.",view:[-.68,.43,90,-5,-24,30],move:[0,0,5],tag:"Seat detail",present:[53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,96,97,98,99,135,136,137,138,139,151,152],ref:"P057 \xB7 P058",local:[57,58,140,53],base:53,features:[]},{ids:[140],ref:"P140",present:[53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,96,97,98,99,135,136,137,138,139,140,151,152],move:null,view:[-.68,.43,55,-5,-24,30],tag:"Bond proposal",title:"Retain DRV8833",note:"Bond the four insulating tabs over clear PCB edges and under the rails. Verify the solder keep-outs and access before curing.",local:[57,58,140,53],base:53,features:[]},{title:"Deck alignment",ids:[],note:"Compare shaft slots, servo spline and deck bosses before joining the two subassemblies. Check the wire route separately.",view:[-.83,.22,166,0,0,35],move:null,tag:"Join check",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,96,97,98,99,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,165,166,167,168,169,170,171,172,173,174],ref:""},{title:"Deck screws",ids:[1],note:"Feed an M3 \xD7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.",view:[-.45,-.8,39,-30,-33,16.91],move:[-0,-0,-12],tag:"Drive \xB7 1 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,96,97,98,99,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,165,166,167,168,169,170,171,172,173,174],ref:"P001"},{title:"Deck screws",ids:[5],note:"Feed an M3 \xD7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.",view:[-.45,-.8,39,8,35,16.91],move:[-0,-0,-12],tag:"Drive \xB7 2 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,96,97,98,99,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,165,166,167,168,169,170,171,172,173,174],ref:"P005"},{title:"Deck screws",ids:[3],note:"Feed an M3 \xD7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.",view:[-.45,-.8,39,-30,33,16.91],move:[-0,-0,-12],tag:"Drive \xB7 3 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,96,97,98,99,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,165,166,167,168,169,170,171,172,173,174],ref:"P003"},{title:"Deck screws",ids:[7],note:"Feed an M3 \xD7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.",view:[-.45,-.8,39,8,-35,16.91],move:[-0,-0,-12],tag:"Drive \xB7 4 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,96,97,98,99,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,165,166,167,168,169,170,171,172,173,174],ref:"P007"},{title:"Lower shell",ids:[51],note:"Start a separate floor assembly. Turn the sensor channels upward. Keep the caster windows clear.",view:[-.81,1.04,139,0,0,7],move:null,tag:"New station",present:[51],ref:"P051"},{title:"Optical baffle",ids:[17,101],note:"Offer the plate from below. Seat its mounting ears in the floor recesses. Both optical openings must remain clear.",view:[-.51,-.83,74,-20,-14,5],move:[0,0,-10],tag:"Fit",present:[51,17,101],blocked:[101],post:!0,ref:"P017 \xB7 P101",local:[16,17,100,101,153,154,155,156,51],base:51,features:["51_1","51_3"]},{title:"Baffle screw",ids:[155],present:[51,17,101,155],note:"Fasten the underside ear with an M1.6 \xD7 4. Confirm the head clears the desk.",move:[-0,-0,-10],view:[.58,-1,44,-28.15,-33,5.5],tag:"Drive",local:[16,17,100,101,153,154,155,156,51],base:51,features:["51_1","51_3"],ref:"P155"},{title:"Baffle screw",ids:[156],present:[51,17,101,155,156],note:"Fasten the underside ear with an M1.6 \xD7 4. Confirm the head clears the desk.",move:[-0,-0,-10],view:[.58,-1,44,-12.75,-2,5.5],tag:"Drive",local:[16,17,100,101,153,154,155,156,51],base:51,features:["51_1","51_3"],ref:"P156"},{title:"Edge sensor",ids:[16,100],note:"Lower the sensor over the two locating shoulders. The optics face through the plate. Check the clearance at both apertures.",view:[-.46,1,77,-20,-14,9],move:[0,0,10],tag:"Fit",present:[51,16,100,17,101,155,156],blocked:[100],post:!0,ref:"P016 \xB7 P100",local:[16,17,100,101,153,154,155,156,51],base:51,features:["51_1","51_3"]},{title:"Sensor screw",ids:[153],present:[51,16,100,17,101,155,156,153],note:"Fit the M2 \xD7 5 into the shoulder boss. Avoid bending the PCB.",move:[0,0,10],view:[.58,1,44,-20.450000000000003,-32.5,9.475000000000001],tag:"Drive",local:[16,17,100,101,153,154,155,156,51],base:51,features:["51_1","51_3"],ref:"P153"},{title:"Sensor screw",ids:[154],present:[51,16,100,17,101,155,156,153,154],note:"Fit the M2 \xD7 5 into the shoulder boss. Avoid bending the PCB.",move:[0,0,10],view:[.58,1,44,-20.450000000000003,-21.5,9.475000000000001],tag:"Drive",local:[16,17,100,101,153,154,155,156,51],base:51,features:["51_1","51_3"],ref:"P154"},{title:"Optical baffle",ids:[33,103],note:"Offer the plate from below. Seat its mounting ears in the floor recesses. Both optical openings must remain clear.",view:[.51,-.83,74,20,-14,5],move:[0,0,-10],tag:"Fit",present:[51,16,17,33,100,101,103,153,154,155,156],blocked:[103],post:!0,ref:"P033 \xB7 P103",local:[32,33,102,103,157,158,159,160,51],base:51,features:["51_0","51_2"]},{title:"Baffle screw",ids:[159],present:[51,16,17,33,100,101,103,153,154,155,156,159],note:"Fasten the underside ear with an M1.6 \xD7 4. Confirm the head clears the desk.",move:[-0,-0,-10],view:[.58,-1,44,12.75,-33,5.5],tag:"Drive",local:[32,33,102,103,157,158,159,160,51],base:51,features:["51_0","51_2"],ref:"P159"},{title:"Baffle screw",ids:[160],present:[51,16,17,33,100,101,103,153,154,155,156,159,160],note:"Fasten the underside ear with an M1.6 \xD7 4. Confirm the head clears the desk.",move:[-0,-0,-10],view:[.58,-1,44,28.15,-2,5.5],tag:"Drive",local:[32,33,102,103,157,158,159,160,51],base:51,features:["51_0","51_2"],ref:"P160"},{title:"Edge sensor",ids:[32,102],note:"Lower the sensor over the two locating shoulders. The optics face through the plate. Check the clearance at both apertures.",view:[.46,1,77,20,-14,9],move:[0,0,10],tag:"Fit",present:[51,16,17,32,100,101,102,33,103,153,154,155,156,159,160],blocked:[102],post:!0,ref:"P032 \xB7 P102",local:[32,33,102,103,157,158,159,160,51],base:51,features:["51_0","51_2"]},{title:"Sensor screw",ids:[157],present:[51,16,17,32,100,101,102,33,103,153,154,155,156,159,160,157],note:"Fit the M2 \xD7 5 into the shoulder boss. Avoid bending the PCB.",move:[0,0,10],view:[.58,1,44,20.450000000000003,-32.5,9.475000000000001],tag:"Drive",local:[32,33,102,103,157,158,159,160,51],base:51,features:["51_0","51_2"],ref:"P157"},{title:"Sensor screw",ids:[158],present:[51,16,17,32,100,101,102,33,103,153,154,155,156,159,160,157,158],note:"Fit the M2 \xD7 5 into the shoulder boss. Avoid bending the PCB.",move:[0,0,10],view:[.58,1,44,20.450000000000003,-21.5,9.475000000000001],tag:"Drive",local:[32,33,102,103,157,158,159,160,51],base:51,features:["51_0","51_2"],ref:"P158"},{title:"Floor alignment",ids:[],note:"Inspect both caster openings and the edge sensors from below. Verify both balls meet the desk under load.",view:[-.77,-.75,155,0,0,12],move:null,tag:"Join check",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:""},{title:"Floor screws",ids:[41],note:"Pass the M2 \xD7 6 through the floor into the tray insert. Confirm that neither board is pinched.",view:[-.42,-.69,32,-28,19,6.15],move:[-0,-0,-12],tag:"Drive \xB7 1 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P041"},{title:"Floor screws",ids:[47],note:"Pass the M2 \xD7 6 through the floor into the tray insert. Confirm that neither board is pinched.",view:[-.42,-.69,32,7,-9,6.15],move:[-0,-0,-12],tag:"Drive \xB7 2 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P047"},{title:"Floor screws",ids:[43],note:"Pass the M2 \xD7 6 through the floor into the tray insert. Confirm that neither board is pinched.",view:[-.42,-.69,32,28,19,6.15],move:[-0,-0,-12],tag:"Drive \xB7 3 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P043"},{title:"Floor screws",ids:[45],note:"Pass the M2 \xD7 6 through the floor into the tray insert. Confirm that neither board is pinched.",view:[-.42,-.69,32,-7,-9,6.15],move:[-0,-0,-12],tag:"Drive \xB7 4 / 4",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P045"},{title:"Left axle seal",ids:[18],note:"Locate the seal on the arch wall. Keep it off the rotating shaft.",view:[-1.13,.32,77,-44,0,22],move:[-15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P018"},{title:"Left drive hub",ids:[10],note:"Align the D bore with the shaft flat. Slide to the wheel datum. Nominal engagement is 4.15 mm. Check the arch gap.",view:[-1.13,.32,77,-44,0,22],move:[-15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P010"},{ids:[133],ref:"P133",present:[10,19,133],move:[0,0,-20],view:[-.31,-.2,60,-41.25,0,15],tag:"Hub section",title:"Lock the left hub",note:"Hub shown cut away. Turn the access hole downward before locking. Thread an M3 \xD7 5 flat point onto the shaft flat. Check pull-off and free rotation."},{title:"Left tyre",ids:[9],note:"Stretch the elastic tyre over the bare outer edge. Seat its moulded rib in the groove. Test for slip under reversing load.",view:[-1.13,.32,77,-44,0,22],move:null,tag:"Custom tyre",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],blocked:[10],ref:"P009"},{title:"Cap adhesive",ids:[11],note:"Locate the annular adhesive film on the hub face. Keep it off the tyre. The trim is now integral to the cap.",view:[-1.13,.32,77,-44,0,22],move:[-15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P011"},{title:"Left wheel cover",ids:[12,13,14],note:"Align the cap recess to the film and press on the hub face. Verify bond strength and clearance. The two index marks are printed.",view:[-1.13,.32,77,-44,0,22],move:[-15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P012 \xB7 P013 \xB7 P014"},{title:"Right axle seal",ids:[34],note:"Locate the seal on the arch wall. Keep it off the rotating shaft.",view:[1.13,.32,77,44,0,22],move:[15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P034"},{title:"Right drive hub",ids:[26],note:"Align the D bore with the shaft flat. Slide to the wheel datum. Nominal engagement is 4.15 mm. Check the arch gap.",view:[1.13,.32,77,44,0,22],move:[15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P026"},{ids:[134],ref:"P134",present:[26,35,134],move:[0,0,20],view:[.31,.2,60,41.25,0,29],tag:"Hub section",title:"Lock the right hub",note:"Hub shown cut away. Turn the access hole downward before locking. Thread an M3 \xD7 5 flat point onto the shaft flat. Check pull-off and free rotation."},{title:"Right tyre",ids:[25],note:"Stretch the elastic tyre over the bare outer edge. Seat its moulded rib in the groove. Test for slip under reversing load.",view:[1.13,.32,77,44,0,22],move:null,tag:"Custom tyre",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],blocked:[26],ref:"P025"},{title:"Cap adhesive",ids:[27],note:"Locate the annular adhesive film on the hub face. Keep it off the tyre. The trim is now integral to the cap.",view:[1.13,.32,77,44,0,22],move:[15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P027"},{title:"Right wheel cover",ids:[28,29,30],note:"Align the cap recess to the film and press on the hub face. Verify bond strength and clearance. The two index marks are printed.",view:[1.13,.32,77,44,0,22],move:[15,0,0],tag:"Fit",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P028 \xB7 P029 \xB7 P030"},{title:"Turntable",ids:[67],note:"Inspect the annular seat. This outer trim does not carry the head load. Verify retention separately.",view:[-.58,.5,107,0,0,70],move:[0,0,18],tag:"Joint review",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P067"},{title:"Bearing rim",ids:[68],note:"The thin ring defines the lower cuff interface. A bonded or keyed connection still needs validation.",view:[-.58,.5,107,0,0,70],move:[0,0,18],tag:"Joint review",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P068"},{title:"Pan horn",ids:[65],note:"Bench subassembly. Confirm the actual spline profile before using this proposed horn. Its two arms support the carrier.",view:[.62,-.52,85,0,0,64],move:null,tag:"Joint review",present:[65],ref:"P065",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[]},{title:"Pivot carrier",ids:[66],note:"Locate the two pads against the arms at 10.25 mm either side of centre. Fit both screws from below.",view:[.55,.43,94,0,0,73],move:[0,0,9],tag:"Joint review",present:[65,66],ref:"P066",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[]},{title:"Horn to carrier",ids:[143],present:[65,66,143],note:"Pass an M1.2 \xD7 5 through the 1.3 mm arm hole into the carrier pad. Keep the central bore clear.",move:[-0,-0,-10],view:[.47,-.88,47,-10.25,0,65.67500000000001],tag:"Drive",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[],ref:"P143"},{title:"Horn to carrier",ids:[144],present:[65,66,143,144],note:"Pass an M1.2 \xD7 5 through the 1.3 mm arm hole into the carrier pad. Keep the central bore clear.",move:[-0,-0,-10],view:[.47,-.88,47,10.25,0,65.67500000000001],tag:"Drive",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[],ref:"P144"},{title:"Pan centre lock",ids:[145],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,65,66,143,144,145],note:"Seat the subassembly on the centred servo first. Check the original servo screw against this reference envelope.",move:[0,0,10],view:[.55,1.2,69,0,0,72],tag:"Drive",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[],ref:"P145"},{title:"Neck cuff",ids:[69],note:"The boot covers the mechanism. Its lip retention and flex through full travel still need a prototype.",view:[-.58,.5,107,0,0,70],move:[0,0,18],tag:"Joint review",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,65,66,69,96,97,98,99,100,101,102,103,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,143,144,145,151,152,153,154,155,156,157,158,159,160,165,166,167,168,169,170,171,172,173,174],ref:"P069"},{title:"Head tub",ids:[91],note:"Set the face opening toward you. Check the lower neck slot, side guides and four insert bosses.",view:[-.4,.25,144,0,0,112],move:null,tag:"New station",present:[91],ref:"P091"},{title:"Display inserts",ids:[71],note:"Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.",view:[-.54,.21,32,-37,-26.3,89],move:[-0,-10,-0],tag:"Heat set \xB7 1 / 4",present:[91,71],ref:"P071"},{title:"Display inserts",ids:[73],note:"Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.",view:[-.54,.21,32,37,-26.3,89],move:[-0,-10,-0],tag:"Heat set \xB7 2 / 4",present:[91,71,73],ref:"P073"},{title:"Display inserts",ids:[75],note:"Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.",view:[-.54,.21,32,-34,-26.3,113],move:[-0,-10,-0],tag:"Heat set \xB7 3 / 4",present:[91,71,73,75],ref:"P075"},{title:"Display inserts",ids:[77],note:"Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.",view:[-.54,.21,32,34,-26.3,113],move:[-0,-10,-0],tag:"Heat set \xB7 4 / 4",present:[91,71,73,75,77],ref:"P077"},{title:"Speaker",ids:[80,111],note:"The circular seat locates the rim. Two opposing hooks reach behind its edge. Keep the cone and grille clear.",view:[.46,.28,81,-20,17,102],move:[0,-8,0],tag:"Open fit",present:[91,71,73,75,77,80,111],ref:"P080 \xB7 P111",local:[80,111,91],base:91,features:["91_17","91_18"]},{title:"Audio amplifier",ids:[89,104],note:"Fit the MAX98357A to the two proposed rear standoffs. Check terminal clearance.",view:[-.45,.17,64,23.97,16,118],move:[0,-20,0],tag:"Head section",present:[91,71,73,75,77,80,89,104,111],ref:"P089 \xB7 P104",local:[89,104,141,91],base:91,features:[]},{ids:[141],ref:"P141",present:[91,71,73,75,77,80,89,104,111,141],move:null,view:[-.45,.17,55,23.97,16,118],tag:"Bond proposal",title:"Retain MAX98357A",note:"Bond four insulating tabs around the board edges and onto the housing. Keep terminals clear. Check adhesion on a sample first.",local:[89,104,141,91],base:91,features:[]},{title:"Left microphone",ids:[78,106],note:"Seat the microphone at the roof port. The two hooks capture its outer edges. Leave the central acoustic path open.",view:[-.58,-.62,53,-30,13,139],move:[0,0,-9],tag:"Head section",present:[91,71,73,75,77,80,89,78,104,106,111,141],blocked:[106],post:!0,ref:"P078 \xB7 P106",local:[78,106,91],base:91,features:["91_7","91_9"]},{title:"Right microphone",ids:[79,107],note:"Repeat on the opposite side. Verify that the pins and acoustic opening clear the retainers.",view:[.58,-.62,53,30,13,139],move:[0,0,-9],tag:"Head section",present:[91,71,73,75,77,80,89,78,79,104,106,107,111,141],blocked:[107],post:!0,ref:"P079 \xB7 P107",local:[79,107,91],base:91,features:["91_8","91_12"]},{title:"Touch sensor",ids:[90,105],note:"Support the board under the roof on insulated strips. Confirm sensitivity through the finished wall.",view:[-.45,.17,64,0,8,140],move:[0,-20,0],tag:"Head section",present:[91,71,73,75,77,80,89,78,79,90,104,105,106,107,111,141],ref:"P090 \xB7 P105",local:[90,105,142,91],base:91,features:[]},{ids:[142],ref:"P142",present:[91,71,73,75,77,80,89,78,79,90,104,105,106,107,111,141,142],move:null,view:[-.45,.17,55,0,8,140],tag:"Bond proposal",title:"Retain Touch",note:"Bond four insulating tabs around the board edges and onto the housing. Keep terminals clear. Check adhesion on a sample first.",local:[90,105,142,91],base:91,features:[]},{title:"Tilt servo",ids:[87,110],note:"The two towers meet the mounting ears. This is a seated fit review. A removable side wall is still needed for access.",view:[-.45,.17,64,21.55,.09,97.88],move:null,tag:"Open fit",present:[91,71,73,75,77,80,89,78,79,90,87,104,105,106,107,110,111,141,142],blocked:[73,91,110],ref:"P087 \xB7 P110",local:[87,110,149,150,91],base:91,features:["91_10","91_11","91_14","91_15","91_16"]},{title:"Tilt flange",ids:[149],present:[91,71,73,75,77,80,89,78,79,90,87,104,105,106,107,110,111,141,142,149],note:"Align the slotted ear with the tower and seat an M2 \xD7 6. Check driver access before closing the side.",move:[-10,-0,-0],view:[-1.1,.38,60,19.225,0,84.125],tag:"Drive",local:[87,110,149,150,91],base:91,features:["91_10","91_11","91_14","91_15","91_16"],ref:"P149"},{title:"Tilt flange",ids:[150],present:[91,71,73,75,77,80,89,78,79,90,87,104,105,106,107,110,111,141,142,149,150],note:"Align the slotted ear with the tower and seat an M2 \xD7 6. Check driver access before closing the side.",move:[-10,-0,-0],view:[-1.1,.38,60,19.225,0,111.625],tag:"Drive",local:[87,110,149,150,91],base:91,features:["91_10","91_11","91_14","91_15","91_16"],ref:"P150"},{title:"Camera board",ids:[86,109],note:"Locate the left corner on the lower shelf and the top edge between both forks. Check the cable and antenna keep-out.",view:[-.63,.12,146,-7,-13,130],move:null,tag:"Access review",present:[91,71,73,75,77,80,89,78,79,90,87,86,104,105,106,107,109,110,111,141,142,149,150],ref:"P086 \xB7 P109",local:[86,109,91],base:91,features:["91_3","91_4","91_5","91_6","91_13"]},{title:"LCD",ids:[85,108],note:"Place the PCB against the four rear lands. Align all four 1.5 mm holes. Keep pressure off the glass.",view:[-.45,.17,89,0,-21.78,104.3],move:[0,-20,0],tag:"Open fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,104,105,106,107,108,109,110,111,141,142,149,150],ref:"P085 \xB7 P108",local:[85,108,161,162,163,164,91],base:91,features:["91_19","91_20"]},{title:"LCD corner",ids:[161],present:[91,71,73,75,77,80,89,78,79,90,87,86,85,104,105,106,107,108,109,110,111,141,142,149,150,161],note:"Fit an M1.2 \xD7 5 through the PCB into the rear land. Seat diagonal pairs before fitting the front carrier.",move:[-0,-10,-0],view:[.47,.21,48,-26.5,-23.721,89.3],tag:"Drive",local:[85,108,161,162,163,164,91],base:91,features:["91_19","91_20"],ref:"P161"},{title:"LCD corner",ids:[164],present:[91,71,73,75,77,80,89,78,79,90,87,86,85,104,105,106,107,108,109,110,111,141,142,149,150,161,164],note:"Fit an M1.2 \xD7 5 through the PCB into the rear land. Seat diagonal pairs before fitting the front carrier.",move:[-0,-10,-0],view:[.47,.21,48,26.5,-23.721,119.3],tag:"Drive",local:[85,108,161,162,163,164,91],base:91,features:["91_19","91_20"],ref:"P164"},{title:"LCD corner",ids:[162],present:[91,71,73,75,77,80,89,78,79,90,87,86,85,104,105,106,107,108,109,110,111,141,142,149,150,161,164,162],note:"Fit an M1.2 \xD7 5 through the PCB into the rear land. Seat diagonal pairs before fitting the front carrier.",move:[-0,-10,-0],view:[.47,.21,48,-26.5,-23.721,119.3],tag:"Drive",local:[85,108,161,162,163,164,91],base:91,features:["91_19","91_20"],ref:"P162"},{title:"LCD corner",ids:[163],present:[91,71,73,75,77,80,89,78,79,90,87,86,85,104,105,106,107,108,109,110,111,141,142,149,150,161,164,162,163],note:"Fit an M1.2 \xD7 5 through the PCB into the rear land. Seat diagonal pairs before fitting the front carrier.",move:[-0,-10,-0],view:[.47,.21,48,26.5,-23.721,89.3],tag:"Drive",local:[85,108,161,162,163,164,91],base:91,features:["91_19","91_20"],ref:"P163"},{title:"Side key",ids:[81,82],note:"Align the key with the flat on the shell. The pale line is a surface marking.",view:[-1.12,.21,58,-47,2,112],move:[-14,0,0],tag:"Fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P081 \xB7 P082"},{title:"Side key",ids:[83,84],note:"Align the key with the flat on the shell. The pale line is a surface marking.",view:[1.12,.21,58,47,2,112],move:[14,0,0],tag:"Fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P083 \xB7 P084"},{title:"Display carrier",ids:[92],note:"Place the carrier over the screen. Align the four holes without trapping the ribbon.",view:[-.46,.15,136,0,-26,112],move:[0,-20,0],tag:"Fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P092"},{title:"Carrier screws",ids:[70],note:"Start an M2 \xD7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.",view:[-.61,.19,32,-37,-26.150000000000002,89],move:[-0,-12,-0],tag:"Drive \xB7 1 / 4",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P070"},{title:"Carrier screws",ids:[76],note:"Start an M2 \xD7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.",view:[-.61,.19,32,34,-26.150000000000002,113],move:[-0,-12,-0],tag:"Drive \xB7 2 / 4",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P076"},{title:"Carrier screws",ids:[72],note:"Start an M2 \xD7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.",view:[-.61,.19,32,37,-26.150000000000002,89],move:[-0,-12,-0],tag:"Drive \xB7 3 / 4",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P072"},{title:"Carrier screws",ids:[74],note:"Start an M2 \xD7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.",view:[-.61,.19,32,-34,-26.150000000000002,113],move:[-0,-12,-0],tag:"Drive \xB7 4 / 4",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P074"},{title:"Light mask",ids:[93],note:"Align the camera and display cutouts. Apply the mask only around the inactive border.",view:[-.62,.23,142,0,-26,112],move:[0,-20,0],tag:"Fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P093"},{title:"Smoked window",ids:[94],note:"Seat the planar cover over the mask. Keep the optical area clean and avoid edge pressure.",view:[-.62,.23,142,0,-26,112],move:[0,-20,0],tag:"Fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P094"},{title:"Bezel",ids:[95],note:"Fit the perimeter frame last. Check the corner gaps and verify the proposed edge bond.",view:[-.62,.23,142,0,-26,112],move:[0,-20,0],tag:"Fit",present:[91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,95,104,105,106,107,108,109,110,111,141,142,149,150,161,162,163,164],ref:"P095"},{title:"Tilt interface",ids:[88],note:"Joint fit only. The side horn meets the carrier pads. Side access and the neck opening still block a complete installation.",view:[-.84,.25,81,4,0,92.5],move:null,tag:"Joint section",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,65,66,69,91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,95,88,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],ref:"P088",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[]},{title:"Tilt arm screw",ids:[146],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,65,66,69,91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,95,88,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,146],note:"Pass an M1.2 \xD7 10 through the fork into the horn arm. Engagement and assembly access are provisional.",move:[-10,-0,-0],view:[-1.16,.31,53,-.8999999999999999,-4.25,92.5],tag:"Drive",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[],ref:"P146"},{title:"Tilt arm screw",ids:[147],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,65,66,69,91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,95,88,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,146,147],note:"Pass an M1.2 \xD7 10 through the fork into the horn arm. Engagement and assembly access are provisional.",move:[-10,-0,-0],view:[-1.16,.31,53,-.8999999999999999,4.25,92.5],tag:"Drive",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[],ref:"P147"},{title:"Tilt centre lock",ids:[148],present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,65,66,69,91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,95,88,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,146,147,148],note:"Check the supplied centre screw and lateral tool path. This view shows the seated joint only.",move:[-10,-0,-0],view:[-1.16,.31,53,6.074999999999999,0,92.5],tag:"Drive",local:[64,65,66,87,88,143,144,145,146,147,148],base:-1,features:[],ref:"P148"},{title:"Wiring map",note:"Scroll through the 26 proposed routes. Focus hides the shells. Use Section to see each cable in place.",view:[-.75,.29,231,0,0,74],ids:[],move:null,tag:"Harness review",ref:"26 routes",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:-1,local:[19,35,56,57,64,85,86,87,89,50,49,59,16,32],base:-1,features:[]},{title:"Neck link",note:"Base \u2192 Head   \xB7   \xD82.7 mm. Check slack at both tilt limits.  1.225 mm run gap.",view:[2.5,.28,128.9858041701183,1.5,11.3,74.5],ids:[],move:null,tag:"Harness review",ref:"W01",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:0,local:[65,66,88],base:-1,features:[]},{title:"Head supply and data",note:"Head \u2192 P086   \xB7   \xD82.3 mm. Confirm the connector exit before tying down.  1.667 mm run gap.",view:[2.5,.28,71.92358787071575,-2.6,-.5,108.8],ids:[],move:null,tag:"Harness review",ref:"W02",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:1,local:[86],base:-1,features:[]},{title:"Tilt servo",note:"P087 \u2192 Head   \xB7   \xD81.76 mm. Confirm the connector exit before tying down.  0.382 mm run gap.",view:[2.5,.28,103.24807492233275,13.8,10.5,90.5],ids:[],move:null,tag:"Harness review",ref:"W03",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:2,local:[87],base:-1,features:[]},{title:"Body link",note:"P056 \u2192 Base   \xB7   \xD81.76 mm. Confirm the connector exit before tying down.  0.905 mm run gap.",view:[.72,.61,55.715305338785974,7,17.5,39.2],ids:[],move:null,tag:"Harness review",ref:"W04",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:3,local:[56],base:-1,features:[]},{title:"Head power",note:"P050 \u2192 Base   \xB7   \xD81.64 mm. Confirm the connector exit before tying down.  1.284 mm run gap.",view:[-.72,.61,96.65061699120953,-5.3,-2,47],ids:[],move:null,tag:"Harness review",ref:"W05",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:4,local:[50],base:-1,features:[]},{title:"LCD SPI",note:"P085 \u2192 P086   \xB7   \xD82.44 mm. Confirm the connector exit before tying down.  0.675 mm run gap.",view:[2.5,.28,53,-20.8,-12.8,110.8],ids:[],move:null,tag:"Harness review",ref:"W06",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:5,local:[85,86],base:-1,features:[]},{title:"Audio bus",note:"P089 \u2192 P086   \xB7   \xD81.86 mm. Confirm the connector exit before tying down.  1.118 mm run gap.",view:[2.5,.28,78.1027568335459,15.5,3.5,120.2],ids:[],move:null,tag:"Harness review",ref:"W07",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:6,local:[89,86],base:-1,features:[]},{title:"Speaker",note:"P080 \u2192 P089   \xB7   \xD81.44 mm. Confirm the connector exit before tying down.  0.624 mm run gap.",view:[2.5,.28,111.78854548352413,7.5,12.2,111.5],ids:[],move:null,tag:"Harness review",ref:"W08",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:7,local:[80,89],base:-1,features:[]},{title:"Left microphone",note:"P078 \u2192 P086   \xB7   \xD81.66 mm. Confirm the connector exit before tying down.  0.639 mm run gap.",view:[2.5,.28,67.08364465488968,-24.8,.5,137.5],ids:[],move:null,tag:"Harness review",ref:"W09",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:8,local:[78,86],base:-1,features:[]},{title:"Right microphone",note:"P079 \u2192 P086   \xB7   \xD81.66 mm. Confirm the connector exit before tying down.  1.142 mm run gap.",view:[2.5,.28,74.34166152417437,19.5,.5,137.4],ids:[],move:null,tag:"Harness review",ref:"W10",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:9,local:[79,86],base:-1,features:[]},{title:"Touch",note:"P090 \u2192 P086   \xB7   \xD81.3 mm. Confirm the connector exit before tying down.  1.967 mm run gap.",view:[2.5,.28,53,-2.5,-8.5,140.5],ids:[],move:null,tag:"Harness review",ref:"W11",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:10,local:[90,86],base:-1,features:[]},{title:"Cell holder",note:"P055 \u2192 P060   \xB7   \xD81.72 mm. Confirm the connector exit before tying down.  0.381 mm run gap.",view:[.72,.61,53,11.5,30.6,49.8],ids:[],move:null,tag:"Harness review",ref:"W12",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:11,local:[55,60],base:-1,features:[]},{title:"Power switch",note:"P060 \u2192 P061   \xB7   \xD81.5 mm. Confirm the connector exit before tying down.  0.716 mm run gap.",view:[-.72,.61,53,-13.5,30.5,44.5],ids:[],move:null,tag:"Harness review",ref:"W13",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:12,local:[60,61],base:-1,features:[]},{title:"Regulator feed",note:"P061 \u2192 P050   \xB7   \xD81.6 mm. Confirm the connector exit before tying down.  1.041 mm run gap.",view:[-.72,.61,53,-25.8,19.9,45.8],ids:[],move:null,tag:"Harness review",ref:"W14",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:13,local:[61,50],base:-1,features:[]},{title:"Drive feed",note:"P061 \u2192 P049   \xB7   \xD81.6 mm. Confirm the connector exit before tying down.  0.444 mm run gap.",view:[-.72,.61,53,-23.3,19.9,41.7],ids:[],move:null,tag:"Harness review",ref:"W15",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:14,local:[61,49],base:-1,features:[]},{title:"Motor rail",note:"P049 \u2192 P057   \xB7   \xD81.74 mm. Confirm the connector exit before tying down.  0.704 mm run gap.",view:[-.72,.61,53,-20.9,-21,35.1],ids:[],move:null,tag:"Harness review",ref:"W16",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:15,local:[49,57],base:-1,features:[]},{title:"Pan lead",note:"Pan servo \u2192 RP2040. Only 0.03 mm at the exit. Hold for rerouting.  0.097 mm run gap.",view:[-.72,.61,65.55462006233769,-9.9,8.5,32.3],ids:[],move:null,tag:"Harness review",ref:"W17",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:16,local:[64,56],base:-1,features:[]},{title:"Driver control",note:"P056 \u2192 P057   \xB7   \xD81.8 mm. Confirm the connector exit before tying down.  1.011 mm run gap.",view:[.72,.61,97.78411299977867,.5,.5,31.8],ids:[],move:null,tag:"Harness review",ref:"W18",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:17,local:[56,57],base:-1,features:[]},{title:"Range",note:"P062 \u2192 P056   \xB7   \xD81.5 mm. Confirm the connector exit before tying down.  1.113 mm run gap.",view:[.72,.61,123.45787315641196,7.5,-6,36.8],ids:[],move:null,tag:"Harness review",ref:"W19",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:18,local:[62,56],base:-1,features:[]},{title:"IMU",note:"P059 \u2192 P056   \xB7   \xD81.5 mm. Confirm the connector exit before tying down.  0.566 mm run gap.",view:[-.72,.61,70.75904585094318,-8.7,14.9,43.3],ids:[],move:null,tag:"Harness review",ref:"W20",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:19,local:[59,56],base:-1,features:[]},{title:"Left encoder",note:"P019 \u2192 P056   \xB7   \xD81.4 mm. Confirm the connector exit before tying down.  1.106 mm run gap.",view:[-.72,.61,53,-8.5,17.8,26],ids:[],move:null,tag:"Harness review",ref:"W21",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:20,local:[19,56],base:-1,features:[]},{title:"Left drive",note:"P019 \u2192 P057   \xB7   \xD81.4 mm. Confirm the connector exit before tying down.  0.646 mm run gap.",view:[-.72,.61,101.84579825153816,-16,-3.5,25.8],ids:[],move:null,tag:"Harness review",ref:"W22",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:21,local:[19,57],base:-1,features:[]},{title:"Left edge",note:"P016 \u2192 P056   \xB7   \xD81.36 mm. Feed through the deck before fitting the controller.  0.6 mm run gap.",view:[-.72,-.75,69.79371176915768,-16.2,19.5,17.4],ids:[],move:null,tag:"Harness review",ref:"W23",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:22,local:[16,56,52],base:-1,features:[]},{title:"Right encoder",note:"P035 \u2192 P056   \xB7   \xD81.4 mm. Confirm the connector exit before tying down.  1.026 mm run gap.",view:[.72,.61,53,3.5,17.8,26],ids:[],move:null,tag:"Harness review",ref:"W24",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:23,local:[35,56],base:-1,features:[]},{title:"Right drive",note:"P035 \u2192 P057   \xB7   \xD81.4 mm. Confirm the connector exit before tying down.  0.355 mm run gap.",view:[.72,.61,98.32132047603464,6.8,-4.2,25.8],ids:[],move:null,tag:"Harness review",ref:"W25",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:24,local:[35,57],base:-1,features:[]},{title:"Right edge",note:"P032 \u2192 P056   \xB7   \xD81.36 mm. Feed through the deck before fitting the controller.  0.668 mm run gap.",view:[.72,-.75,80.57193804318484,11.2,19.5,17.4],ids:[],move:null,tag:"Harness review",ref:"W26",present:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],wire:25,local:[32,56,52],base:-1,features:[]},{title:"Motion check",ids:[],note:"Move the head in the 3D inspector. The neck cable needs a slack loop and physical flex testing before release.",view:[-.54,.12,210,0,0,74],move:null,tag:"Complete view",present:[52,21,23,37,39,42,44,46,48,19,24,20,22,35,40,36,38,114,64,55,54,15,31,53,2,4,6,8,59,60,56,50,49,61,62,63,0,57,58,1,5,3,7,51,16,17,32,33,41,47,43,45,18,10,9,11,12,13,14,34,26,25,27,28,29,30,67,68,65,66,69,91,71,73,75,77,80,89,78,79,90,87,86,85,81,82,83,84,92,70,76,72,74,93,94,95,88,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,113,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174],ref:""}],ie=ve.length,Ee=(B,ne=0,oe=1)=>Et(oe,on(ne,B)),Ue=B=>B*B*(3-2*B),ye=(B,ne,oe)=>Ue(Ee((oe-B)/(ne-B))),ke=0,Ne=ve[0],Ve=0,P=0,yt=0,Ge=0,qe=[new Qt(l(0,1,0),0)],Ce=new Qt,nt=[Ce];s.localClippingEnabled=!0;let Le=B=>B.axis?l(...B.axis):l(...B.R.map(ne=>ne[2])).multiplyScalar(/insert$/.test(B.n)?-1:1),w=[{name:"Neck link",a:-1,b:-2,r:1.35,col:"ffc561",p:[[8,12,49],[7.713293,12.00945,49.35854],[7.42133,12.017304,49.711898],[7.119657,12.02228,50.055735],[6.805626,12.023754,50.387592],[6.479276,12.02198,50.707752],[6.143364,12.017998,51.019232],[5.80229,12.013188,51.326612],[5.46045,12.008733,51.634325],[5.120972,12.005285,51.945377],[4.785352,12.002964,52.261037],[4.453873,12.001569,52.581327],[4.126288,12.000799,52.90576],[3.802372,12.0004,53.233918],[3.482225,12.0002,53.56572],[3.166386,12.0001,53.901498],[2.855862,12.000051,54.241959],[2.552127,12.000026,54.588116],[2.257104,12.000013,54.941198],[1.973106,12.000006,55.302524],[1.702721,12.000003,55.673346],[1.448644,12.000001,56.054681],[1.213476,12,56.447167],[.999516,12,56.850971],[.808554,12,57.265759],[.641697,12,57.69073],[.499221,12,58.12471],[.380509,12.000001,58.566274],[.284074,12.000003,59.013906],[.20771,12.000006,59.46614],[.148732,12.000013,59.921681],[.10427,12.000026,60.379474],[.071537,12.000052,60.838723],[.048002,12.000098,61.298871],[.031491,12.000182,61.759549],[.020196,12.00033,62.220526],[.012668,12.000582,62.681664],[.007775,12.001003,63.142886],[.004672,12.001688,63.604148],[.002747,12.002778,64.065428],[.001579,12.004468,64.526711],[887e-6,12.007016,64.987991],[486e-6,12.01075,65.449257],[26e-5,12.01606,65.910498],[136e-6,12.023397,66.371697],[7e-5,12.033244,66.832834],[35e-6,12.046088,67.293879],[17e-6,12.062356,67.754799],[8e-6,12.08235,68.215563],[3e-6,12.106169,68.676145],[1e-6,12.133659,69.136533],[0,12.164385,69.596735],[0,12.197643,70.056782],[0,12.232505,70.516727],[0,12.267889,70.976637],[0,12.302654,71.436586],[0,12.335703,71.896643],[0,12.36607,72.35686],[0,12.392984,72.817267],[0,12.415881,73.277872],[0,12.434393,73.738659],[0,12.448297,74.199598],[0,12.457443,74.660648],[0,12.461661,75.121752],[0,12.460662,75.582843],[0,12.453947,76.043832],[0,12.440772,76.504598],[0,12.420168,76.964979],[0,12.391032,77.424766],[0,12.352269,77.883706],[0,12.30296,78.341522],[0,12.242532,78.797947],[0,12.17092,79.25277],[-0,12.088709,79.705902],[-0,11.997218,80.157419],[-0,11.898509,80.6076],[-0,11.795268,81.056905],[-0,11.690592,81.505929],[-0,11.587705,81.955306],[-1e-6,11.489666,82.405617],[-3e-6,11.399107,82.857306],[-8e-6,11.318025,83.31063],[-17e-6,11.247652,83.765651],[-35e-6,11.188418,84.222259],[-7e-5,11.140027,84.68023],[-137e-6,11.101625,85.139283],[-261e-6,11.072002,85.599138],[-487e-6,11.049788,86.059552],[-888e-6,11.033598,86.520333],[-.001582,11.022133,86.981342],[-.002753,11.01424,87.442482],[-.004681,11.008949,87.903689],[-.007787,11.005488,88.364916],[-.01268,11.003267,88.826122],[-.02021,11.001854,89.287253],[-.031516,11.000937,89.748225],[-.048058,11.000281,90.208898],[-.071646,10.999694,90.66904],[-.10445,10.998986,91.12828],[-.148989,10.997926,91.586052],[-.208072,10.996198,92.041538],[-.284663,10.993342,92.493613],[-.381662,10.988689,92.940833],[-.501643,10.981296,93.381444],[-.646621,10.969888,93.813429],[-.817896,10.952816,94.23457],[-1.016015,10.928064,94.64251],[-1.240789,10.893344,95.034831],[-1.491356,10.846314,95.40918],[-1.766203,10.785,95.763516],[-2.063119,10.708452,96.09657],[-2.378997,10.617665,96.408552],[-2.709439,10.516663,96.702003],[-3.048149,10.413406,96.982432],[-3.386341,10.319916,97.258196],[-3.712641,10.250977,97.539244],[-4.014112,10.22125,97.834862],[-4.278693,10.241534,98.151311],[-4.498442,10.315743,98.490458],[-4.672114,10.440012,98.850036],[-4.805616,10.604328,99.225178],[-4.910237,10.795548,99.610246],[-5,11,100]]},{name:"Head supply and data",a:-2,b:86,r:1.15,col:"ffc561",p:[[-5,11,100],[-5.062317,10.677871,100.318408],[-5.113252,10.35582,100.637517],[-5.144573,10.03383,100.957878],[-5.153445,9.711738,101.279777],[-5.142808,9.389272,101.603205],[-5.119602,9.066149,101.927925],[-5.091725,8.742185,102.253595],[-5.065375,8.417355,102.579885],[-5.043899,8.091775,102.906541],[-5.028123,7.765632,103.233393],[-5.017371,7.439116,103.560341],[-5.010427,7.112377,103.887328],[-5.006111,6.785516,104.214326],[-5.003502,6.458593,104.541324],[-5.001954,6.131638,104.868319],[-5.001039,5.804669,105.195309],[-5.000481,5.477692,105.522297],[-5.000099,5.150712,105.849283],[-4.999765,4.823731,106.176267],[-4.99937,4.496748,106.503251],[-4.998799,4.169766,106.830234],[-4.997908,3.842785,107.157215],[-4.996495,3.515807,107.484193],[-4.994275,3.188835,107.811165],[-4.990845,2.861875,108.138124],[-4.985651,2.534942,108.465057],[-4.977958,2.208059,108.79194],[-4.966834,1.881266,109.118732],[-4.951129,1.554631,109.445365],[-4.929467,1.228261,109.771731],[-4.900247,.902318,110.097666],[-4.861664,.577037,110.42293],[-4.811782,.252738,110.747199],[-4.748658,-.070172,111.070053],[-4.670509,-.391211,111.390989],[-4.575876,-.709845,111.709443],[-4.463754,-1.025539,112.024823],[-4.333653,-1.337799,112.336551],[-4.18562,-1.646234,112.644098],[-4.02022,-1.950616,112.947023],[-3.838506,-2.250938,113.245003],[-3.641977,-2.547466,113.537843],[-3.432505,-2.840772,113.825468],[-3.21224,-3.13175,114.107882],[-2.983501,-3.421606,114.385093],[-2.748677,-3.711845,114.657016],[-2.510184,-4.00425,114.923376],[-2.270474,-4.30086,115.183622],[-2.03206,-4.603908,115.436875],[-1.797553,-4.915725,115.6819],[-1.569666,-5.238586,115.917128],[-1.351181,-5.574539,116.1407],[-1.144879,-5.925214,116.350572],[-.953421,-6.291658,116.544661],[-.779176,-6.674203,116.721037],[-.624029,-7.072415,116.878149],[-.489176,-7.485131,117.015018],[-.374977,-7.9106,117.13138],[-.280879,-8.346701,117.227726],[-.205471,-8.791195,117.30524],[-.146655,-9.241955,117.365659],[-.101911,-9.697136,117.411105],[-.068577,-10.155267,117.443943],[-.044062,-10.615258,117.466681],[-.025937,-11.076352,117.4819],[-.011953,-11.538046,117.492171],[0,-12,117.5]]},{name:"Tilt servo",a:87,b:-2,r:.88,col:"ffc561",p:[[32.61426261101165,2.740962095338311,85.99143122278018],[32.431137590373794,3.0456255560132264,86.02513664849307],[32.25799127980153,3.2834832474019313,85.9567699586793],[32.073056155622375,3.457794712433526,85.78673409306137],[31.858938597116293,3.579396699374955,85.53692017273171],[31.606479144900035,3.661951721562279,85.23970116419629],[31.315265104987095,3.7185124885169145,84.92554457750079],[30.991211640496896,3.7596747507117034,84.61517843649264],[30.64290967126498,3.7929098824584515,84.31819233334441],[30.2784900213619,3.8226409617741552,84.03615830840683],[29.91096,3.837247,83.748843],[29.525557,3.871939,83.500508],[29.136813,3.900887,83.256033],[28.743528,3.925834,83.018866],[28.344387,3.94787,82.792291],[27.938312,3.967973,82.579293],[27.524677,3.987304,82.382316],[27.103407,4.007324,82.203031],[26.674972,4.029821,82.042171],[26.240317,4.056891,81.899463],[25.800746,4.090872,81.773689],[25.357793,4.134237,81.662866],[24.913097,4.189426,81.564534],[24.4683,4.258682,81.476133],[24.024998,4.343943,81.39539],[23.584796,4.446901,81.320661],[23.149496,4.569282,81.25116],[22.721401,4.713256,81.187063],[22.303537,4.881676,81.129512],[21.899509,5.077731,81.080573],[21.512735,5.303778,81.043199],[21.145214,5.559716,81.021183],[20.79646,5.841799,81.018978],[20.463356,6.142788,81.041233],[20.141196,6.453614,81.091987],[19.825421,6.765789,81.17372],[19.51307,7.073382,81.286665],[19.203247,7.373724,81.42876],[18.896593,7.66682,81.596281],[18.594297,7.954091,81.784822],[18.29727,8.237185,81.990188],[18.005793,8.517327,82.208882],[17.719564,8.7952,82.438191],[17.437935,9.071111,82.676037],[17.160132,9.345219,82.920772],[16.885395,9.617674,83.171024],[16.613044,9.888668,83.425614],[16.342499,10.158432,83.683537],[16.073285,10.427209,83.94395],[15.805032,10.695224,84.206179],[15.537456,10.962671,84.469705],[15.270351,11.229707,84.734138],[15.003567,11.496452,84.999195],[14.736995,11.762996,85.264673],[14.470561,12.029401,85.530428],[14.204212,12.295711,85.796366],[13.937908,12.561947,86.062423],[13.671623,12.828117,86.328565],[13.40533,13.094213,86.594774],[13.139005,13.360206,86.861052],[12.872616,13.62605,87.127415],[12.60612,13.891666,87.393897],[12.339454,14.156933,87.660554],[12.072533,14.421676,87.927471],[11.805235,14.685643,88.194767],[11.537397,14.948492,88.462604],[11.268807,15.209766,88.731193],[10.999196,15.468864,89.000803],[10.728227,15.725009,89.27177],[10.455494,15.97722,89.544498],[10.180529,16.224293,89.819454],[9.902822,16.464813,90.097145],[9.621856,16.697192,90.37808],[9.337146,16.919719,90.662733],[9.048275,17.130614,90.9515],[8.754924,17.328086,91.244665],[8.456893,17.510409,91.542364],[8.154124,17.67604,91.84456],[7.846701,17.823749,92.151015],[7.534841,17.952753,92.461282],[7.218853,18.062757,92.774715],[6.899065,18.153902,93.0905],[6.575746,18.226618,93.40768],[6.249042,18.281424,93.725167],[5.918926,18.318743,94.04173],[5.585194,18.338758,94.355956],[5.247499,18.341305,94.666213],[4.905418,18.325816,94.970597],[4.558547,18.291294,95.266908],[4.206619,18.236355,95.552635],[3.849632,18.159352,95.824997],[3.487958,18.058594,96.081071],[3.122419,17.932643,96.318],[2.754281,17.780631,96.533311],[2.385149,17.602526,96.725265],[2.016787,17.399274,96.893192],[1.650872,17.172765,97.037683],[1.288792,16.92563,97.1606],[.931501,16.660919,97.264905],[.579489,16.381786,97.354377],[.232843,16.091231,97.433296],[-.108633,15.79196,97.506172],[-.445287,15.486346,97.57751],[-.77749,15.176442,97.651598],[-1.105552,14.86403,97.73233],[-1.429659,14.550653,97.823041],[-1.74986,14.237651,97.9264],[-2.06607,13.926167,98.044352],[-2.378124,13.617154,98.178109],[-2.685833,13.311358,98.328164],[-2.989053,13.009315,98.494342],[-3.287734,12.711341,98.675892],[-3.581946,12.417542,98.871623],[-3.871897,12.127828,99.080037],[-4.157954,11.841903,99.299383],[-4.440704,11.559226,99.527587],[-4.721008,11.278964,99.762128],[-5,11,100]]},{name:"Body link",a:56,b:-1,r:.88,col:"39d4d4",p:[[5,23,29.5],[5.009774,22.990226,29.955215],[5.029831,22.970169,30.408235],[5.068328,22.931671,30.857104],[5.129954,22.870045,31.300206],[5.215863,22.784136,31.73616],[5.324787,22.67521,32.163626],[5.45454,22.545453,32.581189],[5.603049,22.396936,32.987454],[5.768595,22.231374,33.38132],[5.949547,22.050389,33.762288],[6.144039,21.855835,34.130677],[6.349813,21.649945,34.487708],[6.564234,21.435307,34.83546],[6.784379,21.214768,35.176732],[7.007122,20.991326,35.514853],[7.229207,20.768032,35.853422],[7.447311,20.547894,36.196022],[7.658114,20.333757,36.545924],[7.858399,20.128159,36.905808],[8.045172,19.933139,37.277551],[8.215826,19.750019,37.662086],[8.368321,19.579176,38.059365],[8.50136,19.419854,38.46841],[8.61452,19.270069,38.88746],[8.708285,19.126686,39.314179],[8.783957,18.985656,39.745889],[8.843449,18.84241,40.179792],[8.889017,18.692315,40.613137],[8.923001,18.531123,41.043348],[8.947619,18.355334,41.468105],[8.964841,18.162453,41.885431],[8.976318,17.951139,42.293794],[8.983351,17.721217,42.69221],[8.986889,17.473578,43.080311],[8.98753,17.209952,43.45835],[8.985531,16.932621,43.82713],[8.980819,16.644138,44.187873],[8.972991,16.347136,44.542101],[8.96132,16.044237,44.891528],[8.944744,15.738059,45.237992],[8.921875,15.431257,45.583384],[8.891018,15.126497,45.929503],[8.850258,14.82625,46.27776],[8.797672,14.532246,46.628611],[8.731729,14.244562,46.980705],[8.651836,13.960592,47.329985],[8.558855,13.674552,47.669374],[8.455237,13.378336,47.989839],[8.344524,13.064023,48.283159],[8.230301,12.72725,48.545615],[8.115117,12.369817,48.780822],[8,12,49]]},{name:"Head power",a:50,b:-1,r:.82,col:"ff7451",p:[[-19,-16,45],[-18.637479,-16,45.246116],[-18.264082,-16,45.474634],[-17.872711,-16,45.673652],[-17.461685,-16,45.83938],[-17.033725,-16,45.974543],[-16.593488,-16,46.084717],[-16.145375,-16,46.175223],[-15.692514,-16,46.249824],[-15.236766,-16,46.310889],[-14.779163,-16,46.360059],[-14.3203,-16,46.398768],[-13.860573,-16,46.428462],[-13.400262,-16,46.450622],[-12.939575,-15.999999,46.466704],[-12.478656,-15.999998,46.478056],[-12.017601,-15.999995,46.485862],[-11.556473,-15.999989,46.491096],[-11.095306,-15.999977,46.494521],[-10.634119,-15.999953,46.496708],[-10.172923,-15.999906,46.49807],[-9.711723,-15.99982,46.498895],[-9.250521,-15.999662,46.499381],[-8.789319,-15.999378,46.499662],[-8.328118,-15.998878,46.499819],[-7.866918,-15.998022,46.499906],[-7.405724,-15.996589,46.499952],[-6.944541,-15.994253,46.499977],[-6.483384,-15.990538,46.499989],[-6.02228,-15.984764,46.499995],[-5.561284,-15.975985,46.499998],[-5.100495,-15.962941,46.499999],[-4.640082,-15.944022,46.5],[-4.18032,-15.917263,46.5],[-3.721633,-15.88038,46.5],[-3.264645,-15.830822,46.5],[-2.810218,-15.765865,46.5],[-2.359479,-15.682762,46.5],[-1.913798,-15.578954,46.5],[-1.474702,-15.452356,46.5],[-1.043734,-15.301629,46.499999],[-.62227,-15.126381,46.499997],[-.211353,-14.927209,46.499993],[.188425,-14.70558,46.499985],[.576965,-14.463603,46.499969],[.954639,-14.203769,46.499938],[1.322222,-13.928718,46.49988],[1.680789,-13.641062,46.499776],[2.0316,-13.343248,46.499593],[2.375972,-13.037463,46.499277],[2.715161,-12.725563,46.498744],[3.050256,-12.409034,46.497864],[3.382122,-12.088985,46.49644],[3.711366,-11.766177,46.494187],[4.038337,-11.44106,46.490708],[4.363118,-11.113806,46.485465],[4.685516,-10.784335,46.477755],[5.005038,-10.45232,46.466675],[5.32085,-10.117203,46.451117],[5.631742,-9.778216,46.429774],[5.936113,-9.434419,46.401212],[6.231975,-9.084776,46.363988],[6.517004,-8.728236,46.316812],[6.78861,-8.363818,46.258735],[7.044062,-7.990694,46.189327],[7.280651,-7.608248,46.108847],[7.495915,-7.216131,46.018365],[7.6879,-6.814289,45.919797],[7.85541,-6.402975,45.815823],[7.998204,-5.98273,45.709674],[8.117044,-5.554338,45.6048],[8.213592,-5.118756,45.504509],[8.290173,-4.677028,45.411631],[8.349486,-4.230208,45.328296],[8.394334,-3.779301,45.255821],[8.427421,-3.325223,45.194713],[8.451225,-2.868769,45.144753],[8.467918,-2.410609,45.105129],[8.479334,-1.951276,45.074623],[8.486956,-1.491174,45.051808],[8.491932,-1.030592,45.035236],[8.495113,-.569726,45.023582],[8.497102,-.108699,45.015732],[8.498318,.352416,45.010818],[8.499043,.813574,45.008232],[8.499462,1.274747,45.007636],[8.499694,1.735916,45.008972],[8.499811,2.197055,45.012484],[8.499852,2.658126,45.018742],[8.499833,3.11906,45.028664],[8.499751,3.579737,45.043533],[8.499582,4.039955,45.065005],[8.499282,4.49939,45.095113],[8.498776,4.957539,45.136254],[8.497948,5.41368,45.191122],[8.496625,5.866827,45.262565],[8.494565,6.315743,45.353346],[8.491441,6.758993,45.465838],[8.486836,7.195053,45.601745],[8.480232,7.622458,45.761905],[8.471019,8.039954,45.946225],[8.458493,8.446629,46.153735],[8.44188,8.842013,46.382722],[8.42036,9.22611,46.630915],[8.393097,9.599381,46.895683],[8.359264,9.962656,47.174247],[8.31808,10.317011,47.463874],[8.268909,10.663649,47.762035],[8.211488,11.00383,48.066504],[8.146293,11.338905,48.375374],[8.07489,11.670388,48.687018],[8,12,49]]},{name:"LCD SPI",a:85,b:86,r:1.22,col:"71baff",p:[[-26.5,-15.5,104],[-26.273676,-15.161944,104.202482],[-26.039405,-14.835349,104.409198],[-25.792123,-14.529245,104.625385],[-25.531151,-14.24815,104.856672],[-25.25964,-13.991081,105.106927],[-24.982461,-13.752389,105.376259],[-24.703905,-13.524177,105.660866],[-24.426381,-13.29911,105.954818],[-24.150398,-13.072295,106.252416],[-23.875278,-12.841735,106.549745],[-23.599899,-12.60777,106.84499],[-23.323149,-12.372179,107.137966],[-23.044088,-12.137441,107.429441],[-22.761957,-11.906282,107.720606],[-22.476145,-11.681447,108.012732],[-22.186161,-11.465604,108.306983],[-21.891639,-11.261284,108.604319],[-21.592359,-11.070806,108.905445],[-21.288278,-10.89615,109.210787],[-20.979559,-10.73883,109.520491],[-20.666569,-10.599793,109.834456],[-20.34986,-10.479391,110.152401],[-20.030121,-10.377437,110.473949],[-19.708137,-10.29331,110.798717],[-19.384767,-10.226062,111.126402],[-19.06093,-10.174541,111.456838],[-18.737617,-10.137479,111.790044],[-18.415915,-10.113599,112.126247],[-18.097045,-10.101704,112.465899],[-17.782409,-10.100746,112.809674],[-17.473651,-10.109858,113.158454],[-17.172703,-10.128342,113.513281],[-16.881815,-10.155658,113.875249],[-16.603544,-10.191522,114.245257],[-16.340702,-10.2363,114.62351],[-16.096281,-10.291873,115.008653],[-15.873338,-10.362891,115.39663],[-15.674781,-10.457823,115.779774],[-15.502941,-10.588596,116.147121],[-15.358842,-10.767841,116.486724],[-15.241386,-11.004092,116.789653],[-15.146848,-11.29711,117.053881],[-15.069033,-11.635845,117.285997],[-15,-12,117.5]]},{name:"Audio bus",a:89,b:86,r:.93,col:"a897ff",p:[[18,19,123],[18,18.535908,123],[18,18.071816,123],[18,17.607724,123],[18,17.143632,123],[18,16.67954,123],[18,16.215448,123],[18,15.751356,123],[18,15.287264,123],[18,14.823172,123],[18,14.35908,123],[18,13.894989,123],[18,13.430897,123],[18,12.966805,123],[18,12.502713,123],[18,12.038621,123],[18,11.574529,123],[18,11.110437,123],[18,10.646345,123],[18,10.182253,123],[18,9.718161,123],[18,9.254069,123],[18,8.789977,123],[18,8.325885,123],[18,7.861793,123],[18,7.397701,123],[18,6.933609,123],[18,6.469517,123],[17.999999,6.005425,122.999999],[17.999998,5.541333,122.999998],[17.999996,5.077241,122.999996],[17.99999,4.61315,122.99999],[17.99998,4.149058,122.99998],[17.999958,3.684966,122.999958],[17.999917,3.220874,122.999917],[17.99984,2.756782,122.99984],[17.999699,2.29269,122.999699],[17.999446,1.828599,122.999446],[17.998999,1.364509,122.998999],[17.998231,.900423,122.998231],[17.996945,.436345,122.996945],[17.994846,-.027714,122.994846],[17.991503,-.491732,122.991503],[17.986302,-.955663,122.986301],[17.97839,-1.419418,122.978389],[17.966625,-1.882836,122.966622],[17.949537,-2.345636,122.949532],[17.925335,-2.807361,122.925323],[17.891935,-3.267309,122.891911],[17.847039,-3.724461,122.846995],[17.788256,-4.177425,122.788174],[17.713262,-4.62442,122.713112],[17.620006,-5.063323,122.619738],[17.506939,-5.491802,122.506468],[17.373222,-5.907542,122.37241],[17.218869,-6.308524,122.217498],[17.044774,-6.693292,122.042512],[16.852598,-7.061136,121.84895],[16.644537,-7.412109,121.638783],[16.423037,-7.746897,121.414154],[16.190531,-8.066586,121.177089],[15.949249,-8.372387,120.929284],[15.701138,-8.665408,120.672],[15.447848,-8.946485,120.406039],[15.190808,-9.216164,120.13184],[14.931398,-9.474863,119.849724],[14.671268,-9.723386,119.560382],[14.412847,-9.963872,119.265657],[14.159897,-10.20103,118.969454],[13.917711,-10.442952,118.678214],[13.692378,-10.700334,118.40013],[13.488907,-10.983448,118.142742],[13.308854,-11.297751,117.90971],[13.148702,-11.640423,117.698437],[13,-12,117.5]]},{name:"Speaker",a:80,b:89,r:.72,col:"a897ff",p:[[-12,15,100],[-11.629011,14.748167,100.032654],[-11.261987,14.495473,100.079363],[-10.900868,14.243154,100.151177],[-10.544826,13.995364,100.254283],[-10.191154,13.758334,100.389943],[-9.837023,13.538533,100.555983],[-9.480895,13.340983,100.748796],[-9.122889,13.168484,100.964798],[-8.764274,13.021707,101.200964],[-8.406696,12.899737,101.454717],[-8.051596,12.800628,101.723675],[-7.699949,12.721845,102.005524],[-7.352231,12.660582,102.298038],[-7.008504,12.613992,102.599155],[-6.668518,12.579355,102.907045],[-6.331831,12.554184,103.220141],[-5.997898,12.536301,103.537142],[-5.666161,12.523865,103.857003],[-5.336103,12.515393,104.178908],[-5.007286,12.509736,104.502246],[-4.679357,12.506033,104.826569],[-4.352047,12.503662,105.15156],[-4.025157,12.502177,105.476992],[-3.698544,12.501269,105.802711],[-3.372107,12.500725,106.128611],[-3.04578,12.500406,106.454623],[-2.719519,12.500223,106.780702],[-2.393297,12.50012,107.106819],[-2.067097,12.500063,107.432959],[-1.740909,12.500032,107.759111],[-1.414724,12.500016,108.085267],[-1.088538,12.500008,108.411421],[-.762344,12.500004,108.737566],[-.436132,12.500002,109.063694],[-.109887,12.500001,109.389789],[.216415,12.5,109.715827],[.542812,12.5,110.041769],[.869367,12.5,110.367552],[1.196179,12.5,110.693075],[1.523394,12.5,111.018188],[1.851228,12.5,111.342667],[2.179985,12.5,111.666191],[2.510087,12.5,111.988303],[2.842102,12.5,112.30837],[3.176776,12.5,112.625528],[3.515043,12.5,112.938638],[3.858013,12.5,113.246253],[4.206932,12.5,113.546609],[4.56311,12.5,113.837626],[4.927836,12.5,114.11694],[5.302276,12.5,114.381949],[5.687356,12.5,114.62993],[6.083635,12.5,114.858236],[6.491197,12.5,115.064569],[6.909591,12.5,115.247274],[7.337865,12.499999,115.405574],[7.774686,12.499999,115.539662],[8.21853,12.499997,115.650639],[8.667857,12.499993,115.740334],[9.121265,12.499985,115.811083],[9.57757,12.499969,115.865507],[10.035836,12.499939,115.906322],[10.495367,12.499882,115.936177],[10.955675,12.499777,115.957516],[11.416436,12.499587,115.972482],[11.877447,12.499251,115.982868],[12.338589,12.49867,115.990133],[12.799793,12.497688,115.995458],[13.261017,12.496072,115.999827],[13.722231,12.493476,116.004125],[14.183395,12.489404,116.009224],[14.644445,12.483157,116.01608],[15.105267,12.473782,116.025812],[15.565663,12.460034,116.039776],[16.025297,12.440357,116.059598],[16.483642,12.412898,116.087183],[16.939906,12.375559,116.124678],[17.392966,12.326073,116.174405],[17.841325,12.262139,116.238746],[18.283114,12.181604,116.31998],[18.716191,12.082705,116.420064],[19.13833,11.964334,116.540404],[19.547502,11.82627,116.681654],[19.942174,11.669311,116.843639],[20.321556,11.495256,117.025416],[20.685723,11.306766,117.225485],[21.035598,11.107153,117.44207],[21.372833,10.900197,117.673392],[21.699614,10.690008,117.91787],[22.018449,10.480953,118.174211],[22.331946,10.277588,118.441415],[22.642596,10.084574,118.718689],[22.952581,9.906538,119.005319],[23.263641,9.747881,119.300526],[23.577021,9.612513,119.603299],[23.893508,9.503569,119.912255],[24.213571,9.423136,120.225481],[24.537469,9.372184,120.540412],[24.865135,9.350898,120.853711],[25.195527,9.359598,121.161209],[25.525241,9.400179,121.458011],[25.846806,9.477469,121.738951],[26.147916,9.599368,121.9995],[26.413333,9.774733,122.236971],[26.629907,10.009197,122.451498],[26.792835,10.300799,122.646256],[26.909706,10.63783,122.8268],[27,11,123]]},{name:"Left microphone",a:78,b:86,r:.83,col:"a897ff",p:[[-26,13,132.2],[-25.719961,12.74573,132.065278],[-25.448949,12.481128,131.967396],[-25.194055,12.198285,131.933225],[-24.95926,11.893372,131.973577],[-24.745498,11.566961,132.08343],[-24.551819,11.222933,132.24783],[-24.376864,10.866632,132.449812],[-24.219843,10.503235,132.676146],[-24.080682,10.136891,132.919099],[-23.959593,9.770586,133.175219],[-23.856549,9.406344,133.443227],[-23.770966,9.045461,133.722422],[-23.701643,8.688665,134.011927],[-23.646886,8.336226,134.310552],[-23.604707,7.988052,134.616899],[-23.573027,7.643789,134.92954],[-23.54983,7.30292,135.247132],[-23.533274,6.964852,135.568492],[-23.521755,6.628987,135.892625],[-23.513934,6.294762,136.218719],[-23.508745,5.961682,136.546126],[-23.505377,5.629318,136.874335],[-23.503236,5.297292,137.20292],[-23.501905,4.965251,137.531503],[-23.501096,4.632831,137.8597],[-23.500616,4.299617,138.187071],[-23.500339,3.965104,138.513074],[-23.500182,3.628659,138.837005],[-23.500096,3.289481,139.157934],[-23.50005,2.946577,139.474642],[-23.500025,2.598758,139.78557],[-23.500012,2.244685,140.088795],[-23.500006,1.88295,140.382054],[-23.500003,1.512195,140.662803],[-23.500001,1.131248,140.928327],[-23.500001,.73925,141.175883],[-23.500001,.335765,141.402892],[-23.500002,-.079145,141.607164],[-23.500005,-.504911,141.787133],[-23.500012,-.940503,141.942067],[-23.500027,-1.384546,142.072207],[-23.500055,-1.835478,142.17878],[-23.500109,-2.291727,142.263864],[-23.500209,-2.751858,142.330137],[-23.500388,-3.214673,142.380562],[-23.500706,-3.679253,142.418108],[-23.501256,-4.144935,142.445556],[-23.502188,-4.611275,142.465398],[-23.503733,-5.077983,142.479821],[-23.506232,-5.544878,142.490724],[-23.510185,-6.011835,142.499777],[-23.516307,-6.478748,142.508487],[-23.525604,-6.945489,142.518291],[-23.539443,-7.411859,142.530642],[-23.559565,-7.877538,142.547078],[-23.587922,-8.342054,142.569209],[-23.626173,-8.804826,142.598576],[-23.674808,-9.265334,142.636342],[-23.732185,-9.723385,142.682887],[-23.794187,-10.179351,142.737532],[-23.855189,-10.634145,142.798605],[-23.910305,-11.088842,142.863936],[-23.957784,-11.544133,142.931531],[-24,-12,143]]},{name:"Right microphone",a:79,b:86,r:.83,col:"a897ff",p:[[26,13,132.2],[25.69823,12.767091,132.024788],[25.398261,12.523404,131.879011],[25.100854,12.260884,131.783024],[24.805225,11.976071,131.742552],[24.509342,11.670395,131.749021],[24.210809,11.348774,131.785303],[23.907787,11.017317,131.833434],[23.599475,10.681321,131.880207],[23.28604,10.344326,131.918828],[22.968237,10.008168,131.947563],[22.647018,9.673502,131.967464],[22.323284,9.34035,131.980542],[21.997772,9.008476,131.988782],[21.671042,8.677578,131.993784],[21.3435,8.347384,131.996707],[21.015428,8.017669,131.998354],[20.687025,7.688267,131.999249],[20.358421,7.359058,131.99973],[20.029706,7.029955,132.000006],[19.700946,6.700899,132.000216],[19.372189,6.371838,132.000459],[19.043488,6.042723,132.000831],[18.714903,5.713494,132.001449],[18.38652,5.384068,132.002476],[18.058465,5.054327,132.004152],[17.730926,4.724101,132.006833],[17.40418,4.393146,132.011038],[17.078626,4.061131,132.017497],[16.754825,3.727624,132.027202],[16.433543,3.392089,132.041455],[16.1158,3.053902,132.061898],[15.802929,2.71238,132.090549],[15.49664,2.366836,132.129804],[15.199074,2.016662,132.182412],[14.912807,1.661443,132.251366],[14.640782,1.301086,132.339698],[14.386124,.935943,132.450184],[14.151854,.566872,132.584985],[13.940544,.195203,132.745343],[13.753998,-.177396,132.931394],[13.593027,-.549143,133.142169],[13.457375,-.918382,133.375754],[13.345785,-1.283784,133.629565],[13.256194,-1.644472,133.900662],[13.185999,-2.000052,134.186046],[13.132325,-2.350562,134.48288],[13.092271,-2.696377,134.788638],[13.063089,-3.038096,135.101166],[13.042314,-3.376421,135.4187],[13.027845,-3.712064,135.739843],[13.017973,-4.045675,136.063527],[13.011372,-4.377806,136.388959],[13.007047,-4.708901,136.715561],[13.004274,-5.03931,137.042915],[13.002538,-5.369303,137.370715],[13.001476,-5.699099,137.698726],[13.000841,-6.028879,138.026757],[13.000471,-6.358804,138.354644],[13.000258,-6.689031,138.682224],[13.000139,-7.01972,139.009337],[13.000073,-7.351032,139.335814],[13.000038,-7.68313,139.661483],[13.000019,-8.016172,139.98617],[13.000009,-8.350309,140.30967],[13.000004,-8.685726,140.631653],[13.000002,-9.022768,140.951384],[13.000001,-9.36221,141.267196],[13,-9.705673,141.57578],[13,-10.055939,141.871733],[13,-10.416744,142.148131],[13,-10.791681,142.398622],[13,-11.182415,142.620556],[13,-11.587093,142.817574],[13,-12,143]]},{name:"Touch",a:90,b:86,r:.65,col:"39d4d4",p:[[0,-5,138],[-.256544,-5.257616,138.283918],[-.515608,-5.518068,138.563292],[-.778544,-5.783061,138.83562],[-1.045105,-6.052769,139.101135],[-1.313883,-6.326324,139.36193],[-1.583122,-6.602678,139.620422],[-1.851342,-6.881264,139.878228],[-2.117525,-7.162213,140.135842],[-2.380978,-7.446239,140.392885],[-2.641116,-7.734438,140.648474],[-2.897284,-8.028113,140.901485],[-3.148663,-8.328677,141.150667],[-3.394201,-8.637591,141.394638],[-3.632529,-8.956319,141.631807],[-3.861794,-9.286336,141.860194],[-4.079441,-9.629172,142.077203],[-4.282115,-9.986431,142.279497],[-4.46605,-10.359606,142.463354],[-4.628236,-10.749507,142.625799],[-4.768179,-11.155374,142.76633],[-4.88946,-11.574076,142.888463],[-5,-12,143]]},{name:"Cell holder",a:55,b:60,r:.86,col:"ff7451",p:[[19,32.1698824232132,55.34090795685017],[18.95030790909091,31.73852656412958,55.50666004508847],[18.90061581818182,31.349425232360517,55.681194703555924],[18.850923727272725,31.008752587275623,55.85887124782809],[18.801231636363635,30.7199387748055,56.03421397092156],[18.751539545454545,30.48477608597101,56.20426930807122],[18.701847454545454,30.303085466268904,56.36965667879235],[18.652155363636364,30.171134658212242,56.533366546020815],[18.602463272727274,30.080373820643043,56.697967430897705],[18.55277118181818,30.01817608197126,56.863063335910994],[18.50307909090909,29.97751580235656,57.027474],[18.453387,29.929764455185783,57.177096],[18.030676,29.881097412907632,57.310223],[17.598175,29.828928558315457,57.420239],[17.157478,29.774642902704077,57.502478],[16.710362,29.721384386334766,57.554184],[16.258902,29.672312740000113,57.57419],[15.805376,29.62965591813233,57.562527],[15.35215,29.59445342757865,57.519977],[14.901671,29.566716073021915,57.44751],[14.456614,29.545751488758746,57.345619],[14.020078,29.53049908383326,57.213814],[13.595574,29.51978714494106,57.050642],[13.186581,29.512512207554035,56.854485],[12.795682,29.50772323935626,56.62492],[12.423649,29.504661554715476,56.363901],[12.069037,29.5027539565192,56.076027],[11.728563,29.501593701037745,55.767686],[11.398124,29.500902918974674,55.445557],[11.073914,29.50049997922707,55.115246],[10.75318,29.50027099496213,54.780584],[10.43446,29.500141998844235,54.443603],[10.117434,29.50007299974918,54.104925],[9.802653,29.50003499994851,53.764221],[9.491289,29.50001299999,53.420577],[9.184997,29.499996999998164,53.072724],[8.885832,29.49997999999968,52.719197],[8.596173,29.499950999999946,52.358465],[8.318633,29.49989499999999,51.989081],[8.055918,29.499787,51.609824],[7.810663,29.499582,51.219834],[7.585214,29.499198,50.818708],[7.381394,29.498502,50.406557],[7.200233,29.497272,49.984007],[7.041716,29.495161,49.552145],[6.904568,29.491644,49.112419],[6.78615,29.485968,48.666524],[6.68246,29.477094,48.216294],[6.588251,29.463668,47.763672],[6.497223,29.444044,47.310768],[6.402284,29.416435,46.859983],[6.295974,29.379288,46.414124],[6.171151,29.331978,45.97635],[6.022116,29.27586,45.549827],[5.809611480780451,29.21530067832861,45.141597140568436],[5.573480684412711,29.15897741401151,44.748323753382216],[5.298175471554665,29.11902036390644,44.37283078769936],[4.993983456771759,29.109498358644508,44.01468021433188],[4.682088704316382,29.14315501208452,43.6727699178681],[4.393720689615437,29.227954789705258,43.34556624999608],[4.1647567519318205,29.364782057315157,43.03073391915961],[4.026446792544853,29.54716244857306,42.724470110925104],[3.995273112439291,29.762827566406376,42.421305301856215],[4.065809998543905,29.99603405966141,42.11487980337669]]},{name:"Power switch",a:60,b:61,r:.75,col:"ff7451",p:[[-10,32,42],[-10.099906,32.002708,42.438134],[-10.211456,31.98163,42.866512],[-10.343832,31.917966,43.276659],[-10.502293,31.80191,43.66266],[-10.688245,31.634301,44.022036],[-10.900574,31.424968,44.35565],[-11.137355,31.188493,44.666528],[-11.397057,30.939556,44.958152],[-11.678913,30.689906,45.233048],[-11.982726,30.447585,45.492163],[-12.308478,30.217685,45.734972],[-12.656013,30.003555,45.959933],[-13.024828,29.80774,46.164983],[-13.413955,29.632461,46.347941],[-13.821904,29.479659,46.506858],[-14.246652,29.350743,46.640403],[-14.685715,29.246139,46.748328],[-15.136301,29.16484,46.831877],[-15.595536,29.10418,46.893983],[-16.060722,29.06,46.939053],[-16.529522,29.027142,46.972464],[-17,29,47]]},{name:"Regulator feed",a:61,b:50,r:.8,col:"ff7451",p:[[-24,23,47],[-24.126595,22.543419,46.96494],[-24.26571,22.09232,46.92443],[-24.426985,21.651321,46.87386],[-24.615394,21.223542,46.810087],[-24.831136,20.810381,46.731664],[-25.070973,20.411727,46.638677],[-25.330119,20.02648,46.532308],[-25.5871523930307,19.643213720533943,46.41931050938473],[-25.854789909116434,19.27091731268795,46.29593261781012],[-26.117852530300162,18.90262562287132,46.16578760220253],[-26.368987173089742,18.53801241635291,46.02747669494767],[-26.601943865790478,18.18011151523528,45.875567187784256],[-26.813473051304012,17.835793971370045,45.700611082583926],[-27.005586537965097,17.514393631924566,45.49170181079297],[-27.186914481588765,17.224416332227744,45.24129266674181],[-27.37179775883923,16.969559533589717,44.95013235953517],[-27.57663539524368,16.745983400248857,44.62941790830348]]},{name:"Drive feed",a:61,b:49,r:.8,col:"ff7451",p:[[-21,23,46],[-21.083774,22.654059,45.723127],[-21.177632,22.330045,45.431907],[-21.290099,22.045199,45.116261],[-21.426982,21.808641,44.77296],[-21.590929,21.620368,44.405552],[-21.781753,21.473038,44.02194],[-21.997248,21.355578,43.631042],[-22.234056,21.256715,43.240155],[-22.488278,21.166964,42.853831],[-22.755752,21.078843,42.474124],[-23.0321,20.986065,42.101481],[-23.312669,20.88262,41.735703],[-23.592429,20.762259,41.376708],[-23.86591,20.618528,41.02504],[-24.127245,20.445253,40.682151],[-24.370351,20.237304,40.350413],[-24.60680460850463,19.98320617390008,40.02855158572323],[-24.81312893817026,19.69105466175689,39.723702862316834],[-24.99651403927759,19.358392851888492,39.434380547478455],[-25.15655864670669,18.990879921381367,39.158224137464835],[-25.292112926661186,18.599139457109732,38.889157563896106],[-25.40000854909496,18.19837412667725,38.61790656423171],[-25.47475763445764,17.805938101703138,38.334655544498325],[-25.509880893325075,17.436808453544977,38.03337463504652],[-25.50073110540609,17.098572383646665,37.71572950629733],[-25.44795361800168,16.788559690526398,37.391803042928544]]},{name:"Motor rail",a:49,b:57,r:.87,col:"ff7451",p:[[-28.79686339717792,-16.05675596637594,37.46677720280227],[-28.585727497303267,-16.17944709395056,37.77499988731332],[-28.383056405593468,-16.39927945526782,38.05891139971587],[-28.179507401252543,-16.715577968032747,38.29798424090929],[-27.966266608286073,-17.106374567046224,38.48258687073212],[-27.737067220072348,-17.538568912022082,38.61444101593275],[-27.489064299987064,-17.98018130522317,38.70336259712279],[-27.222509498895217,-18.408998134880516,38.76231528924815],[-26.939688577644304,-18.814960764806003,38.80312472028583],[-26.64375937939631,-19.1975198896144,38.83424186585565],[-26.341589,-19.578372,38.861087],[-26.026296,-19.918741,38.884166],[-25.706918,-20.255778,38.905066],[-25.384338,-20.590031,38.923404],[-25.05924,-20.922034,38.938626],[-24.732095,-21.252167,38.950204],[-24.403154,-21.580601,38.957649],[-24.072455,-21.907264,38.960438],[-23.739822,-22.231822,38.957886],[-23.404892,-22.553655,38.949042],[-23.067144,-22.871824,38.932602],[-22.725956,-23.185046,38.90686],[-22.380683,-23.491651,38.869713],[-22.030747,-23.789565,38.818697],[-21.675763,-24.076306,38.751098],[-21.315653,-24.349043,38.664124],[-20.950764,-24.604733,38.555158],[-20.581927,-24.840351,38.422065],[-20.210444,-25.053204,38.263485],[-19.837966,-25.241282,38.07908],[-19.466293,-25.403555,37.869623],[-19.097121,-25.54013,37.63692],[-18.731829,-25.652217,37.383556],[-18.371337,-25.741905,37.112546],[-18.01607,-25.811837,36.826982],[-17.666015,-25.864868,36.529763],[-17.320823,-25.903767,36.223433],[-16.979934,-25.931025,35.910128],[-16.642673,-25.94874,35.591596],[-16.30833,-25.958598,35.269248],[-15.976221,-25.961918,34.944229],[-15.645779,-25.959787,34.617448],[-15.316765000082471,-25.92804403476613,34.2978368124845],[-14.989739000162785,-25.89392521180672,33.97701778892257],[-14.666859000296617,-25.842282114845958,33.65980803193625],[-14.352773000498914,-25.7710524558533,33.34544498919942],[-14.054898000774669,-25.681570398193735,33.03041328162184],[-13.782144001110357,-25.580524966244873,32.70820196476897],[-13.541866001469147,-25.480634064192184,32.3705599412116],[-13.336193001794419,-25.39905698879221,32.01010441825311],[-13.159739002023201,-25.35330451843748,31.623219932936514],[-13.00000000210577,-25.355708486857775,31.21195063625614]]},{name:"Pan lead",a:64,b:56,r:.85,col:"ffc561",p:[[-16.88,-.00021266360290218923,35.1775],[-17.237629192081876,.21488166520267088,35.1775],[-17.595258384163753,.44255057374924334,35.1775],[-17.952887576245633,.6934568717928667,35.1775],[-18.31051676832751,.9747981010869226,35.1775],[-18.668145960409387,1.289807697043903,35.1775],[-19.036808728366818,1.6381318493375843,35.06],[-19.31659298786725,2.01667590888301,34.80905891829961],[-19.514530274211904,2.420546456905069,34.6937049854649],[-19.64613470461811,2.8439957533459994,34.586483668760216],[-19.74811386029286,3.2813659212445945,34.48123553294057],[-19.790923939171602,3.7278980223475267,34.394571090802366],[-19.821225328851515,4.180149088325447,34.315297597848726],[-19.843604806140466,4.635944134278131,34.24522190694742],[-19.85952513100553,5.094017165600773,34.18527218288265],[-19.86820817141154,5.553583182221129,34.135397602277536],[-19.867628909722185,6.014012181122359,34.094665876666646],[-19.85527248675961,6.474636157342433,34.06148951364461],[-19.828543059868526,6.9346511036038665,34.03384442873689],[-19.784946613534057,7.3930670088002834,34.00945065449635],[-19.722147996958768,7.848670855094393,33.9858869185402],[-19.638032568113452,8.300005612904492,33.960647152694456],[-19.530815852451024,8.74537323208886,33.93117780917649],[-19.39921103904374,9.18288562619025,33.894902298740995],[-19.24263173633463,9.610571644128886,33.849295793440625],[-19.06133919627935,10.026540019209154,33.79200157421408],[-18.85648836231972,10.429149278149481,33.720989173913466],[-18.63001410380634,10.817143580559884,33.634723049827045],[-18.384359028133794,11.18970543907094,33.53228701350422],[-18.122115007212823,11.546418236824088,33.41345900346216],[-17.84566000174926,11.887150400937177,33.278741000839645],[-17.556865000401306,12.211911988336867,33.129355000192625],[-17.25691400008709,12.520699259126761,32.9672220000418],[-16.946246000017876,12.813371495988765,32.794918000008586],[-16.624611000003473,13.089556797279922,32.61560600000167],[-16.29124500000064,13.34860077052989,32.432913000000305],[-15.94510300000011,13.589538896222166,32.25076700000005],[-15.585144000000017,13.811106101371598,32.07318200000001],[-15.210598000000003,14.011775270772187,31.904019],[-14.82119,14.189842744836094,31.746742],[-14.417276,14.343523650622707,31.604178],[-13.999869,14.471053988948862,31.478323],[-13.570544,14.570771618282858,31.370196],[-13.131253,14.641210153893402,31.279802],[-12.684094,14.681239533063815,31.206204],[-12.231084,14.690308591004523,31.147724],[-11.773988,14.668823717282907,31.102229],[-11.31422,14.618663464726149,31.06743],[-10.852828,14.543720673467027,31.041139],[-10.390529,14.450331987370943,31.021441],[-9.927774,14.347378213355979,31.006779],[-9.464819,14.245865266785058,30.995967],[-9.001791,14.15791378967773,30.988156],[-8.538759,14.095214846357901,30.982736],[-8.075781,14.067214707564224,30.979213],[-7.612946,14.079452066464228,30.977063],[-7.150381,14.132560906536249,30.975635],[-6.688244,14.222336943939025,30.974129],[-6.226714,14.340930787425481,30.971663],[-5.766004,14.478846616015856,30.967385],[-5.306403,14.62711242057182,30.960584],[-4.848342,14.779008283655685,30.950761],[-4.392464,14.930980509184499,30.937629],[-3.93968,15.082671508500175,30.921076],[-3.491233,15.23622257470553,30.900988],[-3.048801,15.395100505796428,30.876853],[-2.614767,15.562693561235221,30.846957],[-2.19268,15.74088943521497,30.807164],[-1.787769,15.928920386960383,30.749661],[-1.406975,16.122898599633473,30.662696],[-1.057774,16.316537971344903,30.532565],[-.745612,16.50317429412745,30.348189],[-.470836,16.678411358745198,30.106691],[-.22675,16.842090154493572,29.817109],[-19303476329794842e-76,16.998513550315106,29.5]]},{name:"Driver control",a:56,b:57,r:.9,col:"39d4d4",p:[[-10,17,29.5],[-9.827791,17.16778,29.86168],[-9.640566,17.341219,30.208045],[-9.426477,17.520787,30.529258],[-9.17913,17.698855,30.823791],[-8.898205,17.86051,31.097221],[-8.588224,17.987783,31.35787],[-8.256168,18.065235,31.612074],[-7.909042,18.084371,31.861743],[-7.552182,18.045477,32.104936],[-7.188508,17.956911,32.338118],[-6.818565,17.832687,32.558245],[-6.441159,17.68921,32.763622],[-6.054338,17.541974,32.953602],[-5.656388,17.402951,33.127816],[-5.246546,17.279193,33.285628],[-4.825242,17.172732,33.426114],[-4.39396,17.081476,33.548436],[-3.954861,17.000572,33.652282],[-3.510414,16.923783,33.738123],[-3.063127,16.844586,33.8072],[-2.615428,16.756886,33.861325],[-2.169642,16.655422,33.902623],[-1.72799,16.535961,33.933293],[-1.29257,16.395415,33.955447],[-.86526,16.231915,33.970995],[-.447592,16.044841,33.981588],[-.040612,15.834752,33.988596],[.355197,15.603189,33.993101],[.739914,15.352379,33.99592],[1.114106,15.08491,33.99764],[1.478707,14.803449,33.998665],[1.834889,14.510552,33.999262],[2.183943,14.208545,33.999602],[2.527177,13.899474,33.99979],[2.865826,13.58507,33.999891],[3.200982,13.266745,33.999945],[3.533559,12.945606,33.999973],[3.864275,12.622484,33.999987],[4.193672,12.297981,33.999994],[4.52214,11.97252,33.999997],[4.849943,11.64638,33.999999],[5.177241,11.319729,34],[5.504099,10.992637,34],[5.83049,10.665082,34],[6.156293,10.336948,34],[6.481284,10.008023,34],[6.80511,9.677977,34],[7.127259,9.346343,34],[7.447016,9.01249,34],[7.763407,8.675598,34],[8.075157,8.334649,34],[8.380663,7.988453,34],[8.67799,7.635704,34],[8.9649,7.275069,34],[9.238893,6.90529,34],[9.497295,6.525293,34],[9.737393,6.134311,34],[9.956649,5.731991,34],[10.152977,5.318483,34],[10.32503,4.894457,34],[10.472407,4.461045,34],[10.595703,4.019695,34],[10.696399,3.57198,34],[10.776625,3.119417,34],[10.838887,2.663339,34],[10.885818,2.204832,34],[10.919967,1.744723,34],[10.943639,1.283609,34],[10.958743,.821903,34],[10.966685,.359883,34],[10.968271,-.102257,34],[10.963668,-.56436,34],[10.952401,-1.026259,34],[10.933399,-1.487731,34],[10.905052,-1.948448,34],[10.865295,-2.407924,34],[10.811706,-2.86546,34],[10.741638,-3.320108,34],[10.652426,-3.770653,34],[10.541657,-4.215663,34],[10.407483,-4.65359,34],[10.248886,-5.082933,34],[10.065816,-5.502408,34],[9.859171,-5.911104,34],[9.630631,-6.308568,34],[9.382424,-6.694832,34],[9.117089,-7.070389,34],[8.837274,-7.436112,34],[8.545562,-7.793153,34],[8.244352,-8.142812,34],[7.935746,-8.486406,34],[7.621489,-8.825146,34],[7.302938,-9.160044,34],[6.981073,-9.491873,34],[6.656531,-9.821142,34],[6.32964,-10.148097,34],[6.00044,-10.472709,34],[5.668694,-10.794661,34],[5.33389,-11.113312,34],[4.995248,-11.427676,33.999999],[4.651754,-11.736399,33.999998],[4.302216,-12.037769,33.999995],[3.945348,-12.329731,33.99999],[3.579879,-12.609941,33.999978],[3.20466,-12.875824,33.999955],[2.818783,-13.124696,33.999909],[2.421704,-13.353945,33.99982],[2.013343,-13.561293,33.999656],[1.594141,-13.745099,33.999358],[1.165039,-13.904618,33.998836],[.727365,-14.040148,33.997945],[.282662,-14.153006,33.996466],[-.167499,-14.245386,33.994071],[-.621672,-14.320145,33.990285],[-1.078607,-14.380606,33.984439],[-1.537274,-14.430396,33.975637],[-1.996814,-14.473318,33.962725],[-2.456463,-14.513251,33.944285],[-2.915452,-14.554063,33.918638],[-3.3729,-14.599555,33.883887],[-3.827708,-14.653405,33.837996],[-4.278495,-14.719103,33.778937],[-4.723591,-14.799836,33.704912],[-5.161111,-14.898319,33.614611],[-5.589114,-15.016592,33.507468],[-6.005771,-15.155836,33.383762],[-6.409427,-15.316174,33.244474],[-6.798418,-15.4964,33.090707],[-7.17053,-15.693521,32.922607],[-7.522267,-15.902244,32.738003],[-7.848518,-16.114864,32.531515],[-8.143417,-16.322251,32.295344],[-8.402663,-16.516146,32.022308],[-8.626448,-16.692031,31.710136],[-8.821348,-16.851071,31.364668],[-9,-17,31]]},{name:"Range",a:62,b:56,r:.75,col:"39d4d4",p:[[8,-30,44],[8,-29.537102,44],[8,-29.074203,44],[8,-28.611305,44],[8,-28.148406,44],[8,-27.685508,44],[8,-27.22261,44],[8,-26.759711,44],[8,-26.296813,44],[8,-25.833915,44],[8,-25.371016,44],[8,-24.908118,44],[8,-24.445219,44],[8,-23.982321,44],[8,-23.519423,44],[8,-23.056524,44],[8,-22.593626,44],[8,-22.130727,44],[8.000001,-21.667829,43.999999],[8.000003,-21.204931,43.999997],[8.000007,-20.742032,43.999992],[8.000016,-20.279134,43.999983],[8.000033,-19.816236,43.999965],[8.000068,-19.353337,43.999929],[8.000132,-18.890439,43.999863],[8.000251,-18.427541,43.99974],[8.000466,-17.964643,43.999518],[8.000841,-17.501746,43.999127],[8.001484,-17.038852,43.998455],[8.002559,-16.575964,43.997326],[8.00432,-16.113091,43.995468],[8.007133,-15.65025,43.992481],[8.011521,-15.187476,43.98779],[8.018185,-14.724836,43.98061],[8.028041,-14.262452,43.969892],[8.042239,-13.800534,43.954284],[8.062179,-13.339434,43.932085],[8.089485,-12.879699,43.901225],[8.125931,-12.422136,43.859304],[8.173283,-11.967844,43.803706],[8.233078,-11.518208,43.731791],[8.306374,-11.074825,43.641143],[8.393523,-10.639367,43.529806],[8.494022,-10.213389,43.396472],[8.606458,-9.798109,43.240606],[8.728562,-9.394208,43.062486],[8.857354,-9.001681,42.863185],[8.989378,-8.619766,42.644507],[9.120996,-8.246974,42.408899],[9.248693,-7.881197,42.159343],[9.369361,-7.51989,41.899254],[9.480501,-7.160281,41.632366],[9.580323,-6.799563,41.362641],[9.667769,-6.435057,41.094202],[9.742461,-6.064344,40.83127],[9.804631,-5.685384,40.578063],[9.855024,-5.29664,40.338632],[9.894786,-4.897183,40.116617],[9.925325,-4.486758,39.914993],[9.948171,-4.065754,39.73585],[9.964827,-3.6351,39.580275],[9.976666,-3.19609,39.448338],[9.984873,-2.750203,39.339175],[9.990417,-2.29893,39.251128],[9.994066,-1.843643,39.181947],[9.996406,-1.385513,39.128998],[9.997869,-.925472,39.0895],[9.998761,-.464212,39.06074],[9.999293,-.002213,39.040247],[9.999604,.460211,39.0259],[9.999782,.922867,39.015946],[9.999882,1.385645,39.008963],[9.999936,1.848482,39.003787],[9.999962,2.311341,38.99942],[9.999972,2.774197,38.994946],[9.99997,3.237022,38.989425],[9.999955,3.699775,38.981805],[9.99992,4.162379,38.970833],[9.999853,4.624707,38.954983],[9.99973,5.086542,38.932422],[9.99951,5.547541,38.900986],[9.999129,6.007179,38.8582],[9.99848,6.464702,38.801333],[9.997397,6.919092,38.727523],[9.995629,7.369063,38.633998],[9.992818,7.813131,38.51837],[9.988464,8.249727,38.378941],[9.981905,8.677361,38.214925],[9.972283,9.094782,38.026539],[9.958523,9.501106,37.814927],[9.939312,9.895882,37.581998],[9.913095,10.279104,37.330213],[9.878116,10.651151,37.062375],[9.832491,11.012702,36.781449],[9.774329,11.364615,36.490403],[9.70187,11.707798,36.192082],[9.613596,12.043096,35.8891],[9.508325,12.371203,35.583765],[9.385276,12.692633,35.278047],[9.244117,13.007745,34.973565],[9.08501,13.316809,34.671593],[8.908614,13.620081,34.373079],[8.716028,13.917876,34.07867],[8.508671,14.210605,33.788769],[8.288101,14.498776,33.503619],[8.055845,14.782986,33.223399],[7.813281,15.063896,32.948308],[7.561602,15.342212,32.678605],[7.301889,15.618633,32.414568],[7.035342,15.893738,32.156282],[6.763735,16.167697,31.903173],[6.490103,16.439769,31.653224],[6.219463,16.707643,31.40207],[5.959016,16.967053,31.142563],[5.717126,17.212296,30.865681],[5.500858,17.43804,30.563191],[5.312883,17.641916,30.23128],[5.14935,17.826592,29.873308],[5,18,29.5]]},{name:"IMU",a:59,b:56,r:.75,col:"39d4d4",p:[[-4,16,56.5],[-4.103337,15.703708,56.738819],[-4.221293,15.397947,56.939389],[-4.365483,15.078558,57.07283],[-4.542599,14.749208,57.125047],[-4.754149,14.420131,57.09642],[-4.997608,14.104393,56.997054],[-5.268152,13.81402,56.840737],[-5.560182,13.557695,56.64047],[-5.868257,13.340273,56.406587],[-6.187553,13.163419,56.146822],[-6.514042,13.026597,55.867118],[-6.844535,12.927967,55.572326],[-7.176636,12.865087,55.266567],[-7.508615,12.835381,54.953339],[-7.839235,12.836423,54.635541],[-8.167578,12.866052,54.315508],[-8.492903,12.922401,53.995068],[-8.814547,13.003835,53.675606],[-9.131872,13.108848,53.358107],[-9.444251,13.235921,53.043182],[-9.751076,13.383371,52.731054],[-10.05178,13.549229,52.421526],[-10.345842,13.731168,52.113956],[-10.632772,13.926507,51.80724],[-10.912042,14.13227,51.499828],[-11.182998,14.345269,51.189767],[-11.444756,14.562155,50.874776],[-11.696124,14.779445,50.552361],[-11.935584,14.993554,50.21999],[-12.161342,15.200862,49.875332],[-12.371451,15.397845,49.516515],[-12.563999,15.581268,49.14236],[-12.737323,15.74839,48.752526],[-12.890222,15.89717,48.347527],[-13.022138,16.026412,47.928637],[-13.133253,16.135836,47.497687],[-13.224499,16.226049,47.056813],[-13.297467,16.298426,46.608203],[-13.354245,16.354916,46.15388],[-13.397201,16.397821,45.695562],[-13.428764,16.42956,45.234598],[-13.451205,16.452458,44.771976],[-13.466474,16.46859,44.308368],[-13.476093,16.479699,43.844206],[-13.481102,16.487173,43.379756],[-13.482056,16.492080999999985,42.915178],[-13.479032,16.49522299999988,42.450582],[-13.471625,16.497182999998987,41.986069],[-13.45895,16.498374999992222,41.521766],[-13.439614,16.499082999944786,41.057872],[-13.411726,16.499493999638158,40.594701],[-13.372931,16.499728997810994,40.132736],[-13.320529,16.499860987775435,39.672679],[-13.251665,16.499934936980303,39.215481],[-13.163583,16.499977700100523,38.762343],[-13.053887,16.500008682557887,38.314675],[-12.920767,16.50003765750879,37.874009],[-12.763177,16.5000710008042,37.441864],[-12.580929,16.500102890509712,37.019597],[-12.374711,16.500091545337234,36.608242],[-12.146012,16.499903831662614,36.208382],[-11.896979,16.499191377504868,35.820071],[-11.630187,16.497188049731108,35.442847],[-11.348383,16.49241224222231,35.07583],[-11.054221,16.482377218744567,34.71789],[-10.750042,16.46352434535175,34.367845],[-10.437742,16.431689284284214,34.024639],[-10.118712,16.38340845513801,33.687473],[-9.793853,16.31802651294399,33.355887],[-9.463628,16.239973242535893,33.029807],[-9.128167,16.16003225740022,32.70953],[-8.787493,16.094359478178923,32.395602],[-8.441973,16.0607829140747,32.088476],[-8.093078,16.073339,31.787813],[-7.744358,16.137259914074697,31.491486],[-7.40206,16.246762478178923,31.19473],[-7.074525,16.386851257400224,30.890339],[-6.769802,16.538379242535893,30.570602],[-6.492087,16.684055512943992,30.2306],[-6.238778,16.81282245513801,29.871232],[-6,16.921119284284213,29.5]]},{name:"Left encoder",a:19,b:56,r:.7,col:"39d4d4",p:[[-6,13.5,24],[-5.959453,13.914185,24.010242],[-5.946237,14.329907,24.022623],[-5.978157,14.747903,24.03925],[-6.059531,15.167671,24.062195],[-6.184067,15.58754,24.09351],[-6.341283,16.005068,24.13525],[-6.521956,16.417546,24.189439],[-6.720327,16.822376,24.257972],[-6.933596,17.217315,24.342445],[-7.16046,17.600617,24.443979],[-7.399912,17.971119,24.56306],[-7.650723,18.328297,24.69945],[-7.911408,18.672263,24.852155],[-8.180414,19.003716,25.019477],[-8.456314,19.323823,25.199135],[-8.737889,19.634051,25.388492],[-9.02397,19.935892,25.58496],[-9.312935,20.230415,25.786664],[-9.601793,20.51756,25.993413],[-9.885022,20.795274,26.207803],[-10.153813,21.058912,26.435859],[-10.396832,21.301713,26.686295],[-10.603313,21.516959,26.967755],[-10.767919,21.701464,27.284556],[-10.895083,21.858778,27.632908],[-11,22,28]]},{name:"Left drive",a:19,b:57,r:.7,col:"ff7451",p:[[-7,13.5,19],[-7.271398,13.835333,19.112933],[-7.556612,14.154022,19.228982],[-7.865948,14.443182,19.349888],[-8.20411,14.696104,19.475318],[-8.570249,14.912467,19.603089],[-8.959837,15.096467,19.730035],[-9.367167,15.253984,19.852966],[-9.78725,15.390217,19.969358],[-10.216552,15.50861,20.077675],[-10.652815,15.610974,20.177472],[-11.094521,15.698191,20.269405],[-11.540421,15.770923,20.355195],[-11.98927,15.830046,20.437532],[-12.439741,15.876807,20.519905],[-12.890405,15.912773,20.606345],[-13.339733,15.939685,20.701109],[-13.786107,15.959288,20.808345],[-14.227826,15.973194,20.93178],[-14.663164,15.982798,21.074443],[-15.090457,15.98925,21.238443],[-15.508256,15.99346,21.424826],[-15.91549,15.996124,21.633516],[-16.311596,15.997758,21.863403],[-16.696577,15.998727,22.112552],[-17.070958,15.999278,22.378513],[-17.435662,15.99957,22.658644],[-17.791866,15.999695,22.95037],[-18.140854,15.999695,23.251348],[-18.483909,15.999575,23.559541],[-18.822229,15.999301,23.873243],[-19.156866,15.998802,24.191073],[-19.488684,15.99795,24.511967],[-19.818326,15.996539,24.835156],[-20.146209,15.994258,25.160147],[-20.472527,15.990652,25.486688],[-20.797251,15.985075,25.814737],[-21.120135,15.976647,26.144435],[-21.440693,15.964183,26.476078],[-21.758168,15.946127,26.810092],[-22.071478,15.920467,27.146988],[-22.379164,15.884683,27.487288],[-22.679352,15.835736,27.831405],[-22.969746,15.77014,28.17947],[-23.247688,15.68411,28.531128],[-23.510262,15.573787,28.885324],[-23.754475,15.435507,29.240137],[-23.977501,15.266107,29.592696],[-24.176976,15.063235,29.93922],[-24.351292,14.825621,30.275214],[-24.499827,14.553247,30.595804],[-24.623049,14.247376,30.89617],[-24.722463,13.910423,31.172],[-24.800418,13.545703,31.419901],[-24.859813,13.157101,31.63769],[-24.903785,12.748734,31.824548],[-24.935431,12.324638,31.981032],[-24.957586,11.88853,32.108933],[-24.9727,11.443627,32.211008],[-24.982765,10.992559,32.290609],[-24.989324,10.537351,32.351308],[-24.993512,10.079475,32.396577],[-24.996135,9.619947,32.429583],[-24.997744,9.159432,32.453087],[-24.998711,8.69835,32.469421],[-24.999278,8.236955,32.480492],[-24.999604,7.775394,32.487814],[-24.999786,7.31375,32.492546],[-24.999886,6.852065,32.495536],[-24.99994,6.390362,32.497385],[-24.999969,5.92865,32.498503],[-24.999984,5.466935,32.499162],[-24.999992,5.005218,32.499542],[-24.999997,4.543501,32.499755],[-24.999999,4.081784,32.499871],[-24.999999,3.620067,32.499934],[-25,3.158349,32.499967],[-25,2.696632,32.499984],[-25,2.234915,32.499992],[-25,1.773197,32.499997],[-25,1.31148,32.499999],[-25,.849763,32.499999],[-25,.388045,32.5],[-25,-.073672,32.5],[-25,-.535389,32.5],[-24.999999,-.997107,32.499999],[-24.999998,-1.458824,32.499998],[-24.999996,-1.920541,32.499996],[-24.999991,-2.382259,32.499991],[-24.999981,-2.843976,32.499982],[-24.99996,-3.305694,32.499962],[-24.999921,-3.767411,32.499926],[-24.999847,-4.229128,32.499858],[-24.999711,-4.690845,32.499734],[-24.999465,-5.152562,32.499511],[-24.99903,-5.614277,32.49912],[-24.998282,-6.07599,32.498454],[-24.997028,-6.537695,32.497346],[-24.994976,-6.999385,32.495553],[-24.991696,-7.461041,32.492722],[-24.986572,-7.922623,32.488357],[-24.978741,-8.384062,32.481784],[-24.967046,-8.845226,32.472134],[-24.950004,-9.305897,32.458337],[-24.925792,-9.76572,32.439154],[-24.892263,-10.224159,32.413235],[-24.846982,-10.680445,32.379208],[-24.787315,-11.133534,32.335805],[-24.710558,-11.582106,32.282027],[-24.614146,-12.02462,32.217338],[-24.495918,-12.459434,32.141854],[-24.354379,-12.885,32.056482],[-24.188889,-13.300065,31.962939],[-23.999725,-13.703848,31.863643],[-23.787991,-14.096121,31.761495],[-23.555436,-14.477207,31.659596],[-23.304231,-14.84789,31.560979],[-23.036767,-15.209285,31.468371],[-22.755497,-15.562693,31.384024],[-22.462817,-15.90947,31.3096],[-22.160968,-16.250921,31.246138],[-21.851967,-16.588211,31.194118],[-21.537543,-16.922319,31.153597],[-21.219106,-17.254,31.124402],[-20.897751,-17.583784,31.10631],[-20.574287,-17.911985,31.099184],[-20.249274,-18.238708,31.103035],[-19.923062,-18.563855,31.118038],[-19.595811,-18.887124,31.144493],[-19.267494,-19.207991,31.182765],[-18.937878,-19.525691,31.233167],[-18.606493,-19.839209,31.295806],[-18.272593,-20.147277,31.370361],[-17.935126,-20.448395,31.455859],[-17.592735,-20.740858,31.550476],[-17.243802,-21.022781,31.651432],[-16.88655,-21.29211,31.755001],[-16.519228,-21.546639,31.856651],[-16.14036,-21.784059,31.951306],[-15.749069,-22.002083,32.033697],[-15.345459,-22.198634,32.098688],[-14.931114,-22.372088,32.141358],[-14.509711,-22.521501,32.156608],[-14.087654,-22.646757,32.138288],[-13.674189,-22.748637,32.078504],[-13.280238,-22.828841,31.96831],[-12.915487,-22.890021,31.800671],[-12.584449,-22.935799,31.575058],[-12.283381,-22.970712,31.301291],[-12,-23,31]]},{name:"Left edge",a:16,b:56,r:.68,col:"39d4d4",p:[[-20.499999996751974,10.973585900742005,6.801569496819536],[-20.494124996879332,11.312574612388199,7.103400843799459],[-20.486709997232214,11.649621389376163,7.395068194759814],[-20.47623099773393,11.981341508273207,7.684076265989042],[-20.46118799828734,12.30561104557334,7.977618068591111],[-20.44011199880512,12.621425795925921,8.280999273847181],[-20.411563999230452,12.928214766665198,8.597147409100137],[-20.374176999542488,13.225114351688468,8.92700376102785],[-20.326736999748913,13.510594064912818,9.270302277632922],[-20.268340999872795,13.782485520987525,9.626279246628595],[-20.19858,14.038726,9.990423],[-20.117717,14.27548,10.371534],[-20.026813,14.491324,10.762138],[-19.92777,14.684389,11.162322],[-19.823247,14.853624,11.571852],[-19.716459,14.998974,11.990206],[-19.610863,15.121476,12.416629],[-19.509791,15.223248,12.850182],[-19.41611,15.307355,13.289805],[-19.331967,15.377586,13.734379],[-19.258678,15.438217,14.18277],[-19.196734,15.493812,14.633844],[-19.145901,15.549078,15.086462],[-19.105372,15.608753,15.539433],[-19.07392,15.67747,15.991469],[-19.050057,15.759578,16.44114],[-19.032165,15.858944,16.88686],[-19.018604,15.978758,17.326908],[-19.007776,16.121388,17.759481],[-18.998122,16.288307,18.18278],[-18.988087,16.48008,18.595114],[-18.97603,16.696439,18.994979],[-18.96015,16.936399,19.381118],[-18.938412,17.198423,19.75252],[-18.908515,17.480609,20.108356],[-18.867893,17.780862,20.447845],[-18.813768,18.097034,20.770099],[-18.743251,18.426999,21.073977],[-18.653517,18.768637,21.358041],[-18.542029,19.119775,21.620622],[-18.40681,19.478125,21.860029],[-18.246696,19.841269,22.074848],[-18.061523,20.206749,22.264289],[-17.852195,20.572224,22.428504],[-17.620599,20.935665,22.568782],[-17.369376,21.295524,22.687567],[-17.101599,21.65082,22.788303],[-16.820457,22.001124,22.87516],[-16.529014,22.346458,22.952748],[-16.230092,22.687153,23.02588],[-15.926261,23.023687,23.099384],[-15.619895,23.356554,23.177957],[-15.313252,23.686153,23.266028],[-15.008547,24.012708,23.367621],[-14.708007,24.336222,23.486249],[-14.413892,24.656446,23.624848],[-14.128502,24.972873,23.785746],[-13.854147,25.284742,23.970652],[-13.593096,25.591057,24.180663],[-13.347497,25.890589,24.416267],[-13.119294,26.181859,24.677381],[-12.910177,26.463024,24.963424],[-12.721592,26.73165,25.273469],[-12.554795,26.984411,25.606453],[-12.410838,27.217025,25.961339],[-12.290281,27.42488,26.337071],[-12.192562,27.604604,26.732165],[-12.115222,27.756203,27.144067],[-12.053398,27.884668,27.568613],[-12,28,28]]},{name:"Right encoder",a:35,b:56,r:.7,col:"39d4d4",p:[[6,13.5,24],[5.654794,13.815215,24.000369],[5.314437,14.135819,24.002623],[4.981687,14.464999,24.0084],[4.656608,14.803,24.019025],[4.337661,15.148058,24.03568],[4.023402,15.49805,24.059715],[3.713635,15.851656,24.092909],[3.409602,16.208593,24.137568],[3.113597,16.569227,24.196417],[2.828489,16.934037,24.272361],[2.557349,17.303243,24.368173],[2.303193,17.676633,24.486156],[2.068724,18.053555,24.627831],[1.856089,18.43301,24.793678],[1.666707,18.813812,24.983037],[1.50122,19.194649,25.194218],[1.359645,19.573901,25.424968],[1.241679,19.949036,25.673308],[1.146997,20.315687,25.938648],[1.075321,20.667058,26.222635],[1.026091,20.994646,26.528923],[.997816,21.290863,26.861347],[.987462,21.552779,27.221009],[.990254,21.785024,27.603811],[1,22,28]]},{name:"Right drive",a:35,b:57,r:.7,col:"ff7451",p:[[7,13.5,19],[7.277604,13.8108,19.121267],[7.56856,14.093335,19.250453],[7.881907,14.323438,19.393727],[8.219651,14.484234,19.554448],[8.576533,14.567556,19.733165],[8.942087,14.573204,19.928531],[9.303772,14.506673,20.138531],[9.649774,14.376557,20.361419],[9.970656,14.192583,20.596069],[10.25987,13.964459,20.841862],[10.513605,13.70131,21.098388],[10.730436,13.411385,21.365207],[10.910984,13.101927,21.641717],[11.05755,12.779092,21.927143],[11.173675,12.447891,22.220571],[11.263611,12.112173,22.52101],[11.331804,11.77467,22.827449],[11.382482,11.43714,23.138907],[11.419407,11.100566,23.454473],[11.445773,10.765374,23.773319],[11.46421,10.431623,24.094713],[11.476825,10.099154,24.418012],[11.485272,9.767695,24.742656],[11.49081,9.436916,25.068154],[11.494372,9.106461,25.394058],[11.496619,8.775952,25.719938],[11.49801,8.444967,26.045336],[11.498853,8.113014,26.369724],[11.499353,7.779501,26.692452],[11.499642,7.443702,27.012698],[11.499806,7.104725,27.329399],[11.499898,6.761496,27.641194],[11.499947,6.412765,27.946367],[11.499973,6.05716,28.24284],[11.499987,5.693284,28.528211],[11.499994,5.319858,28.79985],[11.499997,4.935856,29.055037],[11.499999,4.540639,29.291137],[11.5,4.134027,29.505799],[11.5,3.716346,29.697165],[11.5,3.288394,29.864086],[11.5,2.851365,30.006287],[11.5,2.406714,30.124457],[11.5,1.955995,30.220196],[11.5,1.500704,30.295835],[11.5,1.042151,30.354144],[11.5,.581389,30.398026],[11.5,.119203,30.430267],[11.5,-.343859,30.45338],[11.5,-.807436,30.469532],[11.499999,-1.271305,30.480529],[11.499999,-1.735329,30.487826],[11.499997,-2.199435,30.492548],[11.499992,-2.663579,30.495535],[11.499984,-3.127742,30.497383],[11.499967,-3.591912,30.4985],[11.499935,-4.056086,30.499161],[11.499874,-4.520262,30.499541],[11.499759,-4.984438,30.499755],[11.49955,-5.448614,30.499873],[11.499177,-5.912789,30.499938],[11.498528,-6.376963,30.499975],[11.497425,-6.841134,30.500002],[11.4956,-7.305297,30.50003],[11.492656,-7.769443,30.50007],[11.488017,-8.233551,30.500138],[11.480874,-8.697583,30.500259],[11.470119,-9.161463,30.500473],[11.454299,-9.625059,30.500846],[11.431595,-10.088148,30.501479],[11.399838,-10.550378,30.502531],[11.356562,-11.01122,30.504239],[11.299086,-11.469918,30.506949],[11.224643,-11.925455,30.511154],[11.130561,-12.376542,30.517537],[11.014514,-12.821661,30.527001],[10.874793,-13.259164,30.54069],[10.710578,-13.687438,30.559975],[10.522088,-14.105078,30.586416],[10.310582,-14.511043,30.621692],[10.078194,-14.904738,30.667512],[9.827669,-15.286028,30.725512],[9.562072,-15.65518,30.79713],[9.284523,-16.012797,30.883462],[8.997977,-16.35974,30.985085],[8.705049,-16.697082,31.101889],[8.407873,-17.026068,31.232924],[8.108013,-17.348094,31.37633],[7.806416,-17.664666,31.529341],[7.50343,-17.977353,31.688344],[7.198886,-18.287722,31.848974],[6.892235,-18.597251,32.006222],[6.582726,-18.907217,32.154613],[6.269608,-19.218544,32.288487],[5.952314,-19.531668,32.402406],[5.630599,-19.846439,32.491625],[5.304582,-20.162099,32.552543],[4.974714,-20.477343,32.583012],[4.64176,-20.790397,32.58234],[4.306904,-21.099011,32.550839],[3.972139,-21.400299,32.488829],[3.64088,-21.69047,32.395272],[3.318404,-21.964763,32.266711],[3.011382,-22.218057,32.097603],[2.726025,-22.446426,31.882823],[2.465233,-22.649232,31.621772],[2.226196,-22.830712,31.32201],[2,-23,31]]},{name:"Right edge",a:32,b:56,r:.68,col:"39d4d4",p:[[20.49999998769134,10.973585901680169,6.80156949637729],[20.49373798817397,11.315398613289574,7.106089843374553],[20.48586998951125,11.655155390175613,7.400550194382956],[20.47481299141254,11.989372508927742,7.692538265680496],[20.459025993509737,12.315858046068024,7.989295068357919],[20.437012995471896,12.633568796271053,8.296143273684487],[20.407333997083736,12.941914766887473,8.615993408995356],[20.36863299826622,13.240018351820614,8.949763760965556],[20.319732999048483,13.526334064985342,9.297160277598733],[20.259781999517948,13.798659521024268,9.657400246611276],[20.188438,14.054895,10.025959],[20.106035,14.291151,10.411625],[20.013698,14.505938,10.80691],[19.91336,14.697301,11.211882],[19.807647,14.864073,11.626272],[19.699637,15.006027,12.04951],[19.592498,15.123935,12.480777],[19.489086,15.219477,12.919068],[19.391567,15.29503,13.363273],[19.301131,15.353366,13.81225],[19.217839,15.397369,14.264883],[19.140587,15.429812,14.72011],[19.067175,15.453212,15.176916],[18.994467,15.469778,15.6343],[18.918632,15.481398,16.09122],[18.835434,15.489664,16.546525],[18.740549,15.495926,16.998892],[18.629865,15.501362,17.446785],[18.499753,15.507074,17.888436],[18.347289,15.514197,18.321886],[18.170432,15.524006,18.745067],[17.968132,15.538009,19.155925],[17.740351,15.558007,19.55253],[17.487966,15.586127,19.933147],[17.212576,15.624819,20.296212],[16.916273,15.6768,20.640243],[16.601449,15.744957,20.963726],[16.270686,15.832171,21.265032],[15.926725,15.941086,21.542431],[15.572447,16.073837,21.794213],[15.210844,16.231773,22.018912],[14.844904,16.415243,22.215594],[14.477442,16.623508,22.384122],[14.110902,16.854809,22.525313],[13.747185,17.106609,22.640924],[13.387563,17.375927,22.733463],[13.032683,17.659689,22.805902],[12.682665,17.955001,22.861373],[12.337237,18.259312,22.902924],[11.995877,18.570481,22.933359],[11.65794,18.886763,22.955148],[11.322749,19.206777,22.970398],[10.989671,19.529452,22.98084],[10.658155,19.853982,22.98785],[10.32775,20.179773,22.992482],[9.99811,20.506401,22.995515],[9.668972,20.833565,22.997521],[9.340141,21.161051,22.998921],[9.011467,21.4887,23.00005],[8.682825,21.816381,23.0012],[8.354097,22.14397,23.002676],[8.025157,22.47133,23.004849],[7.695855,22.798293,23.008209],[7.366012,23.124635,23.013429],[7.035412,23.450055,23.021441],[6.70381,23.774146,23.033515],[6.37096,24.096349,23.051378],[6.03666,24.415896,23.077337],[5.700854,24.731741,23.114401],[5.363777,25.042479,23.166352],[5.026175,25.346283,23.237715],[4.689552,25.640867,23.333572],[4.356413,25.923529,23.459211],[4.030394,26.191307,23.619586],[3.716201,26.4413,23.818649],[3.419268,26.67114,24.058654],[3.145157,26.879509,24.339627],[2.898811,27.066513,24.659197],[2.683881,27.23362,25.012929],[2.502322,27.383085,25.395103],[2.354282,27.517044,25.799718],[2.238149,27.636858,26.221349],[2.15056,27.743259,26.655553],[2.086386,27.837298,27.098761],[2.038867,27.921441,27.547894],[2,28,28]]}].map((B,ne)=>{let oe=new ms(B.p.map(ct=>l(...ct))),be=new pr(oe,Math.max(36,B.p.length*2),B.r,12,!1),Oe=new Qe(be,new wn({color:"#"+B.col,roughness:.42,metalness:.08}));f.add(Oe),Oe.frustumCulled=!1;let Ye=new Qe(be,new mn({color:"#"+B.col,transparent:!0,depthTest:!1,depthWrite:!1,opacity:.32}));return Ye.renderOrder=7,Ye.frustumCulled=!1,Ye.userData.trace=!0,Oe.add(Ye),ne||(Oe.userData.orig=be.attributes.position.array.slice()),Oe});function v(B,ne,oe){let be=T==="film"?Ne.wire:void 0,Oe=T==="cut"&&!O&&Te<.002;w.forEach((Ye,ct)=>{if(Ye.visible=Oe||be===-1||be===ct,!Ye.visible)return;Ye.children[0].visible=!s.software&&!Oe&&P===0,Ye.position.set(0,0,0),Ye.quaternion.identity();let ht=Ye.geometry;if(ht.setDrawRange(0,be===ct?72*Math.floor(ht.index.count/72*(.05+.95*ye(.18,.84,Ve))):1/0),Ye.material.clippingPlanes=T==="film"&&P===1?nt:null,ct===0){let xt=ht.attributes.position,bt=Ye.userData.orig;if(!Oe)xt.array.set(bt);else{let mt=l(),Jt=new Yt,ln=new Yt;for(let Ht=0;Ht<xt.count;Ht++){mt.fromArray(bt,Ht*3),Jt.setFromAxisAngle($,G*ys*ye(52,71,mt.z)),ln.setFromAxisAngle(pe,-Q*ys*ye(67,83,mt.z));let xn=Math.max(0,Q)/20*1.35*Math.exp(-(((mt.z-80)/4)**2));mt.sub(ce).applyQuaternion(ln).add(ce),mt.y+=xn,mt.applyQuaternion(Jt),xt.setXYZ(Ht,mt.x,mt.y,mt.z)}}xt.needsUpdate=!0}else Oe&&[1,2,5,6,7,8,9,10].includes(ct)&&(Ye.quaternion.copy(ne),Ye.position.copy(oe))})}function k(){ke=Et(ie-1,Math.floor(A)),Ve=A-ke,Ne=ve[ke];let B=ve[on(ke-1,0)].view,ne=Ne.view,oe=ye(0,.28,Ve),[be,Oe,Ye,ct,ht,xt]=B.map((mt,Jt)=>mt+(ne[Jt]-mt)*oe);te=be+yt+.12*(ye(.29,.89,Ve)-ye(.89,1,Ve)),re=Ee(Oe+Ge,-1.46,1.46),Xe=Ye*(1+.15*Ke(zn*oe)),q.set(ct,ht,xt),Te=me=ke===0?1:.4,ke===ie-1&&(Te=me=0);let bt=l(Ke(te)*an(re),-an(te)*an(re),Ke(re));Ce.setFromNormalAndCoplanarPoint(bt.clone().negate(),q.clone().addScaledVector(bt,P===1?0:1.6)),$e(Ne.tag,Ne.title,ke+1)}let K=e.map((B,ne)=>({axis:Le(B),p:l(...B.anchor||B.p),bolt:/screw$/.test(B.n),insert:/insert$/.test(B.n)}));function j(B,ne){let oe=e[ne],be=Ne,Oe=be.ids.includes(ne),Ye=Oe&&ne===be.ids[0],{axis:ct,p:ht,bolt:xt,insert:bt}=K[ne];if(B.visible=ke===0||be.present.includes(ne),P===0&&be.local&&(!be.local.includes(ne)||ne===be.base&&(s.software||be.features?.length))&&(B.visible=!1),!B.visible)return;let mt=ke>0&&ke<ie-1,Jt=P===1&&mt,ln=P===0&&be.local&&ne===be.base;Oe&&ne>=135&&(B.visible=Ve>.2);let Ht=P===0&&be.wire!==void 0&&ne===52?.19:Oe?ye(.19,.31,Ve):ln?.085:1;Oe&&oe.mount!==void 0&&be.post&&(Ht=ye(.75,.91,Ve)),B.userData.film=!0;for(let R of B.children[0].children){let Y=R.material;Y.clippingPlanes=Jt?nt:P===0&&[10,26].includes(ne)&&[133,134].includes(be.ids[0])?qe:null,Y.transparent=Ht<.999,Y.depthWrite=!ln,Y.opacity=Ht,Y.forceSinglePass=!0,Y.emissive.setHex(Oe&&mt?ne>=96?411708:2430213:0)}if(!ke){B.position.set(...oe.e),B.position.z+=["Face","Head"].includes(oe.g)?82:["Base","Drive","Wheels","Shell","Power"].includes(oe.g)?-32:0;return}if(!Oe||!be.move||oe.mount!==void 0)return;let xn=1-ye(.31,.78,Ve);if(ne===133||ne===134){let R=ne===133?-1:1,Y=l(0,0,R),le=l(R*41.25,0,22),we=1-ye(.51,.88,Ve);B.quaternion.setFromAxisAngle(Y,20*zn*we),B.position.copy(le).sub(le.clone().applyQuaternion(B.quaternion)).addScaledVector(Y,17*(1-ye(.26,.51,Ve))+5*we);return}if(!xt&&!bt){B.position.set(...be.move).multiplyScalar(xn);return}let x=oe.src===15,U=oe.length?Math.min(oe.length*.7,6):x?5.5:3.8,V=1-ye(.42,.82,Ve),N=bt?10*xn:U*V+((oe.length?oe.length+5:12)-U)*(1-ye(.28,.42,Ve));xt&&B.quaternion.setFromAxisAngle(ct,2*zn*U/(x?.5:.4)*V),B.position.copy(ht).sub(ht.clone().applyQuaternion(B.quaternion)).addScaledVector(ct,N)}function J(){if(Se.visible=ae.visible=!1,T!=="film"||s.software||!Ne.move||Ve<.17||Ve>.97)return;let B=Ne.ids[0],{axis:ne,p:oe,bolt:be,insert:Oe}=K[B];if(!be&&!Oe||e[B].anchor)return;let Ye=Oe?Se:ae,ct=h[B],ht=e[B].src===15||e[B].src===16;Ye.visible=!0,Ye.scale.setScalar(ht?1.44:1),Ye.quaternion.setFromUnitVectors($,ne).premultiply(ct.quaternion),Ye.position.copy(oe).applyQuaternion(ct.quaternion).add(ct.position).addScaledVector(ne,(Oe?0:ht?5.06:3.65)+65*(1-ye(.17,.31,Ve)+ye(.825,.97,Ve)))}let Se=new tn,ae=new tn;f.add(Se,ae);function he(B,ne,oe,be,Oe,Ye,ct=36){let ht=new Qe(new dr(Oe,be,oe,ct),new wn({color:Ye,metalness:.78,roughness:.29}));return ht.rotation.x=zn/2,ht.position.z=ne+oe/2,B.add(ht),ht}he(Se,-1,1,.69,.78,10771251),he(Se,0,3,1.55,1.56,14060626),he(Se,3,4,1.56,2.7,13534037),he(Se,7,11,2.7,2.7,9212316),he(Se,18,33,3.5,3.5,2961462);for(let B=0;B<2;B++){let ne=new Qe(new On(.32,1.67,.75),p("999ba8",{n:"Rim"}));ne.position.z=-.23,ne.rotation.z=B*zn/2,ae.add(ne)}he(ae,0,2,.63,1.48,8950688),he(ae,2,12,1.48,1.48,8950688,6),he(ae,14,1,1.48,2.64,4409164),he(ae,15,23,2.64,2.64,2369841),he(ae,16,.8,2.68,2.68,13865554);function $e(B,ne,oe){ge("unit").textContent=String(oe).padStart(2,"0")+"  /  "+B,ge("title").textContent=ne}function se(){D=!1,ge("play").textContent="\u25B6  Assemble"}function de(){se(),T==="film"&&(T="free",me=Te),ee=!1}function Pe(B){z=B,ge("part").value=B;let ne=e[B];ge("read").textContent=ne?ne.g+"  /  "+(ne.src===15?"M3 \xD7 8 mm deck screw":ne.src?"Imported STEP":B>=143?"R16 mount":B>=133||[9,10,11,12,25,26,27,28].includes(B)?"R15 proposal":B>=96?"Proposed support":"R09 design or reference")+" \xB7 "+ne.size.join(" \xD7 ")+" mm":"175 items incl. proposed supports \xB7 select a part to inspect",ge("solo").disabled=B<0;for(let oe of u)oe.material.emissive&&oe.material.emissive.setHex(oe.userData.id===B&&!O?6369307:0);B>=0?(ge("tip").hidden=!1,ge("tip").textContent=ne.n+"  \xB7  "+ne.size.join(" \xD7 ")+" mm"):ge("tip").hidden=!0}function De(B){se(),T=B,y=!1,ee=!0,O=!1,Pe(-1),H=1,A=0,me=B==="explode"?1:0,re=B==="face"?0:B==="explode"?.345:.038,te=B==="face"?0:B==="explode"?-.92:-.56;let ne=["home","cut","explode","face"].indexOf(B);document.querySelectorAll("nav button").forEach(oe=>oe.classList.toggle("on",oe.id===B)),$e(["Exterior","Electronics","Assembly","Display"][ne],["At rest","Inside VIX","Exploded view","Expression lab"][ne],ne+1),B==="face"&&(ge("panel").hidden=!1)}for(let B of["home","cut","explode","face"])ge(B).onclick=()=>{De(B),B!=="face"&&(ge("panel").hidden=!0)};ge("reset").onclick=()=>{De("home"),ge("scene").value=9,W=performance.now(),b=!1,ge("cycle").textContent="Play all",ge("panel").hidden=!0},ge("open").onclick=()=>ge("panel").hidden=!ge("panel").hidden,ge("close").onclick=()=>ge("panel").hidden=!0;function Me(){T="film",O=!1,H=1,y=!1,Pe(-1),ge("panel").hidden=!0,document.querySelectorAll("nav button").forEach(B=>B.classList.remove("on"))}ge("play").onclick=()=>{if(D){se();return}Me(),A>=ie-.01&&(A=0),D=!0,ge("play").textContent="\u2161  Pause"},ge("track").oninput=()=>{Me(),A=+ge("track").value,k()},ge("part").onchange=()=>{de(),T==="cut"&&(T="free"),Pe(+ge("part").value),z<0&&(O=!1)},ge("all").onclick=()=>{De("home")},ge("solo").onclick=()=>{de(),O=!O,T="free",H=1,Pe(z)},ge("spread").oninput=()=>{de(),O=!1,T="free",me=+ge("spread").value/100,$e("Assembly","Exploded view",3)},ge("scene").onchange=()=>{W=performance.now(),(T==="cut"||me>.1||O)&&De("home")},ge("next").onclick=()=>{ge("scene").value=(+ge("scene").value+1)%t.length,ge("scene").onchange()},ge("cycle").onclick=()=>{b=!b,ge("cycle").textContent=b?"Stop":"Play all",ge("scene").onchange()},ge("pa").oninput=ge("ti").oninput=()=>{de(),y=!0,T==="face"&&(T="home")},ge("zoom").oninput=()=>{de(),H=+ge("zoom").value};let He=new Map,Re,ot=new yr,L=0;function ue(){let[B,ne]=He.values();return Math.hypot(B.x-ne.x,B.y-ne.y)}Vt.onpointerdown=B=>{Vt.setPointerCapture(B.pointerId),He.set(B.pointerId,B),Re=[B.x,B.y,te,re],He.size===2&&(L=ue()*1/H)},Vt.onpointermove=B=>{if(He.has(B.pointerId)){if(He.set(B.pointerId,B),de(),He.size>1){H=Ee(ue()/L,.45,5),Re=null;return}Re&&(te=Re[2]-(B.x-Re[0])*.009,re=Ee(Re[3]+(B.y-Re[1])*.009,-1.55,1.55))}},Vt.onpointerup=B=>{if(Re&&Math.hypot(B.x-Re[0],B.y-Re[1])<5){let ne=Vt.getBoundingClientRect();ot.setFromCamera({x:2*(B.x-ne.left)/ne.width-1,y:1-2*(B.y-ne.top)/ne.height},a);let oe=ot.intersectObjects(u.filter(be=>h[be.userData.id].visible),!1)[0];oe?(de(),Pe(oe.object.userData.id),ge("panel").hidden=!1):O||(Pe(-1),ge("panel").hidden=!0)}He.delete(B.pointerId),Re=null},Vt.onpointercancel=B=>{He.delete(B.pointerId),Re=null},Vt.onwheel=B=>{B.preventDefault(),de(),H=Ee(H*rn(-B.deltaY*.001),.45,5)};function X(){let B=Vt.clientWidth,ne=Vt.clientHeight;s.setPixelRatio(Et(Tr?1.55:2,devicePixelRatio)),s.setSize(B,ne,!1),a.aspect=B/ne,a.setViewOffset(B,ne,0,ne*(Tr?0:B<780?.025:.05),B,ne),a.updateProjectionMatrix()}window.addEventListener("resize",X),X();let $=l(0,0,1),pe=l(1,0,0),ce=l(0,0,92.5),We=/^(Monocoque|Lower shell|Head tub|Bezel$|Smoked glass|Display carrier|Light mask|Side key|Key print|Range glass|Wheel cover|Tyre|Rim|Index|Neck cuff|Bezel\d)/;ge("track").max=ie,ge("track").step=.001;let lt=!1,Mt=-1,it=location.hash==="#build";window.addEventListener("resize",()=>Mt=-1);function Ut(B){if(lt||it&&A===Mt||location.hash==="#hero"&&B-Z<30){requestAnimationFrame(Ut);return}Mt=A;let ne=Et(.4,(B-Z)/1e3);if(Z=B,D&&(A=Et(ie,A+ne/6),A===ie&&(se(),T="home",ee=!0,$e("Exterior","At rest",1))),T==="film")k();else{Te+=(me-Te)*(1-rn(-ne*6));let N=e[z],R=l(0,0,T==="face"?112:73.5+21*Te),Y=T==="face"?70:203+Te*350;O&&N&&(R.set(...N.center),Y=on(...N.size)*1.8),q.lerp(R,1-rn(-ne*8)),Xe+=(Y-Xe)*(1-rn(-ne*7))}let oe=+ge("scene").value,be=(B-W)*.001;be>5.4&&b&&(ge("next").onclick(),be=0,oe=+ge("scene").value);let Oe=Ke(be),Ye=Ke(2*be),ct=ye(0,1.2,be),ht=({10:23,11:-28,17:43,18:16*Ye,20:16*Ke(be*11)*rn(-be),29:-49,30:49,47:-90,48:90,50:22*Ke(5*be)*rn(-be*.5),51:41*Oe,52:-21}[oe]??(oe>=43?0:5*Oe))*ct,xt={3:19,10:9,13:-11,15:6*Ke(be*6)*rn(-be),16:-11,27:-10*Ke(be*4)*rn(-be),33:17,34:-15,35:-12,43:-14,44:-14+17*ct,45:20,46:-15,49:12*Ke(4*be)*rn(-be*.45),51:2+13*Ye}[oe]??2*Oe;y&&(ht=+ge("pa").value,xt=+ge("ti").value),T==="film"&&(ht=xt=G=Q=0);let bt=O||T==="face"?0:1-ye(0,.16,Te);G+=(ht*bt-G)*(1-rn(-ne*6)),Q+=(xt*bt-Q)*(1-rn(-ne*6)),y||(ge("pa").value=G,ge("ti").value=Q);let mt=new Yt().setFromAxisAngle($,G*ys),Jt=new Yt().setFromAxisAngle(pe,-Q*ys),ln=mt.clone().multiply(Jt),Ht=ce.clone().sub(ce.clone().applyQuaternion(ln)),xn=g.attributes.position;for(let N=0;N<xn.count;N++){let R=l().fromArray(_,N*3),Y=Ee((R.z-65.88)/11.12),le=l(R.x,R.y,77);R.addScaledVector(le.clone().sub(ce).applyQuaternion(Jt).add(ce).sub(le),Y),xn.setXYZ(N,R.x,R.y,R.z)}xn.needsUpdate=!0,g.computeVertexNormals(),h.forEach((N,R)=>{let Y=e[R],le=Y.g==="Face"||Y.g==="Head",we=R>=143&&R<=148||/^(Pan horn|Pan carrier|Neck cuff|Tilt horn)/.test(Y.n);if(N.visible=O?R===z:T!=="cut"||!We.test(Y.n),N.position.set(0,0,0),N.quaternion.identity(),T==="film"){j(N,R);return}if(N.userData.film&&(N.children[0].children.forEach(_e=>{_e.material.depthWrite=!0,_e.material.clippingPlanes=null,_e.material.emissive.setHex(0),_e.material.transparent=!1,_e.material.opacity=1}),N.userData.film=!1),T==="home"&&Te<.001&&z<0&&re>-.07&&[19,35,49,50,56,59,60,78,79,89].includes(R)&&(N.visible=!1),le?(N.position.copy(Ht),N.quaternion.copy(ln)):we&&N.quaternion.copy(mt),!O){let _e=ye(.07,.82,Te);le&&(N.position.z+=82*_e),(Y.g==="Base"||Y.g==="Drive"||Y.g==="Wheels"||Y.g==="Shell"||Y.g==="Power")&&(N.position.z-=32*_e);let Be=Y.g==="Face"?ye(0,.68,Te):Y.g==="Shell"?ye(.02,.75,Te):Y.g==="Wheels"?ye(.12,.83,Te):ye(.26,1,Te);if(N.position.addScaledVector(l(...Y.e),Be),Y.g==="Wheels"&&!/Caster|Axle/.test(Y.n)){let ze=({52:Math.sign(Y.center[0]),53:1}[oe]||0)*Ke(be*1.35)*1.6;N.rotateX(ze),N.position.y+=22*Ke(ze),N.position.z+=22*(1-an(ze))}}});for(let[N,R]of m)R.visible=T==="film"&&P===0&&!!Ne.features?.includes(N);v(mt,ln,Ht),J(),E.visible=T!=="film"||ke===ie-1||ke===0,$d(oe,be%5.4),d.needsUpdate=!0,C.visible=!O&&Te<.18&&re>0,C.material.opacity=.8*(1-ye(0,.18,Te));let x=a.aspect<.82,U=Xe/(H*2*Math.tan(a.fov*ys/2))*on(1,(O?1:T==="face"?.74:.83)/a.aspect),V=te+(ee&&T==="home"?(location.hash==="#hero"?.34:.034)*Ke(B*4e-4):0);a.position.set(Ke(V)*an(re),-an(V)*an(re),Ke(re)).multiplyScalar(U).add(q),a.lookAt(q),ge("meter").innerHTML="PAN "+Math.round(G)+"\xB0<br>TILT "+Math.round(Q)+"\xB0",ge("track").value=A,ge("time").textContent=String(Et(ie,1+Math.floor(A))).padStart(2,"0")+" / "+ie,ge("spread").value=me*100,ge("percent").textContent=Math.round(me*100)+"%",ge("zoom").value=H,ge("solo").textContent=O?"Restore":"Isolate",s.render(r,a),ge("poster").style.opacity=0,requestAnimationFrame(Ut)}if(Tr){let B=()=>{De("home"),ge("scene").value=49,W=performance.now(),setTimeout(()=>{T==="home"&&(ge("scene").value=9)},1800)};Vt.onwheel=null;let ne=Vt.onpointerup;Vt.onpointerup=oe=>{Re&&Math.hypot(oe.x-Re[0],oe.y-Re[1])<5?(He.delete(oe.pointerId),Re=null,B(),parent.postMessage("assembled","*")):ne(oe)},addEventListener("message",oe=>{oe.source===parent&&(typeof oe.data?.build=="number"&&(T="film",D=ee=!1,A=Ee(oe.data.build,0,ie-.001),P=oe.data.section||0,yt=oe.data.az||0,Ge=oe.data.elv||0,Mt=-1,lt=!1),oe.data==="greet"&&B(),(oe.data==="explode"||oe.data==="home")&&De(oe.data),oe.data==="sleep"&&(lt=!0),oe.data==="wake"&&(lt=!1))})}location.hash==="#film"&&ge("play").click(),location.hash==="#hero"&&new IntersectionObserver(([B])=>lt=!B.isIntersecting).observe(Vt),location.hash==="#build"&&(T="film",ee=!1,lt=!0,parent.postMessage("prepared","*")),Pe(-1),Ut(Z)}Qd().catch(i=>{console.error(i),ge("error").hidden=!1,ge("error").textContent="Open index.html in a browser with WebGL 2 enabled.",document.querySelector("footer").hidden=!0});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
