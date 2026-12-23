(()=>{var Ru=0,hc=1,Cu=2;var bh=1,Il=2,Qn=3,Ei=0,Ue=1,Qe=2,Si=0,_s=1,uc=2,fc=3,dc=4,Iu=5,ki=100,Pu=101,Lu=102,Du=103,Uu=104,Nu=200,Fu=201,Ou=202,Bu=203,go=204,vo=205,zu=206,ku=207,Vu=208,Hu=209,Gu=210,Wu=211,Xu=212,qu=213,Yu=214,_o=0,xo=1,yo=2,bs=3,Mo=4,bo=5,So=6,wo=7,Sh=0,Zu=1,Ju=2,wi=0,$u=1,Ku=2,ju=3,Qu=4,tf=5,ef=6,Pl=7,pc="attached",nf="detached",wh=300,Ss=301,ws=302,Eo=303,To=304,ga=306,sr=1e3,Gi=1001,Ao=1002,ln=1003,sf=1004;var gr=1005;var Bn=1006,Na=1007;var Wi=1008;var ii=1009,Eh=1010,Th=1011,rr=1012,Ll=1013,Xi=1014,Rn=1015,hr=1016,Dl=1017,Ul=1018,Es=1020,Ah=35902,Rh=1021,Ch=1022,_n=1023,Ih=1024,Ph=1025,xs=1026,Ts=1027,Nl=1028,Fl=1029,Lh=1030,Ol=1031;var Bl=1033,kr=33776,Vr=33777,Hr=33778,Gr=33779,Ro=35840,Co=35841,Io=35842,Po=35843,Lo=36196,Do=37492,Uo=37496,No=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Ho=37815,Go=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,Zo=37821,Wr=36492,Jo=36494,$o=36495,Dh=36283,Ko=36284,jo=36285,Qo=36286;var Xr=2300,tl=2301,Fa=2302,mc=2400,gc=2401,vc=2402;var rf=3200,af=3201;var Uh=0,of=1,On="",Ke="srgb",Ds="srgb-linear",va="linear",ve="srgb";var ns=7680;var _c=519,lf=512,cf=513,hf=514,Nh=515,uf=516,ff=517,df=518,pf=519,xc=35044;var yc="300 es",ei=2e3,qr=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oa=Math.PI/180,el=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function mf(i,t){return(i%t+t)%t}function Ba(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ue=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],T=s[1],S=s[4],b=s[7],L=s[2],A=s[5],C=s[8];return r[0]=o*x+a*T+l*L,r[3]=o*m+a*S+l*A,r[6]=o*u+a*b+l*C,r[1]=c*x+h*T+f*L,r[4]=c*m+h*S+f*A,r[7]=c*u+h*b+f*C,r[2]=d*x+p*T+g*L,r[5]=d*m+p*S+g*A,r[8]=d*u+p*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new Kt;function Fh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=Yr("canvas");return i.style.display="block",i}var Mc={};function er(i){i in Mc||(Mc[i]=!0,console.warn(i))}function vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _f(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bc=[.64,.33,.3,.6,.15,.06],Sc=[.2126,.7152,.0722],wc=[.3127,.329],Ec=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Ds]:{primaries:bc,whitePoint:wc,transfer:va,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:Sc,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:bc,whitePoint:wc,transfer:ve,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:Sc,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});var is,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=Yr("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yf=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mf=0,tn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Bn,o=Wi,a=_n,l=ii,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Us(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=wh;tn.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(p+1)/2,L=(u+1)/2,A=(h+d)/4,C=(f+x)/4,F=(g+m)/4;return S>b&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=C/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=F/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=F/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==p||h!==g){let m=1-a,u=l*d+c*p+h*g+f*x,T=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){let L=Math.sqrt(S),A=Math.atan2(L,u*T);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}let b=a*T;if(l=l*m+d*b,c=c*m+p*b,h=h*m+g*b,f=f*m+x*b,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*d,t[e+1]=l*g+h*d+c*f-a*p,t[e+2]=c*g+h*p+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new V,Ac=new Je,zn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),_r.subVectors(this.max,Zs),ss.subVectors(t.a,Zs),rs.subVectors(t.b,Zs),as.subVectors(t.c,Zs),vi.subVectors(rs,ss),_i.subVectors(as,rs),Di.subVectors(ss,as);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Di.z,Di.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Di.z,0,-Di.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Di.y,Di.x,0];return!Ha(e,ss,rs,as,_r)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,ss,rs,as,_r))?!1:(xr.crossVectors(vi,_i),e=[xr.x,xr.y,xr.z],Ha(e,ss,rs,as,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new V,new V,new V,new V,new V,new V,new V,new V],En=new V,vr=new zn,ss=new V,rs=new V,as=new V,vi=new V,_i=new V,Di=new V,Zs=new V,_r=new V,xr=new V,Ui=new V;function Ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bf=new zn,Js=new V,Ga=new V,ri=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Ga)),this.expandByPoint(Js.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new V,Wa=new V,yr=new V,xi=new V,Xa=new V,Mr=new V,qa=new V,$r=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=xi.dot(this.direction),l=-xi.dot(yr),c=xi.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wa).addScaledVector(yr,d),p}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),Mr.subVectors(n,t),qa.crossVectors(Xa,Mr);let o=this.direction.dot(qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,t);let l=a*this.direction.dot(Mr.crossVectors(xi,Mr));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(xi));if(c<0||l+c>o)return null;let h=-a*xi.dot(qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,g=c*h,x=c*f;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,g=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,wf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),yi.crossVectors(n,rn),yi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),yi.crossVectors(n,rn)),yi.normalize(),br.crossVectors(rn,yi),s[0]=yi.x,s[4]=br.x,s[8]=rn.x,s[1]=yi.y,s[5]=br.y,s[9]=rn.y,s[2]=yi.z,s[6]=br.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],T=n[3],S=n[7],b=n[11],L=n[15],A=s[0],C=s[4],F=s[8],v=s[12],y=s[1],w=s[5],H=s[9],G=s[13],J=s[2],et=s[6],$=s[10],ot=s[14],Y=s[3],ct=s[7],yt=s[11],pt=s[15];return r[0]=o*A+a*y+l*J+c*Y,r[4]=o*C+a*w+l*et+c*ct,r[8]=o*F+a*H+l*$+c*yt,r[12]=o*v+a*G+l*ot+c*pt,r[1]=h*A+f*y+d*J+p*Y,r[5]=h*C+f*w+d*et+p*ct,r[9]=h*F+f*H+d*$+p*yt,r[13]=h*v+f*G+d*ot+p*pt,r[2]=g*A+x*y+m*J+u*Y,r[6]=g*C+x*w+m*et+u*ct,r[10]=g*F+x*H+m*$+u*yt,r[14]=g*v+x*G+m*ot+u*pt,r[3]=T*A+S*y+b*J+L*Y,r[7]=T*C+S*w+b*et+L*ct,r[11]=T*F+S*H+b*$+L*yt,r[15]=T*v+S*G+b*ot+L*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],u=t[15],T=f*m*c-x*d*c+x*l*p-a*m*p-f*l*u+a*d*u,S=g*d*c-h*m*c-g*l*p+o*m*p+h*l*u-o*d*u,b=h*x*c-g*f*c+g*a*p-o*x*p-h*a*u+o*f*u,L=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,A=e*T+n*S+s*b+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=T*C,t[1]=(x*d*r-f*m*r-x*s*p+n*m*p+f*s*u-n*d*u)*C,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*u+n*l*u)*C,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*C,t[4]=S*C,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*u+e*d*u)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*C,t[8]=b*C,t[9]=(g*f*r-h*x*r-g*n*p+e*x*p+h*n*u-e*f*u)*C,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*u+e*a*u)*C,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*C,t[12]=L*C,t[13]=(h*x*s-g*f*s+g*n*d-e*x*d-h*n*m+e*f*m)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*C,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,x=o*h,m=o*f,u=a*f,T=l*c,S=l*h,b=l*f,L=n.x,A=n.y,C=n.z;return s[0]=(1-(x+u))*L,s[1]=(p+b)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(d+u))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(m-T)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let c=1/r,h=1/o,f=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===ei)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*c,p=(n+s)*h,g,x;if(a===ei)g=(o+r)*f,x=-2*f;else if(a===qr)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},os=new V,Tn=new Qt,Sf=new V(0,0,0),wf=new V(1,1,1),yi=new V,br=new V,rn=new V,Rc=new Qt,Cc=new Je,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ef=0,Ic=new V,ls=new Je,$n=new Qt,Sr=new V,$s=new V,Tf=new V,Af=new Je,Pc=new V(1,0,0),Lc=new V(0,1,0),Dc=new V(0,0,1),Uc={type:"added"},Rf={type:"removed"},cs={type:"childadded",child:null},Ya={type:"childremoved",child:null},We=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new cn,n=new Je,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Kt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Dc,t)}translateOnAxis(t,e){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt($s,Sr,this.up):$n.lookAt(Sr,$s,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};We.DEFAULT_UP=new V(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new V,Kn=new V,Za=new V,jn=new V,hs=new V,us=new V,Nc=new V,Ja=new V,$a=new V,Ka=new V,ja=new he,Qa=new he,to=new he,Vi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Kn.subVectors(n,e),Za.subVectors(t,e);let o=An.dot(An),a=An.dot(Kn),l=An.dot(Za),c=Kn.dot(Kn),h=Kn.dot(Za),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ja.setScalar(0),Qa.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Kn.subVectors(t,e),An.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),An.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),Ja.subVectors(t,n);let l=hs.dot(Ja),c=us.dot(Ja);if(l<=0&&c<=0)return e.copy(n);$a.subVectors(t,s);let h=hs.dot($a),f=us.dot($a);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(hs,o);Ka.subVectors(t,r);let p=hs.dot(Ka),g=us.dot(Ka);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(us,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Nc.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Nc,a);let u=1/(m+x+d);return o=x*u,a=d*u,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=mf(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eo(o,r,t+1/3),this.g=eo(o,r,t),this.b=eo(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ae.fromWorkingColorSpace(He.copy(this),t),Math.round(je(He.r*255,0,255))*65536+Math.round(je(He.g*255,0,255))*256+Math.round(je(He.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ke){ae.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(wr);let n=Ba(Mi.h,wr.h,e),s=Ba(Mi.s,wr.s,e),r=Ba(Mi.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Yt;Yt.NAMES=Oh;var Cf=0,qi=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Us(),this.name="",this.blending=_s,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=vo,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ai=class extends qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new V,Er=new ue,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}};var jr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},If=0,vn=new Qt,no=new We,fs=new V,an=new zn,Ks=new zn,De=new V,hn=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fh(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(an.min,Ks.min),an.expandByPoint(De),De.addVectors(an.max,Ks.max),an.expandByPoint(De)):(an.expandByPoint(Ks.min),an.expandByPoint(Ks.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(t,c),De.add(fs)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new V,l[F]=new V;let c=new V,h=new V,f=new V,d=new ue,p=new ue,g=new ue,x=new V,m=new V;function u(F,v,y){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),p.sub(d),g.sub(d);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(w),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(w),a[F].add(x),a[v].add(x),a[y].add(x),l[F].add(m),l[v].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,v=T.length;F<v;++F){let y=T[F],w=y.start,H=y.count;for(let G=w,J=w+H;G<J;G+=3)u(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new V,b=new V,L=new V,A=new V;function C(F){L.fromBufferAttribute(s,F),A.copy(L);let v=a[F];S.copy(v),S.sub(L.multiplyScalar(L.dot(v))).normalize(),b.crossVectors(A,v);let w=b.dot(l[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,w)}for(let F=0,v=T.length;F<v;++F){let y=T[F],w=y.start,H=y.count;for(let G=w,J=w+H;G<J;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new we(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fc=new Qt,Ni=new $r,Tr=new ri,Oc=new V,Ar=new V,Rr=new V,Cr=new V,io=new V,Ir=new V,Bc=new V,Pr=new V,ee=class extends We{constructor(t=new hn,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(io.fromBufferAttribute(f,t),o?Ir.addScaledVector(io,h):Ir.addScaledVector(io.sub(e),h))}e.add(Ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Tr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Tr,Oc)===null||Ni.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,L=S;b<L;b+=3){let A=a.getX(b),C=a.getX(b+1),F=a.getX(b+2);s=Lr(this,u,t,n,c,h,f,A,C,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let T=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=Lr(this,o,t,n,c,h,f,T,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,L=S;b<L;b+=3){let A=b,C=b+1,F=b+2;s=Lr(this,u,t,n,c,h,f,A,C,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let T=m,S=m+1,b=m+2;s=Lr(this,o,t,n,c,h,f,T,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pf(i,t,e,n,s,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:i}}function Lr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ar),i.getVertexPosition(l,Rr),i.getVertexPosition(c,Cr);let h=Pf(i,t,e,n,Ar,Rr,Cr,Bc);if(h){let f=new V;Vi.getBarycoord(Bc,Ar,Rr,Cr,f),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,f,new ue)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,f,new ue)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Vi.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=f}return h}var Cn=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function g(x,m,u,T,S,b,L,A,C,F,v){let y=b/C,w=L/F,H=b/2,G=L/2,J=A/2,et=C+1,$=F+1,ot=0,Y=0,ct=new V;for(let yt=0;yt<$;yt++){let pt=yt*w-G;for(let Ft=0;Ft<et;Ft++){let qt=Ft*y-H;ct[x]=qt*T,ct[m]=pt*S,ct[u]=J,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[u]=A>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(Ft/C),f.push(1-yt/F),ot+=1}}for(let yt=0;yt<F;yt++)for(let pt=0;pt<C;pt++){let Ft=d+pt+et*yt,qt=d+pt+et*(yt+1),Q=d+(pt+1)+et*(yt+1),lt=d+(pt+1)+et*yt;l.push(Ft,qt,lt),l.push(qt,Q,lt),Y+=6}a.addGroup(p,Y,v),p+=Y,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Lf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Df={clone:As,merge:Ze},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ta=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new V,zc=new ue,kc=new ue,Ge=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,zc,kc),e.subVectors(kc,zc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,ps=1,rl=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new Ge(ds,ps,t,e);r.layers=this.layers,this.add(r);let o=new Ge(ds,ps,t,e);o.layers=this.layers,this.add(o);let a=new Ge(ds,ps,t,e);a.layers=this.layers,this.add(a);let l=new Ge(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new Ge(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ea=class extends tn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Si});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Bn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},so=new V,Ff=new V,Of=new Kt,ti=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=so.subVectors(n,e).cross(Ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Of.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new ri,Dr=new V,ar=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],u=s[12],T=s[13],S=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-p,b-u).normalize(),n[1].setComponents(l+r,d+c,m+p,b+u).normalize(),n[2].setComponents(l+o,d+h,m+g,b+T).normalize(),n[3].setComponents(l-o,d-h,m-g,b-T).normalize(),n[4].setComponents(l-a,d-f,m-x,b-S).normalize(),e===ei)n[5].setComponents(l+a,d+f,m+x,b+S).normalize();else if(e===qr)n[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bf(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rs=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let T=u*d-o;for(let S=0;S<c;S++){let b=S*f-r;g.push(b,-T,0),x.push(0,0,1),m.push(S/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){let S=T+c*u,b=T+c*(u+1),L=T+1+c*(u+1),A=T+1+c*u;p.push(S,b,A),p.push(b,L,A)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hd=`vec3 transformedNormal = objectNormal;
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
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Id=`uniform bool receiveShadow;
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
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`struct PhysicalMaterial {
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
}`,Bd=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,Jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,fm=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:zf,alphahash_pars_fragment:kf,alphamap_fragment:Vf,alphamap_pars_fragment:Hf,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:qf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:Jf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:td,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:sd,color_pars_fragment:rd,color_pars_vertex:ad,color_vertex:od,common:ld,cube_uv_reflection_fragment:cd,defaultnormal_vertex:hd,displacementmap_pars_vertex:ud,displacementmap_vertex:fd,emissivemap_fragment:dd,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:vd,envmap_common_pars_fragment:_d,envmap_pars_fragment:xd,envmap_pars_vertex:yd,envmap_physical_pars_fragment:Pd,envmap_vertex:Md,fog_vertex:bd,fog_pars_vertex:Sd,fog_fragment:wd,fog_pars_fragment:Ed,gradientmap_pars_fragment:Td,lightmap_pars_fragment:Ad,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Cd,lights_pars_begin:Id,lights_toon_fragment:Ld,lights_toon_pars_fragment:Dd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:Bd,lights_fragment_maps:zd,lights_fragment_end:kd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Gd,logdepthbuf_vertex:Wd,map_fragment:Xd,map_pars_fragment:qd,map_particle_fragment:Yd,map_particle_pars_fragment:Zd,metalnessmap_fragment:Jd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Kd,morphcolor_vertex:jd,morphnormal_vertex:Qd,morphtarget_pars_vertex:tp,morphtarget_vertex:ep,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:fp,packing:dp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:vp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Mp,shadowmap_vertex:bp,shadowmask_pars_fragment:Sp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Pp,transmission_fragment:Lp,transmission_pars_fragment:Dp,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:zp,backgroundCube_vert:kp,backgroundCube_frag:Vp,cube_vert:Hp,cube_frag:Gp,depth_vert:Wp,depth_frag:Xp,distanceRGBA_vert:qp,distanceRGBA_frag:Yp,equirect_vert:Zp,equirect_frag:Jp,linedashed_vert:$p,linedashed_frag:Kp,meshbasic_vert:jp,meshbasic_frag:Qp,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:fm,points_frag:dm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:vm},St={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([St.common,St.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([St.lights,St.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Fn.physical={uniforms:Ze([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ur={r:0,b:0,g:0},Oi=new cn,_m=new Qt;function xm(i,t,e,n,s,r,o){let a=new Yt(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function x(T){let S=!1,b=g(T);b===null?u(a,l):b&&b.isColor&&(u(b,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===ga)?(h===void 0&&(h=new ee(new Cn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:As(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(S.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(Oi)),h.material.toneMapped=ae.getTransfer(b.colorSpace)!==ve,(f!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ee(new Rs(2,2),new xn({name:"BackgroundMaterial",uniforms:As(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ae.getTransfer(b.colorSpace)!==ve,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,S){T.getRGB(Ur,Bh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),l=S,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:x,addToRenderList:m}}function ym(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,w,H,G,J){let et=!1,$=f(G,H,w);r!==$&&(r=$,c(r.object)),et=p(y,G,H,J),et&&g(y,G,H,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,b(y,w,H,G),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,w,H){let G=H.wireframe===!0,J=n[y.id];J===void 0&&(J={},n[y.id]=J);let et=J[w.id];et===void 0&&(et={},J[w.id]=et);let $=et[G];return $===void 0&&($=d(l()),et[G]=$),$}function d(y){let w=[],H=[],G=[];for(let J=0;J<e;J++)w[J]=0,H[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:H,attributeDivisors:G,object:y,attributes:{},index:null}}function p(y,w,H,G){let J=r.attributes,et=w.attributes,$=0,ot=H.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let yt=J[Y],pt=et[Y];if(pt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),yt===void 0||yt.attribute!==pt||pt&&yt.data!==pt.data)return!0;$++}return r.attributesNum!==$||r.index!==G}function g(y,w,H,G){let J={},et=w.attributes,$=0,ot=H.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let yt=et[Y];yt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor));let pt={};pt.attribute=yt,yt&&yt.data&&(pt.data=yt.data),J[Y]=pt,$++}r.attributes=J,r.attributesNum=$,r.index=G}function x(){let y=r.newAttributes;for(let w=0,H=y.length;w<H;w++)y[w]=0}function m(y){u(y,0)}function u(y,w){let H=r.newAttributes,G=r.enabledAttributes,J=r.attributeDivisors;H[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),J[y]!==w&&(i.vertexAttribDivisor(y,w),J[y]=w)}function T(){let y=r.newAttributes,w=r.enabledAttributes;for(let H=0,G=w.length;H<G;H++)w[H]!==y[H]&&(i.disableVertexAttribArray(H),w[H]=0)}function S(y,w,H,G,J,et,$){$===!0?i.vertexAttribIPointer(y,w,H,J,et):i.vertexAttribPointer(y,w,H,G,J,et)}function b(y,w,H,G){x();let J=G.attributes,et=H.getAttributes(),$=w.defaultAttributeValues;for(let ot in et){let Y=et[ot];if(Y.location>=0){let ct=J[ot];if(ct===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){let yt=ct.normalized,pt=ct.itemSize,Ft=t.get(ct);if(Ft===void 0)continue;let qt=Ft.buffer,Q=Ft.type,lt=Ft.bytesPerElement,Dt=Q===i.INT||Q===i.UNSIGNED_INT||ct.gpuType===Ll;if(ct.isInterleavedBufferAttribute){let ut=ct.data,_t=ut.stride,X=ct.offset;if(ut.isInstancedInterleavedBuffer){for(let z=0;z<Y.locationSize;z++)u(Y.location+z,ut.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let z=0;z<Y.locationSize;z++)m(Y.location+z);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let z=0;z<Y.locationSize;z++)S(Y.location+z,pt/Y.locationSize,Q,yt,_t*lt,(X+pt/Y.locationSize*z)*lt,Dt)}else{if(ct.isInstancedBufferAttribute){for(let ut=0;ut<Y.locationSize;ut++)u(Y.location+ut,ct.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ut=0;ut<Y.locationSize;ut++)m(Y.location+ut);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let ut=0;ut<Y.locationSize;ut++)S(Y.location+ut,pt/Y.locationSize,Q,yt,pt*lt,pt/Y.locationSize*ut*lt,Dt)}}else if($!==void 0){let yt=$[ot];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Y.location,yt);break;case 3:i.vertexAttrib3fv(Y.location,yt);break;case 4:i.vertexAttrib4fv(Y.location,yt);break;default:i.vertexAttrib1fv(Y.location,yt)}}}}T()}function L(){F();for(let y in n){let w=n[y];for(let H in w){let G=w[H];for(let J in G)h(G[J].object),delete G[J];delete w[H]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let w=n[y.id];for(let H in w){let G=w[H];for(let J in G)h(G[J].object),delete G[J];delete w[H]}delete n[y.id]}function C(y){for(let w in n){let H=n[w];if(H[y.id]===void 0)continue;let G=H[y.id];for(let J in G)h(G[J].object),delete G[J];delete H[y.id]}}function F(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:v,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Mm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==_n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let F=C===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!F)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:L,maxSamples:A}}function Sm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,S=T*4,b=u.clippingState||null;l.value=b,b=h(g,d,S,p);for(let L=0;L!==S;++L)b[L]=e[L];u.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=p+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,b=p;S!==x;++S,b+=4)o.copy(f[S]).applyMatrix4(T,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function wm(i){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=Ss:a===To&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===To)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new al(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var na=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,Vc=[.125,.215,.35,.446,.526,.582],Hi=20,ro=new na,Hc=new Yt,ao=null,oo=0,lo=0,co=!1,zi=(1+Math.sqrt(5))/2,ms=1/zi,Gc=[new V(-zi,ms,0),new V(zi,ms,0),new V(-ms,0,zi),new V(ms,0,zi),new V(0,zi,-ms),new V(0,zi,ms),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Cs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:hr,format:_n,colorSpace:Ds,depthBuffer:!1},s=Wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=Tm(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,n,s){let a=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Hc),h.toneMapping=wi,h.autoClear=!1;let p=new Ai({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new ee(new Cn,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Hc),x=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let S=this._cubeSize;Nr(s,T*S,u>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gc[(s-r-1)%Gc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ee(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let u=[],T=0;for(let C=0;C<Hi;++C){let F=C/x,v=Math.exp(-F*F/2);u.push(v),C===0?T+=v:C<m&&(T+=2*v)}for(let C=0;C<u.length;C++)u[C]=u[C]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let b=this._sizeLods[s],L=3*b*(s>S-vs?s-S+vs:0),A=4*(this._cubeSize-b);Nr(e,L,A,3*b,2*b),l.setRenderTarget(e),l.render(f,ro)}};function Em(i){let t=[],e=[],n=[],s=i,r=i-vs+1+Vc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vs?l=Vc[o-i+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,u=1,T=new Float32Array(x*g*p),S=new Float32Array(m*g*p),b=new Float32Array(u*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,F=A>2?0:-1,v=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];T.set(v,x*g*A),S.set(d,m*g*A);let y=[A,A,A,A,A,A];b.set(y,u*g*A)}let L=new hn;L.setAttribute("position",new we(T,x)),L.setAttribute("uv",new we(S,m)),L.setAttribute("faceIndex",new we(b,u)),t.push(L),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wc(i,t,e){let n=new si(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tm(i,t,e){let n=new Float32Array(Hi),s=new V(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Xc(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function qc(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Eo||l===To,h=l===Ss||l===ws;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Cs(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Cs(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let x=p[g];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let S=0,b=T.length;S<b;S+=3){let L=T[S+0],A=T[S+1],C=T[S+2];d.push(L,A,A,C,C,L)}}else if(g!==void 0){let T=g.array;x=g.version;for(let S=0,b=T.length/3-1;S<b;S+=3){let L=S+0,A=S+1,C=S+2;d.push(L,A,A,C,C,L)}}else return;let m=new(Fh(d)?Qr:jr)(d,1);m.version=x;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Im(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function f(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*x[T];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lm(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=a.attributes.position.count*S,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*L*4*f),C=new Jr(A,b,L,f);C.type=Rn,C.needsUpdate=!0;let F=S*4;for(let y=0;y<f;y++){let w=m[y],H=u[y],G=T[y],J=b*L*4*y;for(let et=0;et<w.count;et++){let $=et*F;p===!0&&(s.fromBufferAttribute(w,et),A[J+$+0]=s.x,A[J+$+1]=s.y,A[J+$+2]=s.z,A[J+$+3]=0),g===!0&&(s.fromBufferAttribute(H,et),A[J+$+4]=s.x,A[J+$+5]=s.y,A[J+$+6]=s.z,A[J+$+7]=0),x===!0&&(s.fromBufferAttribute(G,et),A[J+$+8]=s.x,A[J+$+9]=s.y,A[J+$+10]=s.z,A[J+$+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new ue(b,L)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Dm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ia=class extends tn{constructor(t,e,n,s,r,o,a,l,c,h=xs){if(h!==xs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xs&&(n=Xi),n===void 0&&h===Ts&&(n=Es),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kh=new tn,Yc=new ia(1,1),Vh=new Jr,Hh=new sl,Gh=new ea,Zc=[],Jc=[],$c=new Float32Array(16),Kc=new Float32Array(9),jc=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=Jc[t];e===void 0&&(e=new Int32Array(t),Jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Pe(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),Pe(e,n)}}function km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),Pe(e,n)}}function Vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yc.compareFunction=Nh,r=Yc):r=kh,e.setTexture2D(t||r,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gh,s)}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vh,s)}function Qm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return jm}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function lg(i,t){i.uniform2iv(this.addr,t)}function cg(i,t){i.uniform3iv(this.addr,t)}function hg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function dg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kh,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hh,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gh,r[o])}function _g(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vh,r[o])}function xg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return _g}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ho=/(\w+)(\])?(\[|\.)?/g;function Qc(i,t){i.seq.push(t),i.map[t.id]=t}function yg(i,t,e){let n=i.name,s=n.length;for(ho.lastIndex=0;;){let r=ho.exec(n),o=ho.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qc(e,c===void 0?new ol(a,i,t):new ll(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new cl(a),Qc(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function th(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mg=37297,bg=0;function Sg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var eh=new Kt;function wg(i){ae._getMatrix(eh,ae.workingColorSpace,i);let t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sg(i.getShaderSource(t),o)}else return s}function Eg(i,t){let e=wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tg(i,t){let e;switch(t){case $u:e="Linear";break;case Ku:e="Reinhard";break;case ju:e="Cineon";break;case Qu:e="ACESFilmic";break;case ef:e="AgX";break;case Pl:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fr=new V;function Ag(){ae.getLuminanceCoefficients(Fr);let i=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nr(i){return i!==""}function ih(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Pg,Dg)}var Lg=new Map;function Dg(i,t){let e=jt[t];if(e===void 0){let n=Lg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(Ug,Ng)}function Ng(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Og(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function zg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Zu:t="ENVMAP_BLENDING_MIX";break;case Ju:t="ENVMAP_BLENDING_ADD";break}return t}function kg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fg(e),c=Og(e),h=Bg(e),f=zg(e),d=kg(e),p=Rg(e),g=Cg(r),x=s.createProgram(),m,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),u.length>0&&(u+=`
`)):(m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),u=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?jt.tonemapping_pars_fragment:"",e.toneMapping!==wi?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Eg("linearToOutputTexel",e.outputColorSpace),Ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=hl(o),o=ih(o,e),o=sh(o,e),a=hl(a),a=ih(a,e),a=sh(a,e),o=rh(o),a=rh(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=T+m+o,b=T+u+a,L=th(s,s.VERTEX_SHADER,S),A=th(s,s.FRAGMENT_SHADER,b);s.attachShader(x,L),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(w){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(L).trim(),J=s.getShaderInfoLog(A).trim(),et=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,A);else{let ot=nh(s,L,"vertex"),Y=nh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+ot+`
`+Y)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||J==="")&&($=!1);$&&(w.diagnostics={runnable:et,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:u}})}s.deleteShader(L),s.deleteShader(A),F=new Ms(s,x),v=Ig(s,x)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Mg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=A,this}var Hg=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fl(t),e.set(t,n)),n}},fl=class{constructor(t){this.id=Hg++,this.code=t,this.usedTimes=0}};function Gg(i,t,e,n,s,r,o){let a=new Kr,l=new ul,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,w,H,G){let J=H.fog,et=G.geometry,$=v.isMeshStandardMaterial?H.environment:null,ot=(v.isMeshStandardMaterial?e:t).get(v.envMap||$),Y=ot&&ot.mapping===ga?ot.image.height:null,ct=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let yt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,pt=yt!==void 0?yt.length:0,Ft=0;et.morphAttributes.position!==void 0&&(Ft=1),et.morphAttributes.normal!==void 0&&(Ft=2),et.morphAttributes.color!==void 0&&(Ft=3);let qt,Q,lt,Dt;if(ct){let ce=Fn[ct];qt=ce.vertexShader,Q=ce.fragmentShader}else qt=v.vertexShader,Q=v.fragmentShader,l.update(v),lt=l.getVertexShaderID(v),Dt=l.getFragmentShaderID(v);let ut=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),X=G.isInstancedMesh===!0,z=G.isBatchedMesh===!0,st=!!v.map,mt=!!v.matcap,Et=!!ot,P=!!v.aoMap,le=!!v.lightMap,Pt=!!v.bumpMap,Tt=!!v.normalMap,Bt=!!v.displacementMap,se=!!v.emissiveMap,Ut=!!v.metalnessMap,E=!!v.roughnessMap,_=v.anisotropy>0,W=v.clearcoat>0,nt=v.dispersion>0,at=v.iridescence>0,tt=v.sheen>0,kt=v.transmission>0,Mt=_&&!!v.anisotropyMap,Ct=W&&!!v.clearcoatMap,ne=W&&!!v.clearcoatNormalMap,ft=W&&!!v.clearcoatRoughnessMap,It=at&&!!v.iridescenceMap,Gt=at&&!!v.iridescenceThicknessMap,Ht=tt&&!!v.sheenColorMap,wt=tt&&!!v.sheenRoughnessMap,te=!!v.specularMap,Zt=!!v.specularColorMap,me=!!v.specularIntensityMap,N=kt&&!!v.transmissionMap,bt=kt&&!!v.thicknessMap,K=!!v.gradientMap,rt=!!v.alphaMap,At=v.alphaTest>0,gt=!!v.alphaHash,Xt=!!v.extensions,Me=wi;v.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Re={shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:qt,fragmentShader:Q,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:Dt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:z,batchingColor:z&&G._colorsTexture!==null,instancing:X,instancingColor:X&&G.instanceColor!==null,instancingMorph:X&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ds,alphaToCoverage:!!v.alphaToCoverage,map:st,matcap:mt,envMap:Et,envMapMode:Et&&ot.mapping,envMapCubeUVHeight:Y,aoMap:P,lightMap:le,bumpMap:Pt,normalMap:Tt,displacementMap:d&&Bt,emissiveMap:se,normalMapObjectSpace:Tt&&v.normalMapType===of,normalMapTangentSpace:Tt&&v.normalMapType===Uh,metalnessMap:Ut,roughnessMap:E,anisotropy:_,anisotropyMap:Mt,clearcoat:W,clearcoatMap:Ct,clearcoatNormalMap:ne,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:at,iridescenceMap:It,iridescenceThicknessMap:Gt,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:te,specularColorMap:Zt,specularIntensityMap:me,transmission:kt,transmissionMap:N,thicknessMap:bt,gradientMap:K,opaque:v.transparent===!1&&v.blending===_s&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:At,alphaHash:gt,combine:v.combine,mapUv:st&&x(v.map.channel),aoMapUv:P&&x(v.aoMap.channel),lightMapUv:le&&x(v.lightMap.channel),bumpMapUv:Pt&&x(v.bumpMap.channel),normalMapUv:Tt&&x(v.normalMap.channel),displacementMapUv:Bt&&x(v.displacementMap.channel),emissiveMapUv:se&&x(v.emissiveMap.channel),metalnessMapUv:Ut&&x(v.metalnessMap.channel),roughnessMapUv:E&&x(v.roughnessMap.channel),anisotropyMapUv:Mt&&x(v.anisotropyMap.channel),clearcoatMapUv:Ct&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(v.sheenRoughnessMap.channel),specularMapUv:te&&x(v.specularMap.channel),specularColorMapUv:Zt&&x(v.specularColorMap.channel),specularIntensityMapUv:me&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:bt&&x(v.thicknessMap.channel),alphaMapUv:rt&&x(v.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Tt||_),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!et.attributes.uv&&(st||rt),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_t,skinning:G.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:st&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qe,flipSided:v.side===Ue,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function u(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)y.push(w),y.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(T(y,v),S(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function T(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let y=g[v.type],w;if(y){let H=Fn[y];w=Df.clone(H.uniforms)}else w=v.uniforms;return w}function L(v,y){let w;for(let H=0,G=h.length;H<G;H++){let J=h[H];if(J.cacheKey===y){w=J,++w.usedTimes;break}}return w===void 0&&(w=new Vg(i,y,v,r),h.push(w)),w}function A(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function C(v){l.remove(v)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:L,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:F}}function Wg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,g,x,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=m),t++,u}function a(f,d,p,g,x,m){let u=o(f,d,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,g,x,m){let u=o(f,d,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||Xg),n.length>1&&n.sort(d||oh),s.length>1&&s.sort(d||oh)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lh,i.set(n,[o])):s>=r.length?(o=new lh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Yt};break;case"SpotLight":e={position:new V,direction:new V,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jg=0;function $g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kg(i){let t=new Yg,e=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Qt,o=new Qt;function a(c){let h=0,f=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,T=0,S=0,b=0,L=0,A=0,C=0;c.sort($g);for(let v=0,y=c.length;v<y;v++){let w=c[v],H=w.color,G=w.intensity,J=w.distance,et=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=H.r*G,f+=H.g*G,d+=H.b*G;else if(w.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(w.sh.coefficients[$],G);C++}else if(w.isDirectionalLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let ot=w.shadow,Y=e.get(w);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=w.shadow.matrix,T++}n.directional[p]=$,p++}else if(w.isSpotLight){let $=t.get(w);$.position.setFromMatrixPosition(w.matrixWorld),$.color.copy(H).multiplyScalar(G),$.distance=J,$.coneCos=Math.cos(w.angle),$.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),$.decay=w.decay,n.spot[x]=$;let ot=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,ot.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[x]=ot.matrix,w.castShadow){let Y=e.get(w);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=et,b++}x++}else if(w.isRectAreaLight){let $=t.get(w);$.color.copy(H).multiplyScalar(G),$.halfWidth.set(w.width*.5,0,0),$.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=$,m++}else if(w.isPointLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),$.distance=w.distance,$.decay=w.decay,w.castShadow){let ot=w.shadow,Y=e.get(w);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=w.shadow.matrix,S++}n.point[g]=$,g++}else if(w.isHemisphereLight){let $=t.get(w);$.skyColor.copy(w.color).multiplyScalar(G),$.groundColor.copy(w.groundColor).multiplyScalar(G),n.hemi[u]=$,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==u||F.numDirectionalShadows!==T||F.numPointShadows!==S||F.numSpotShadows!==b||F.numSpotMaps!==L||F.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=u,F.numDirectionalShadows=T,F.numPointShadows=S,F.numSpotShadows=b,F.numSpotMaps=L,F.numLightProbes=C,n.version=Jg++)}function l(c,h){let f=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let S=c[u];if(S.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ch(i){let t=new Kg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ch(i),t.set(s,[a])):r>=o.length?(a=new ch(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dl=class extends qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`;function e0(i,t,e){let n=new ar,s=new ue,r=new ue,o=new he,a=new dl({depthPacking:af}),l=new pl,c={},h=e.maxTextureSize,f={[Ei]:Ue,[Ue]:Ei,[Qe]:Qe},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Qg,fragmentShader:t0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let u=this.type;this.render=function(A,C,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Si),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let G=u!==Qn&&this.type===Qn,J=u===Qn&&this.type!==Qn;for(let et=0,$=A.length;et<$;et++){let ot=A[et],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ct=Y.getFrameExtents();if(s.multiply(ct),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,Y.mapSize.y=r.y)),Y.map===null||G===!0||J===!0){let pt=this.type!==Qn?{minFilter:ln,magFilter:ln}:{};Y.map!==null&&Y.map.dispose(),Y.map=new si(s.x,s.y,pt),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let yt=Y.getViewportCount();for(let pt=0;pt<yt;pt++){let Ft=Y.getViewport(pt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),H.viewport(o),Y.updateMatrices(ot,pt),n=Y.getFrustum(),b(C,F,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Qn&&T(Y,F),Y.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,w)};function T(A,C){let F=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,F,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,F,p,x,null)}function S(A,C,F,v){let y=null,w=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)y=w;else if(y=F.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=y.uuid,G=C.uuid,J=c[H];J===void 0&&(J={},c[H]=J);let et=J[G];et===void 0&&(et=y.clone(),J[G]=et,C.addEventListener("dispose",L)),y=et}if(y.visible=C.visible,y.wireframe=C.wireframe,v===Qn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:f[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=i.properties.get(y);H.light=F}return y}function b(A,C,F,v,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let G=t.update(A),J=A.material;if(Array.isArray(J)){let et=G.groups;for(let $=0,ot=et.length;$<ot;$++){let Y=et[$],ct=J[Y.materialIndex];if(ct&&ct.visible){let yt=S(A,ct,v,y);A.onBeforeShadow(i,A,C,F,G,yt,Y),i.renderBufferDirect(F,null,G,yt,A,Y),A.onAfterShadow(i,A,C,F,G,yt,Y)}}}else if(J.visible){let et=S(A,J,v,y);A.onBeforeShadow(i,A,C,F,G,et,null),i.renderBufferDirect(F,null,G,et,A,null),A.onAfterShadow(i,A,C,F,G,et,null)}}let H=A.children;for(let G=0,J=H.length;G<J;G++)b(H[G],C,F,v,y)}function L(A){A.target.removeEventListener("dispose",L);for(let F in c){let v=c[F],y=A.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var n0={[_o]:xo,[yo]:So,[Mo]:wo,[bs]:bo,[xo]:_o,[So]:yo,[wo]:Mo,[bo]:bs};function i0(i,t){function e(){let N=!1,bt=new he,K=null,rt=new he(0,0,0,0);return{setMask:function(At){K!==At&&!N&&(i.colorMask(At,At,At,At),K=At)},setLocked:function(At){N=At},setClear:function(At,gt,Xt,Me,Re){Re===!0&&(At*=Me,gt*=Me,Xt*=Me),bt.set(At,gt,Xt,Me),rt.equals(bt)===!1&&(i.clearColor(At,gt,Xt,Me),rt.copy(bt))},reset:function(){N=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,bt=!1,K=null,rt=null,At=null;return{setReversed:function(gt){if(bt!==gt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Me=At;At=null,this.setClear(Me)}bt=gt},getReversed:function(){return bt},setTest:function(gt){gt?ut(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!N&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(bt&&(gt=n0[gt]),rt!==gt){switch(gt){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=gt}},setLocked:function(gt){N=gt},setClear:function(gt){At!==gt&&(bt&&(gt=1-gt),i.clearDepth(gt),At=gt)},reset:function(){N=!1,K=null,rt=null,At=null,bt=!1}}}function s(){let N=!1,bt=null,K=null,rt=null,At=null,gt=null,Xt=null,Me=null,Re=null;return{setTest:function(ce){N||(ce?ut(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ce){bt!==ce&&!N&&(i.stencilMask(ce),bt=ce)},setFunc:function(ce,nn,R){(K!==ce||rt!==nn||At!==R)&&(i.stencilFunc(ce,nn,R),K=ce,rt=nn,At=R)},setOp:function(ce,nn,R){(gt!==ce||Xt!==nn||Me!==R)&&(i.stencilOp(ce,nn,R),gt=ce,Xt=nn,Me=R)},setLocked:function(ce){N=ce},setClear:function(ce){Re!==ce&&(i.clearStencil(ce),Re=ce)},reset:function(){N=!1,bt=null,K=null,rt=null,At=null,gt=null,Xt=null,Me=null,Re=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,T=null,S=null,b=null,L=null,A=null,C=new Yt(0,0,0),F=0,v=!1,y=null,w=null,H=null,G=null,J=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ot=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=ot>=2);let ct=null,yt={},pt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),qt=new he().fromArray(pt),Q=new he().fromArray(Ft);function lt(N,bt,K,rt){let At=new Uint8Array(4),gt=i.createTexture();i.bindTexture(N,gt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<K;Xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(bt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return gt}let Dt={};Dt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(bs),Pt(!1),Tt(hc),ut(i.CULL_FACE),P(Si);function ut(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function _t(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function X(N,bt){return f[N]!==bt?(i.bindFramebuffer(N,bt),f[N]=bt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function z(N,bt){let K=p,rt=!1;if(N){K=d.get(bt),K===void 0&&(K=[],d.set(bt,K));let At=N.textures;if(K.length!==At.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Xt=At.length;gt<Xt;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=At.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function st(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let mt={[ki]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};mt[Du]=i.MIN,mt[Uu]=i.MAX;let Et={[Nu]:i.ZERO,[Fu]:i.ONE,[Ou]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,bt,K,rt,At,gt,Xt,Me,Re,ce){if(N===Si){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),N!==Iu){if(N!==m||ce!==v){if((u!==ki||b!==ki)&&(i.blendEquation(i.FUNC_ADD),u=ki,b=ki),ce)switch(N){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,S=null,L=null,A=null,C.set(0,0,0),F=0,m=N,v=ce}return}At=At||bt,gt=gt||K,Xt=Xt||rt,(bt!==u||At!==b)&&(i.blendEquationSeparate(mt[bt],mt[At]),u=bt,b=At),(K!==T||rt!==S||gt!==L||Xt!==A)&&(i.blendFuncSeparate(Et[K],Et[rt],Et[gt],Et[Xt]),T=K,S=rt,L=gt,A=Xt),(Me.equals(C)===!1||Re!==F)&&(i.blendColor(Me.r,Me.g,Me.b,Re),C.copy(Me),F=Re),m=N,v=!1}function le(N,bt){N.side===Qe?_t(i.CULL_FACE):ut(i.CULL_FACE);let K=N.side===Ue;bt&&(K=!K),Pt(K),N.blending===_s&&N.transparent===!1?P(Si):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;a.setTest(rt),rt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Tt(N){N!==Ru?(ut(i.CULL_FACE),N!==w&&(N===hc?i.cullFace(i.BACK):N===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),w=N}function Bt(N){N!==H&&($&&i.lineWidth(N),H=N)}function se(N,bt,K){N?(ut(i.POLYGON_OFFSET_FILL),(G!==bt||J!==K)&&(i.polygonOffset(bt,K),G=bt,J=K)):_t(i.POLYGON_OFFSET_FILL)}function Ut(N){N?ut(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function E(N){N===void 0&&(N=i.TEXTURE0+et-1),ct!==N&&(i.activeTexture(N),ct=N)}function _(N,bt,K){K===void 0&&(ct===null?K=i.TEXTURE0+et-1:K=ct);let rt=yt[K];rt===void 0&&(rt={type:void 0,texture:void 0},yt[K]=rt),(rt.type!==N||rt.texture!==bt)&&(ct!==K&&(i.activeTexture(K),ct=K),i.bindTexture(N,bt||Dt[N]),rt.type=N,rt.texture=bt)}function W(){let N=yt[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(N){qt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),qt.copy(N))}function wt(N){Q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function te(N,bt){let K=c.get(bt);K===void 0&&(K=new WeakMap,c.set(bt,K));let rt=K.get(N);rt===void 0&&(rt=i.getUniformBlockIndex(bt,N.name),K.set(N,rt))}function Zt(N,bt){let rt=c.get(bt).get(N);l.get(bt)!==rt&&(i.uniformBlockBinding(bt,rt,N.__bindingPointIndex),l.set(bt,rt))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,yt={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,T=null,S=null,b=null,L=null,A=null,C=new Yt(0,0,0),F=0,v=!1,y=null,w=null,H=null,G=null,J=null,qt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:_t,bindFramebuffer:X,drawBuffers:z,useProgram:st,setBlending:P,setMaterial:le,setFlipSided:Pt,setCullFace:Tt,setLineWidth:Bt,setPolygonOffset:se,setScissorTest:Ut,activeTexture:E,bindTexture:_,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:It,texImage3D:Gt,updateUBOMapping:te,uniformBlockBinding:Zt,texStorage2D:ne,texStorage3D:ft,texSubImage2D:tt,texSubImage3D:kt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ct,scissor:Ht,viewport:wt,reset:me}}function hh(i,t,e,n){let s=s0(n);switch(e){case Rh:return i*t;case Ih:return i*t;case Ph:return i*t*2;case Nl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Lh:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Jo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dh:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(i){switch(i){case ii:case Eh:return{byteLength:1,components:1};case rr:case Th:case hr:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case Xi:case Ll:case Rn:return{byteLength:4,components:1};case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function r0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return p?new OffscreenCanvas(E,_):Yr("canvas")}function x(E,_,W){let nt=1,at=Ut(E);if((at.width>W||at.height>W)&&(nt=W/Math.max(at.width,at.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let tt=Math.floor(nt*at.width),kt=Math.floor(nt*at.height);f===void 0&&(f=g(tt,kt));let Mt=_?g(tt,kt):f;return Mt.width=tt,Mt.height=kt,Mt.getContext("2d").drawImage(E,0,0,tt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+kt+")."),Mt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,_,W,nt,at=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let tt=_;if(_===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),_===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),_===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),_===i.RGBA){let kt=at?va:ae.getTransfer(nt);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=kt===ve?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function b(E,_){let W;return E?_===null||_===Xi||_===Es?W=i.DEPTH24_STENCIL8:_===Rn?W=i.DEPTH32F_STENCIL8:_===rr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xi||_===Es?W=i.DEPTH_COMPONENT24:_===Rn?W=i.DEPTH_COMPONENT32F:_===rr&&(W=i.DEPTH_COMPONENT16),W}function L(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==Bn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function A(E){let _=E.target;_.removeEventListener("dispose",A),F(_),_.isVideoTexture&&h.delete(_)}function C(E){let _=E.target;_.removeEventListener("dispose",C),y(_)}function F(E){let _=n.get(E);if(_.__webglInit===void 0)return;let W=E.source,nt=d.get(W);if(nt){let at=nt[_.__cacheKey];at.usedTimes--,at.usedTimes===0&&v(E),Object.keys(nt).length===0&&d.delete(W)}n.remove(E)}function v(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let W=E.source,nt=d.get(W);delete nt[_.__cacheKey],o.memory.textures--}function y(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(_.__webglFramebuffer[nt]))for(let at=0;at<_.__webglFramebuffer[nt].length;at++)i.deleteFramebuffer(_.__webglFramebuffer[nt][at]);else i.deleteFramebuffer(_.__webglFramebuffer[nt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[nt])}else{if(Array.isArray(_.__webglFramebuffer))for(let nt=0;nt<_.__webglFramebuffer.length;nt++)i.deleteFramebuffer(_.__webglFramebuffer[nt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let nt=0;nt<_.__webglColorRenderbuffer.length;nt++)_.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[nt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let W=E.textures;for(let nt=0,at=W.length;nt<at;nt++){let tt=n.get(W[nt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(W[nt])}n.remove(E)}let w=0;function H(){w=0}function G(){let E=w;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),w+=1,E}function J(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function et(E,_){let W=n.get(E);if(E.isVideoTexture&&Bt(E),E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){let nt=E.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,E,_);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function $(E,_){let W=n.get(E);if(E.version>0&&W.__version!==E.version){Q(W,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function ot(E,_){let W=n.get(E);if(E.version>0&&W.__version!==E.version){Q(W,E,_);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function Y(E,_){let W=n.get(E);if(E.version>0&&W.__version!==E.version){lt(W,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let ct={[sr]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},yt={[ln]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},pt={[lf]:i.NEVER,[pf]:i.ALWAYS,[cf]:i.LESS,[Nh]:i.LEQUAL,[hf]:i.EQUAL,[df]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function Ft(E,_){if(_.type===Rn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Bn||_.magFilter===Na||_.magFilter===gr||_.magFilter===Wi||_.minFilter===Bn||_.minFilter===Na||_.minFilter===gr||_.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ct[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ct[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ct[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,yt[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,yt[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==gr&&_.minFilter!==Wi||_.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qt(E,_){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",A));let nt=_.source,at=d.get(nt);at===void 0&&(at={},d.set(nt,at));let tt=J(_);if(tt!==E.__cacheKey){at[tt]===void 0&&(at[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[tt].usedTimes++;let kt=at[E.__cacheKey];kt!==void 0&&(at[E.__cacheKey].usedTimes--,kt.usedTimes===0&&v(_)),E.__cacheKey=tt,E.__webglTexture=at[tt].texture}return W}function Q(E,_,W){let nt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(nt=i.TEXTURE_3D);let at=qt(E,_),tt=_.source;e.bindTexture(nt,E.__webglTexture,i.TEXTURE0+W);let kt=n.get(tt);if(tt.version!==kt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);let Mt=ae.getPrimaries(ae.workingColorSpace),Ct=_.colorSpace===On?null:ae.getPrimaries(_.colorSpace),ne=_.colorSpace===On||Mt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ft=x(_.image,!1,s.maxTextureSize);ft=se(_,ft);let It=r.convert(_.format,_.colorSpace),Gt=r.convert(_.type),Ht=S(_.internalFormat,It,Gt,_.colorSpace,_.isVideoTexture);Ft(nt,_);let wt,te=_.mipmaps,Zt=_.isVideoTexture!==!0,me=kt.__version===void 0||at===!0,N=tt.dataReady,bt=L(_,ft);if(_.isDepthTexture)Ht=b(_.format===Ts,_.type),me&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Ht,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Ht,ft.width,ft.height,0,It,Gt,null));else if(_.isDataTexture)if(te.length>0){Zt&&me&&e.texStorage2D(i.TEXTURE_2D,bt,Ht,te[0].width,te[0].height);for(let K=0,rt=te.length;K<rt;K++)wt=te[K],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,wt.width,wt.height,It,Gt,wt.data):e.texImage2D(i.TEXTURE_2D,K,Ht,wt.width,wt.height,0,It,Gt,wt.data);_.generateMipmaps=!1}else Zt?(me&&e.texStorage2D(i.TEXTURE_2D,bt,Ht,ft.width,ft.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,It,Gt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,ft.width,ft.height,0,It,Gt,ft.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Zt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ht,te[0].width,te[0].height,ft.depth);for(let K=0,rt=te.length;K<rt;K++)if(wt=te[K],_.format!==_n)if(It!==null)if(Zt){if(N)if(_.layerUpdates.size>0){let At=hh(wt.width,wt.height,_.format,_.type);for(let gt of _.layerUpdates){let Xt=wt.data.subarray(gt*At/wt.data.BYTES_PER_ELEMENT,(gt+1)*At/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,gt,wt.width,wt.height,1,It,Xt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,wt.width,wt.height,ft.depth,It,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ht,wt.width,wt.height,ft.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,wt.width,wt.height,ft.depth,It,Gt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Ht,wt.width,wt.height,ft.depth,0,It,Gt,wt.data)}else{Zt&&me&&e.texStorage2D(i.TEXTURE_2D,bt,Ht,te[0].width,te[0].height);for(let K=0,rt=te.length;K<rt;K++)wt=te[K],_.format!==_n?It!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,wt.width,wt.height,It,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,wt.width,wt.height,It,Gt,wt.data):e.texImage2D(i.TEXTURE_2D,K,Ht,wt.width,wt.height,0,It,Gt,wt.data)}else if(_.isDataArrayTexture)if(Zt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ht,ft.width,ft.height,ft.depth),N)if(_.layerUpdates.size>0){let K=hh(ft.width,ft.height,_.format,_.type);for(let rt of _.layerUpdates){let At=ft.data.subarray(rt*K/ft.data.BYTES_PER_ELEMENT,(rt+1)*K/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ft.width,ft.height,1,It,Gt,At)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,It,Gt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,ft.width,ft.height,ft.depth,0,It,Gt,ft.data);else if(_.isData3DTexture)Zt?(me&&e.texStorage3D(i.TEXTURE_3D,bt,Ht,ft.width,ft.height,ft.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,It,Gt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,ft.width,ft.height,ft.depth,0,It,Gt,ft.data);else if(_.isFramebufferTexture){if(me)if(Zt)e.texStorage2D(i.TEXTURE_2D,bt,Ht,ft.width,ft.height);else{let K=ft.width,rt=ft.height;for(let At=0;At<bt;At++)e.texImage2D(i.TEXTURE_2D,At,Ht,K,rt,0,It,Gt,null),K>>=1,rt>>=1}}else if(te.length>0){if(Zt&&me){let K=Ut(te[0]);e.texStorage2D(i.TEXTURE_2D,bt,Ht,K.width,K.height)}for(let K=0,rt=te.length;K<rt;K++)wt=te[K],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,It,Gt,wt):e.texImage2D(i.TEXTURE_2D,K,Ht,It,Gt,wt);_.generateMipmaps=!1}else if(Zt){if(me){let K=Ut(ft);e.texStorage2D(i.TEXTURE_2D,bt,Ht,K.width,K.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Gt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Ht,It,Gt,ft);m(_)&&u(nt),kt.__version=tt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function lt(E,_,W){if(_.image.length!==6)return;let nt=qt(E,_),at=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let tt=n.get(at);if(at.version!==tt.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let kt=ae.getPrimaries(ae.workingColorSpace),Mt=_.colorSpace===On?null:ae.getPrimaries(_.colorSpace),Ct=_.colorSpace===On||kt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ne=_.isCompressedTexture||_.image[0].isCompressedTexture,ft=_.image[0]&&_.image[0].isDataTexture,It=[];for(let rt=0;rt<6;rt++)!ne&&!ft?It[rt]=x(_.image[rt],!0,s.maxCubemapSize):It[rt]=ft?_.image[rt].image:_.image[rt],It[rt]=se(_,It[rt]);let Gt=It[0],Ht=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),te=S(_.internalFormat,Ht,wt,_.colorSpace),Zt=_.isVideoTexture!==!0,me=tt.__version===void 0||nt===!0,N=at.dataReady,bt=L(_,Gt);Ft(i.TEXTURE_CUBE_MAP,_);let K;if(ne){Zt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,te,Gt.width,Gt.height);for(let rt=0;rt<6;rt++){K=It[rt].mipmaps;for(let At=0;At<K.length;At++){let gt=K[At];_.format!==_n?Ht!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,gt.width,gt.height,Ht,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,te,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,gt.width,gt.height,Ht,wt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,te,gt.width,gt.height,0,Ht,wt,gt.data)}}}else{if(K=_.mipmaps,Zt&&me){K.length>0&&bt++;let rt=Ut(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,te,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ft){Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,It[rt].width,It[rt].height,Ht,wt,It[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,te,It[rt].width,It[rt].height,0,Ht,wt,It[rt].data);for(let At=0;At<K.length;At++){let Xt=K[At].image[rt].image;Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,Xt.width,Xt.height,Ht,wt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,te,Xt.width,Xt.height,0,Ht,wt,Xt.data)}}else{Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ht,wt,It[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,te,Ht,wt,It[rt]);for(let At=0;At<K.length;At++){let gt=K[At];Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,Ht,wt,gt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,te,Ht,wt,gt.image[rt])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),tt.__version=at.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Dt(E,_,W,nt,at,tt){let kt=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),Ct=S(W.internalFormat,kt,Mt,W.colorSpace),ne=n.get(_),ft=n.get(W);if(ft.__renderTarget=_,!ne.__hasExternalTextures){let It=Math.max(1,_.width>>tt),Gt=Math.max(1,_.height>>tt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,Ct,It,Gt,_.depth,0,kt,Mt,null):e.texImage2D(at,tt,Ct,It,Gt,0,kt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Tt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,at,ft.__webglTexture,0,Pt(_)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,at,ft.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let nt=_.depthTexture,at=nt&&nt.isDepthTexture?nt.type:null,tt=b(_.stencilBuffer,at),kt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Pt(_);Tt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,tt,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,tt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,E)}else{let nt=_.textures;for(let at=0;at<nt.length;at++){let tt=nt[at],kt=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),Ct=S(tt.internalFormat,kt,Mt,tt.colorSpace),ne=Pt(_);W&&Tt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Ct,_.width,_.height):Tt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Ct,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(_.depthTexture);nt.__renderTarget=_,(!nt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et(_.depthTexture,0);let at=nt.__webglTexture,tt=Pt(_);if(_.depthTexture.format===xs)Tt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(_.depthTexture.format===Ts)Tt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function X(E){let _=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),nt){let at=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,nt.removeEventListener("dispose",at)};nt.addEventListener("dispose",at),_.__depthDisposeCallback=at}_.__boundDepthTexture=nt}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");_t(_.__webglFramebuffer,E)}else if(W){_.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[nt]),_.__webglDepthbuffer[nt]===void 0)_.__webglDepthbuffer[nt]=i.createRenderbuffer(),ut(_.__webglDepthbuffer[nt],E,!1);else{let at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ut(_.__webglDepthbuffer,E,!1);else{let nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(E,_,W){let nt=n.get(E);_!==void 0&&Dt(nt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&X(E)}function st(E){let _=E.texture,W=n.get(E),nt=n.get(_);E.addEventListener("dispose",C);let at=E.textures,tt=E.isWebGLCubeRenderTarget===!0,kt=at.length>1;if(kt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=_.version,o.memory.textures++),tt){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<_.mipmaps.length;Ct++)W.__webglFramebuffer[Mt][Ct]=i.createFramebuffer()}else W.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<_.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Mt=0,Ct=at.length;Mt<Ct;Mt++){let ne=n.get(at[Mt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Tt(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<at.length;Mt++){let Ct=at[Mt];W.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);let ne=r.convert(Ct.format,Ct.colorSpace),ft=r.convert(Ct.type),It=S(Ct.internalFormat,ne,ft,Ct.colorSpace,E.isXRRenderTarget===!0),Gt=Pt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,It,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,_);for(let Mt=0;Mt<6;Mt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ct=0;Ct<_.mipmaps.length;Ct++)Dt(W.__webglFramebuffer[Mt][Ct],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else Dt(W.__webglFramebuffer[Mt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Mt=0,Ct=at.length;Mt<Ct;Mt++){let ne=at[Mt],ft=n.get(ne);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Ft(i.TEXTURE_2D,ne),Dt(W.__webglFramebuffer,E,ne,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(ne)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Mt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,nt.__webglTexture),Ft(Mt,_),_.mipmaps&&_.mipmaps.length>0)for(let Ct=0;Ct<_.mipmaps.length;Ct++)Dt(W.__webglFramebuffer[Ct],E,_,i.COLOR_ATTACHMENT0,Mt,Ct);else Dt(W.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,Mt,0);m(_)&&u(Mt),e.unbindTexture()}E.depthBuffer&&X(E)}function mt(E){let _=E.textures;for(let W=0,nt=_.length;W<nt;W++){let at=_[W];if(m(at)){let tt=T(E),kt=n.get(at).__webglTexture;e.bindTexture(tt,kt),u(tt),e.unbindTexture()}}}let Et=[],P=[];function le(E){if(E.samples>0){if(Tt(E)===!1){let _=E.textures,W=E.width,nt=E.height,at=i.COLOR_BUFFER_BIT,tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(E),Mt=_.length>1;if(Mt)for(let Ct=0;Ct<_.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ct=0;Ct<_.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ct]);let ne=n.get(_[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,at,i.NEAREST),l===!0&&(Et.length=0,P.length=0,Et.push(i.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Et.push(tt),P.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ct=0;Ct<_.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ct]);let ne=n.get(_[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Pt(E){return Math.min(s.maxSamples,E.samples)}function Tt(E){let _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Bt(E){let _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function se(E,_){let W=E.colorSpace,nt=E.format,at=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==Ds&&W!==On&&(ae.getTransfer(W)===ve?(nt!==_n||at!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),_}function Ut(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.setTexture2D=et,this.setTexture2DArray=$,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=z,this.setupRenderTarget=st,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Tt}function a0(i,t){function e(n,s=On){let r,o=ae.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.BYTE;if(n===Th)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===_n)return i.RGBA;if(n===Ih)return i.LUMINANCE;if(n===Ph)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Lh)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Gr)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Jo||n===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Ko||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},o0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,x=new gl,m=e.getContextAttributes(),u=null,T=null,S=[],b=[],L=new ue,A=null,C=new Ge;C.viewport=new he;let F=new Ge;F.viewport=new he;let v=[C,F],y=new ml,w=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let lt=S[Q];return lt===void 0&&(lt=new ir,S[Q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Q){let lt=S[Q];return lt===void 0&&(lt=new ir,S[Q]=lt),lt.getGripSpace()},this.getHand=function(Q){let lt=S[Q];return lt===void 0&&(lt=new ir,S[Q]=lt),lt.getHandSpace()};function G(Q){let lt=b.indexOf(Q.inputSource);if(lt===-1)return;let Dt=S[lt];Dt!==void 0&&(Dt.update(Q.inputSource,Q.frame,c||o),Dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function J(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",et);for(let Q=0;Q<S.length;Q++){let lt=b[Q];lt!==null&&(b[Q]=null,S[Q].disconnect(lt))}w=null,H=null,x.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,T=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",J),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new si(p.framebufferWidth,p.framebufferHeight,{format:_n,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Dt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Ts:xs,Dt=m.stencil?Es:Xi);let _t={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new si(d.textureWidth,d.textureHeight,{format:_n,type:ii,depthTexture:new ia(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(Q){for(let lt=0;lt<Q.removed.length;lt++){let Dt=Q.removed[lt],ut=b.indexOf(Dt);ut>=0&&(b[ut]=null,S[ut].disconnect(Dt))}for(let lt=0;lt<Q.added.length;lt++){let Dt=Q.added[lt],ut=b.indexOf(Dt);if(ut===-1){for(let X=0;X<S.length;X++)if(X>=b.length){b.push(Dt),ut=X;break}else if(b[X]===null){b[X]=Dt,ut=X;break}if(ut===-1)break}let _t=S[ut];_t&&_t.connect(Dt)}}let $=new V,ot=new V;function Y(Q,lt,Dt){$.setFromMatrixPosition(lt.matrixWorld),ot.setFromMatrixPosition(Dt.matrixWorld);let ut=$.distanceTo(ot),_t=lt.projectionMatrix.elements,X=Dt.projectionMatrix.elements,z=_t[14]/(_t[10]-1),st=_t[14]/(_t[10]+1),mt=(_t[9]+1)/_t[5],Et=(_t[9]-1)/_t[5],P=(_t[8]-1)/_t[0],le=(X[8]+1)/X[0],Pt=z*P,Tt=z*le,Bt=ut/(-P+le),se=Bt*-P;if(lt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(se),Q.translateZ(Bt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),_t[10]===-1)Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Ut=z+Bt,E=st+Bt,_=Pt-se,W=Tt+(ut-se),nt=mt*st/E*Ut,at=Et*st/E*Ut;Q.projectionMatrix.makePerspective(_,W,nt,at,Ut,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,lt){lt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(lt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let lt=Q.near,Dt=Q.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),y.near=F.near=C.near=lt,y.far=F.far=C.far=Dt,(w!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,H=y.far),C.layers.mask=Q.layers.mask|2,F.layers.mask=Q.layers.mask|4,y.layers.mask=C.layers.mask|F.layers.mask;let ut=Q.parent,_t=y.cameras;ct(y,ut);for(let X=0;X<_t.length;X++)ct(_t[X],ut);_t.length===2?Y(y,C,F):y.projectionMatrix.copy(C.projectionMatrix),yt(Q,y,ut)};function yt(Q,lt,Dt){Dt===null?Q.matrix.copy(lt.matrixWorld):(Q.matrix.copy(Dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(lt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=el*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let pt=null;function Ft(Q,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){let Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let ut=!1;Dt.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let X=0;X<Dt.length;X++){let z=Dt[X],st=null;if(p!==null)st=p.getViewport(z);else{let Et=f.getViewSubImage(d,z);st=Et.viewport,X===0&&(t.setRenderTargetTextures(T,Et.colorTexture,d.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(T))}let mt=v[X];mt===void 0&&(mt=new Ge,mt.layers.enable(X),mt.viewport=new he,v[X]=mt),mt.matrix.fromArray(z.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(z.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(st.x,st.y,st.width,st.height),X===0&&(y.matrix.copy(mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(mt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let X=f.getDepthInformation(Dt[0]);X&&X.isValid&&X.texture&&x.init(t,X,s.renderState)}}for(let Dt=0;Dt<S.length;Dt++){let ut=b[Dt],_t=S[Dt];ut!==null&&_t!==void 0&&_t.update(ut,lt,c||o)}pt&&pt(Q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let qt=new zh;qt.setAnimationLoop(Ft),this.setAnimationLoop=function(Q){pt=Q},this.dispose=function(){}}},Bi=new cn,h0=new Qt;function u0(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Bh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,S,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,b)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,T,S):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ue&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ue&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=t.get(u),S=T.envMap,b=T.envMapRotation;S&&(m.envMap.value=S,Bi.copy(b),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Bi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ue&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let b=S.program;n.uniformBlockBinding(T,b)}function c(T,S){let b=s[T.id];b===void 0&&(g(T),b=h(T),s[T.id]=b,T.addEventListener("dispose",m));let L=S.program;n.updateUBOMapping(T,L);let A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){let S=f();T.__bindingPointIndex=S;let b=i.createBuffer(),L=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=s[T.id],b=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,C=b.length;A<C;A++){let F=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,y=F.length;v<y;v++){let w=F[v];if(p(w,A,v,L)===!0){let H=w.__offset,G=Array.isArray(w.value)?w.value:[w.value],J=0;for(let et=0;et<G.length;et++){let $=G[et],ot=x($);typeof $=="number"||typeof $=="boolean"?(w.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,H+J,w.__data)):$.isMatrix3?(w.__data[0]=$.elements[0],w.__data[1]=$.elements[1],w.__data[2]=$.elements[2],w.__data[3]=0,w.__data[4]=$.elements[3],w.__data[5]=$.elements[4],w.__data[6]=$.elements[5],w.__data[7]=0,w.__data[8]=$.elements[6],w.__data[9]=$.elements[7],w.__data[10]=$.elements[8],w.__data[11]=0):($.toArray(w.__data,J),J+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,b,L){let A=T.value,C=S+"_"+b;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{let F=L[C];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return L[C]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function g(T){let S=T.uniforms,b=0,L=16;for(let C=0,F=S.length;C<F;C++){let v=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,w=v.length;y<w;y++){let H=v[y],G=Array.isArray(H.value)?H.value:[H.value];for(let J=0,et=G.length;J<et;J++){let $=G[J],ot=x($),Y=b%L,ct=Y%ot.boundary,yt=Y+ct;b+=ct,yt!==0&&L-yt<ot.storage&&(b+=L-yt),H.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=ot.storage}}}let A=b%L;return A>0&&(b+=L-A),T.__size=b,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var sa=class{constructor(t={}){let{canvas:e=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=wi,this.toneMappingExposure=1;let b=this,L=!1,A=0,C=0,F=null,v=-1,y=null,w=new he,H=new he,G=null,J=new Yt(0),et=0,$=e.width,ot=e.height,Y=1,ct=null,yt=null,pt=new he(0,0,$,ot),Ft=new he(0,0,$,ot),qt=!1,Q=new ar,lt=!1,Dt=!1,ut=new Qt,_t=new Qt,X=new V,z=new he,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Et(){return F===null?Y:1}let P=n;function le(M,U){return e.getContext(M,U)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){let U="webgl2";if(P=le(U,M),P===null)throw le(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Pt,Tt,Bt,se,Ut,E,_,W,nt,at,tt,kt,Mt,Ct,ne,ft,It,Gt,Ht,wt,te,Zt,me,N;function bt(){Pt=new Rm(P),Pt.init(),Zt=new a0(P,Pt),Tt=new bm(P,Pt,t,Zt),Bt=new i0(P,Pt),Tt.reverseDepthBuffer&&d&&Bt.buffers.depth.setReversed(!0),se=new Pm(P),Ut=new Wg,E=new r0(P,Pt,Bt,Ut,Tt,Zt,se),_=new wm(b),W=new Am(b),nt=new Bf(P),me=new ym(P,nt),at=new Cm(P,nt,se,me),tt=new Dm(P,at,nt,se),Ht=new Lm(P,Tt,E),ft=new Sm(Ut),kt=new Gg(b,_,W,Pt,Tt,me,ft),Mt=new u0(b,Ut),Ct=new qg,ne=new jg(Pt),Gt=new xm(b,_,W,Bt,tt,p,l),It=new e0(b,tt,Tt),N=new f0(P,se,Tt,Bt),wt=new Mm(P,Pt,se),te=new Im(P,Pt,se),se.programs=kt.programs,b.capabilities=Tt,b.extensions=Pt,b.properties=Ut,b.renderLists=Ct,b.shadowMap=It,b.state=Bt,b.info=se}bt();let K=new vl(b,P);this.xr=K,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Pt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Pt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(M){M!==void 0&&(Y=M,this.setSize($,ot,!1))},this.getSize=function(M){return M.set($,ot)},this.setSize=function(M,U,k=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,ot=U,e.width=Math.floor(M*Y),e.height=Math.floor(U*Y),k===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set($*Y,ot*Y).floor()},this.setDrawingBufferSize=function(M,U,k){$=M,ot=U,Y=k,e.width=Math.floor(M*k),e.height=Math.floor(U*k),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(w)},this.getViewport=function(M){return M.copy(pt)},this.setViewport=function(M,U,k,q){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,U,k,q),Bt.viewport(w.copy(pt).multiplyScalar(Y).round())},this.getScissor=function(M){return M.copy(Ft)},this.setScissor=function(M,U,k,q){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,U,k,q),Bt.scissor(H.copy(Ft).multiplyScalar(Y).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(M){Bt.setScissorTest(qt=M)},this.setOpaqueSort=function(M){ct=M},this.setTransparentSort=function(M){yt=M},this.getClearColor=function(M){return M.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(M=!0,U=!0,k=!0){let q=0;if(M){let O=!1;if(F!==null){let dt=F.texture.format;O=dt===Bl||dt===Ol||dt===Fl}if(O){let dt=F.texture.type,vt=dt===ii||dt===Xi||dt===rr||dt===Es||dt===Dl||dt===Ul,Lt=Gt.getClearColor(),Nt=Gt.getClearAlpha(),Ot=Lt.r,Wt=Lt.g,zt=Lt.b;vt?(g[0]=Ot,g[1]=Wt,g[2]=zt,g[3]=Nt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ot,x[1]=Wt,x[2]=zt,x[3]=Nt,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}U&&(q|=P.DEPTH_BUFFER_BIT),k&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ct.dispose(),ne.dispose(),Ut.dispose(),_.dispose(),W.dispose(),tt.dispose(),me.dispose(),N.dispose(),kt.dispose(),K.dispose(),K.removeEventListener("sessionstart",I),K.removeEventListener("sessionend",D),B.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let M=se.autoReset,U=It.enabled,k=It.autoUpdate,q=It.needsUpdate,O=It.type;bt(),se.autoReset=M,It.enabled=U,It.autoUpdate=k,It.needsUpdate=q,It.type=O}function gt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Xt(M){let U=M.target;U.removeEventListener("dispose",Xt),Me(U)}function Me(M){Re(M),Ut.remove(M)}function Re(M){let U=Ut.get(M).programs;U!==void 0&&(U.forEach(function(k){kt.releaseProgram(k)}),M.isShaderMaterial&&kt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,k,q,O,dt){U===null&&(U=st);let vt=O.isMesh&&O.matrixWorld.determinant()<0,Lt=xe(M,U,k,q,O);Bt.setMaterial(q,vt);let Nt=k.index,Ot=1;if(q.wireframe===!0){if(Nt=at.getWireframeAttribute(k),Nt===void 0)return;Ot=2}let Wt=k.drawRange,zt=k.attributes.position,re=Wt.start*Ot,Jt=(Wt.start+Wt.count)*Ot;dt!==null&&(re=Math.max(re,dt.start*Ot),Jt=Math.min(Jt,(dt.start+dt.count)*Ot)),Nt!==null?(re=Math.max(re,0),Jt=Math.min(Jt,Nt.count)):zt!=null&&(re=Math.max(re,0),Jt=Math.min(Jt,zt.count));let oe=Jt-re;if(oe<0||oe===1/0)return;me.setup(O,q,Lt,k,Nt);let Ce,de=wt;if(Nt!==null&&(Ce=nt.get(Nt),de=te,de.setIndex(Ce)),O.isMesh)q.wireframe===!0?(Bt.setLineWidth(q.wireframeLinewidth*Et()),de.setMode(P.LINES)):de.setMode(P.TRIANGLES);else if(O.isLine){let Vt=q.linewidth;Vt===void 0&&(Vt=1),Bt.setLineWidth(Vt*Et()),O.isLineSegments?de.setMode(P.LINES):O.isLineLoop?de.setMode(P.LINE_LOOP):de.setMode(P.LINE_STRIP)}else O.isPoints?de.setMode(P.POINTS):O.isSprite&&de.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)de.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))de.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Vt=O._multiDrawStarts,Yn=O._multiDrawCounts,pe=O._multiDrawCount,wn=Nt?nt.get(Nt).bytesPerElement:1,es=Ut.get(q).currentProgram.getUniforms();for(let sn=0;sn<pe;sn++)es.setValue(P,"_gl_DrawID",sn),de.render(Vt[sn]/wn,Yn[sn])}else if(O.isInstancedMesh)de.renderInstances(re,oe,O.count);else if(k.isInstancedBufferGeometry){let Vt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Yn=Math.min(k.instanceCount,Vt);de.renderInstances(re,oe,Yn)}else de.render(re,oe)};function ce(M,U,k){M.transparent===!0&&M.side===Qe&&M.forceSinglePass===!1?(M.side=Ue,M.needsUpdate=!0,ie(M,U,k),M.side=Ei,M.needsUpdate=!0,ie(M,U,k),M.side=Qe):ie(M,U,k)}this.compile=function(M,U,k=null){k===null&&(k=M),u=ne.get(k),u.init(U),S.push(u),k.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),M!==k&&M.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();let q=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let dt=O.material;if(dt)if(Array.isArray(dt))for(let vt=0;vt<dt.length;vt++){let Lt=dt[vt];ce(Lt,k,O),q.add(Lt)}else ce(dt,k,O),q.add(dt)}),S.pop(),u=null,q},this.compileAsync=function(M,U,k=null){let q=this.compile(M,U,k);return new Promise(O=>{function dt(){if(q.forEach(function(vt){Ut.get(vt).currentProgram.isReady()&&q.delete(vt)}),q.size===0){O(M);return}setTimeout(dt,10)}Pt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let nn=null;function R(M){nn&&nn(M)}function I(){B.stop()}function D(){B.start()}let B=new zh;B.setAnimationLoop(R),typeof self<"u"&&B.setContext(self),this.setAnimationLoop=function(M){nn=M,K.setAnimationLoop(M),M===null?B.stop():B.start()},K.addEventListener("sessionstart",I),K.addEventListener("sessionend",D),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,U,F),u=ne.get(M,S.length),u.init(U),S.push(u),_t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Q.setFromProjectionMatrix(_t),Dt=this.localClippingEnabled,lt=ft.init(this.clippingPlanes,Dt),m=Ct.get(M,T.length),m.init(),T.push(m),K.enabled===!0&&K.isPresenting===!0){let dt=b.xr.getDepthSensingMesh();dt!==null&&Z(dt,U,-1/0,b.sortObjects)}Z(M,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ct,yt),mt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,mt&&Gt.addToRenderList(m,M),this.info.render.frame++,lt===!0&&ft.beginShadows();let k=u.state.shadowsArray;It.render(k,M,U),lt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(u.setupLights(),U.isArrayCamera){let dt=U.cameras;if(O.length>0)for(let vt=0,Lt=dt.length;vt<Lt;vt++){let Nt=dt[vt];xt(q,O,M,Nt)}mt&&Gt.render(M);for(let vt=0,Lt=dt.length;vt<Lt;vt++){let Nt=dt[vt];j(m,M,Nt,Nt.viewport)}}else O.length>0&&xt(q,O,M,U),mt&&Gt.render(M),j(m,M,U);F!==null&&(E.updateMultisampleRenderTarget(F),E.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(b,M,U),me.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(u=S[S.length-1],lt===!0&&ft.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Z(M,U,k,q){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Q.intersectsSprite(M)){q&&z.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_t);let vt=tt.update(M),Lt=M.material;Lt.visible&&m.push(M,vt,Lt,k,z.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Q.intersectsObject(M))){let vt=tt.update(M),Lt=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),z.copy(M.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),z.copy(vt.boundingSphere.center)),z.applyMatrix4(M.matrixWorld).applyMatrix4(_t)),Array.isArray(Lt)){let Nt=vt.groups;for(let Ot=0,Wt=Nt.length;Ot<Wt;Ot++){let zt=Nt[Ot],re=Lt[zt.materialIndex];re&&re.visible&&m.push(M,vt,re,k,z.z,zt)}}else Lt.visible&&m.push(M,vt,Lt,k,z.z,null)}}let dt=M.children;for(let vt=0,Lt=dt.length;vt<Lt;vt++)Z(dt[vt],U,k,q)}function j(M,U,k,q){let O=M.opaque,dt=M.transmissive,vt=M.transparent;u.setupLightsView(k),lt===!0&&ft.setGlobalState(b.clippingPlanes,k),q&&Bt.viewport(w.copy(q)),O.length>0&&ht(O,U,k),dt.length>0&&ht(dt,U,k),vt.length>0&&ht(vt,U,k),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function xt(M,U,k,q){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new si(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?hr:ii,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let dt=u.state.transmissionRenderTarget[q.id],vt=q.viewport||w;dt.setSize(vt.z,vt.w);let Lt=b.getRenderTarget();b.setRenderTarget(dt),b.getClearColor(J),et=b.getClearAlpha(),et<1&&b.setClearColor(16777215,.5),b.clear(),mt&&Gt.render(k);let Nt=b.toneMapping;b.toneMapping=wi;let Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),lt===!0&&ft.setGlobalState(b.clippingPlanes,q),ht(M,k,q),E.updateMultisampleRenderTarget(dt),E.updateRenderTargetMipmap(dt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let zt=0,re=U.length;zt<re;zt++){let Jt=U[zt],oe=Jt.object,Ce=Jt.geometry,de=Jt.material,Vt=Jt.group;if(de.side===Qe&&oe.layers.test(q.layers)){let Yn=de.side;de.side=Ue,de.needsUpdate=!0,$t(oe,k,q,Ce,de,Vt),de.side=Yn,de.needsUpdate=!0,Wt=!0}}Wt===!0&&(E.updateMultisampleRenderTarget(dt),E.updateRenderTargetMipmap(dt))}b.setRenderTarget(Lt),b.setClearColor(J,et),Ot!==void 0&&(q.viewport=Ot),b.toneMapping=Nt}function ht(M,U,k){let q=U.isScene===!0?U.overrideMaterial:null;for(let O=0,dt=M.length;O<dt;O++){let vt=M[O],Lt=vt.object,Nt=vt.geometry,Ot=q===null?vt.material:q,Wt=vt.group;Lt.layers.test(k.layers)&&$t(Lt,U,k,Nt,Ot,Wt)}}function $t(M,U,k,q,O,dt){M.onBeforeRender(b,U,k,q,O,dt),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(b,U,k,q,M,dt),O.transparent===!0&&O.side===Qe&&O.forceSinglePass===!1?(O.side=Ue,O.needsUpdate=!0,b.renderBufferDirect(k,U,q,O,M,dt),O.side=Ei,O.needsUpdate=!0,b.renderBufferDirect(k,U,q,O,M,dt),O.side=Qe):b.renderBufferDirect(k,U,q,O,M,dt),M.onAfterRender(b,U,k,q,O,dt)}function ie(M,U,k){U.isScene!==!0&&(U=st);let q=Ut.get(M),O=u.state.lights,dt=u.state.shadowsArray,vt=O.state.version,Lt=kt.getParameters(M,O.state,dt,U,k),Nt=kt.getProgramCacheKey(Lt),Ot=q.programs;q.environment=M.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(M.isMeshStandardMaterial?W:_).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",Xt),Ot=new Map,q.programs=Ot);let Wt=Ot.get(Nt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===vt)return ge(M,Lt),Wt}else Lt.uniforms=kt.getUniforms(M),M.onBeforeCompile(Lt,b),Wt=kt.acquireProgram(Lt,Nt),Ot.set(Nt,Wt),q.uniforms=Lt.uniforms;let zt=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(zt.clippingPlanes=ft.uniform),ge(M,Lt),q.needsLights=Le(M),q.lightsStateVersion=vt,q.needsLights&&(zt.ambientLightColor.value=O.state.ambient,zt.lightProbe.value=O.state.probe,zt.directionalLights.value=O.state.directional,zt.directionalLightShadows.value=O.state.directionalShadow,zt.spotLights.value=O.state.spot,zt.spotLightShadows.value=O.state.spotShadow,zt.rectAreaLights.value=O.state.rectArea,zt.ltc_1.value=O.state.rectAreaLTC1,zt.ltc_2.value=O.state.rectAreaLTC2,zt.pointLights.value=O.state.point,zt.pointLightShadows.value=O.state.pointShadow,zt.hemisphereLights.value=O.state.hemi,zt.directionalShadowMap.value=O.state.directionalShadowMap,zt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,zt.spotShadowMap.value=O.state.spotShadowMap,zt.spotLightMatrix.value=O.state.spotLightMatrix,zt.spotLightMap.value=O.state.spotLightMap,zt.pointShadowMap.value=O.state.pointShadowMap,zt.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function Se(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Ms.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function ge(M,U){let k=Ut.get(M);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function xe(M,U,k,q,O){U.isScene!==!0&&(U=st),E.resetTextureUnits();let dt=U.fog,vt=q.isMeshStandardMaterial?U.environment:null,Lt=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ds,Nt=(q.isMeshStandardMaterial?W:_).get(q.envMap||vt),Ot=q.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Wt=!!k.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!k.morphAttributes.position,re=!!k.morphAttributes.normal,Jt=!!k.morphAttributes.color,oe=wi;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(oe=b.toneMapping);let Ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,de=Ce!==void 0?Ce.length:0,Vt=Ut.get(q),Yn=u.state.lights;if(lt===!0&&(Dt===!0||M!==y)){let gn=M===y&&q.id===v;ft.setState(q,M,gn)}let pe=!1;q.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Yn.state.version||Vt.outputColorSpace!==Lt||O.isBatchedMesh&&Vt.batching===!1||!O.isBatchedMesh&&Vt.batching===!0||O.isBatchedMesh&&Vt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Vt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Vt.instancing===!1||!O.isInstancedMesh&&Vt.instancing===!0||O.isSkinnedMesh&&Vt.skinning===!1||!O.isSkinnedMesh&&Vt.skinning===!0||O.isInstancedMesh&&Vt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Vt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Vt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Vt.instancingMorph===!1&&O.morphTexture!==null||Vt.envMap!==Nt||q.fog===!0&&Vt.fog!==dt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ft.numPlanes||Vt.numIntersection!==ft.numIntersection)||Vt.vertexAlphas!==Ot||Vt.vertexTangents!==Wt||Vt.morphTargets!==zt||Vt.morphNormals!==re||Vt.morphColors!==Jt||Vt.toneMapping!==oe||Vt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Vt.__version=q.version);let wn=Vt.currentProgram;pe===!0&&(wn=ie(q,U,O));let es=!1,sn=!1,Xs=!1,ye=wn.getUniforms(),Nn=Vt.uniforms;if(Bt.useProgram(wn.program)&&(es=!0,sn=!0,Xs=!0),q.id!==v&&(v=q.id,sn=!0),es||y!==M){Bt.buffers.depth.getReversed()?(ut.copy(M.projectionMatrix),_f(ut),xf(ut),ye.setValue(P,"projectionMatrix",ut)):ye.setValue(P,"projectionMatrix",M.projectionMatrix),ye.setValue(P,"viewMatrix",M.matrixWorldInverse);let mi=ye.map.cameraPosition;mi!==void 0&&mi.setValue(P,X.setFromMatrixPosition(M.matrixWorld)),Tt.logarithmicDepthBuffer&&ye.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ye.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,sn=!0,Xs=!0)}if(O.isSkinnedMesh){ye.setOptional(P,O,"bindMatrix"),ye.setOptional(P,O,"bindMatrixInverse");let gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),ye.setValue(P,"boneTexture",gn.boneTexture,E))}O.isBatchedMesh&&(ye.setOptional(P,O,"batchingTexture"),ye.setValue(P,"batchingTexture",O._matricesTexture,E),ye.setOptional(P,O,"batchingIdTexture"),ye.setValue(P,"batchingIdTexture",O._indirectTexture,E),ye.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(P,"batchingColorTexture",O._colorsTexture,E));let qs=k.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&Ht.update(O,k,wn),(sn||Vt.receiveShadow!==O.receiveShadow)&&(Vt.receiveShadow=O.receiveShadow,ye.setValue(P,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Nn.envMap.value=Nt,Nn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Nn.envMapIntensity.value=U.environmentIntensity),sn&&(ye.setValue(P,"toneMappingExposure",b.toneMappingExposure),Vt.needsLights&&Ee(Nn,Xs),dt&&q.fog===!0&&Mt.refreshFogUniforms(Nn,dt),Mt.refreshMaterialUniforms(Nn,q,Y,ot,u.state.transmissionRenderTarget[M.id]),Ms.upload(P,Se(Vt),Nn,E)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ms.upload(P,Se(Vt),Nn,E),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ye.setValue(P,"center",O.center),ye.setValue(P,"modelViewMatrix",O.modelViewMatrix),ye.setValue(P,"normalMatrix",O.normalMatrix),ye.setValue(P,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let gn=q.uniformsGroups;for(let mi=0,gi=gn.length;mi<gi;mi++){let cc=gn[mi];N.update(cc,wn),N.bind(cc,wn)}}return wn}function Ee(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Le(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,U,k){Ut.get(M.texture).__webglTexture=U,Ut.get(M.depthTexture).__webglTexture=k;let q=Ut.get(M);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=k===void 0,q.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){let k=Ut.get(M);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,k=0){F=M,A=U,C=k;let q=!0,O=null,dt=!1,vt=!1;if(M){let Nt=Ut.get(M);if(Nt.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(Nt.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(Nt.__hasExternalTextures)E.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let zt=M.depthTexture;if(Nt.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(M.width!==zt.image.width||M.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}let Ot=M.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(vt=!0);let Wt=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?O=Wt[U][k]:O=Wt[U],dt=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?O=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[k]:O=Wt,w.copy(M.viewport),H.copy(M.scissor),G=M.scissorTest}else w.copy(pt).multiplyScalar(Y).floor(),H.copy(Ft).multiplyScalar(Y).floor(),G=qt;if(Bt.bindFramebuffer(P.FRAMEBUFFER,O)&&q&&Bt.drawBuffers(M,O),Bt.viewport(w),Bt.scissor(H),Bt.setScissorTest(G),dt){let Nt=Ut.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Nt.__webglTexture,k)}else if(vt){let Nt=Ut.get(M.texture),Ot=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.__webglTexture,k||0,Ot)}v=-1},this.readRenderTargetPixels=function(M,U,k,q,O,dt,vt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(Lt=Lt[vt]),Lt){Bt.bindFramebuffer(P.FRAMEBUFFER,Lt);try{let Nt=M.texture,Ot=Nt.format,Wt=Nt.type;if(!Tt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-q&&k>=0&&k<=M.height-O&&P.readPixels(U,k,q,O,Zt.convert(Ot),Zt.convert(Wt),dt)}finally{let Nt=F!==null?Ut.get(F).__webglFramebuffer:null;Bt.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(M,U,k,q,O,dt,vt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(Lt=Lt[vt]),Lt){let Nt=M.texture,Ot=Nt.format,Wt=Nt.type;if(!Tt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-q&&k>=0&&k<=M.height-O){Bt.bindFramebuffer(P.FRAMEBUFFER,Lt);let zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.bufferData(P.PIXEL_PACK_BUFFER,dt.byteLength,P.STREAM_READ),P.readPixels(U,k,q,O,Zt.convert(Ot),Zt.convert(Wt),0);let re=F!==null?Ut.get(F).__webglFramebuffer:null;Bt.bindFramebuffer(P.FRAMEBUFFER,re);let Jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vf(P,Jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,dt),P.deleteBuffer(zt),P.deleteSync(Jt),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,k=0){M.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);let q=Math.pow(2,-k),O=Math.floor(M.image.width*q),dt=Math.floor(M.image.height*q),vt=U!==null?U.x:0,Lt=U!==null?U.y:0;E.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,vt,Lt,O,dt),Bt.unbindTexture()},this.copyTextureToTexture=function(M,U,k=null,q=null,O=0){M.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,M=arguments[1],U=arguments[2],O=arguments[3]||0,k=null);let dt,vt,Lt,Nt,Ot,Wt,zt,re,Jt,oe=M.isCompressedTexture?M.mipmaps[O]:M.image;k!==null?(dt=k.max.x-k.min.x,vt=k.max.y-k.min.y,Lt=k.isBox3?k.max.z-k.min.z:1,Nt=k.min.x,Ot=k.min.y,Wt=k.isBox3?k.min.z:0):(dt=oe.width,vt=oe.height,Lt=oe.depth||1,Nt=0,Ot=0,Wt=0),q!==null?(zt=q.x,re=q.y,Jt=q.z):(zt=0,re=0,Jt=0);let Ce=Zt.convert(U.format),de=Zt.convert(U.type),Vt;U.isData3DTexture?(E.setTexture3D(U,0),Vt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Vt=P.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Yn=P.getParameter(P.UNPACK_ROW_LENGTH),pe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=P.getParameter(P.UNPACK_SKIP_PIXELS),es=P.getParameter(P.UNPACK_SKIP_ROWS),sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,oe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,oe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ot),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt);let Xs=M.isDataArrayTexture||M.isData3DTexture,ye=U.isDataArrayTexture||U.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Nn=Ut.get(M),qs=Ut.get(U),gn=Ut.get(Nn.__renderTarget),mi=Ut.get(qs.__renderTarget);Bt.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),Bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let gi=0;gi<Lt;gi++)Xs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,O,Wt+gi),M.isDepthTexture?(ye&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.get(U).__webglTexture,O,Jt+gi),P.blitFramebuffer(Nt,Ot,dt,vt,zt,re,dt,vt,P.DEPTH_BUFFER_BIT,P.NEAREST)):ye?P.copyTexSubImage3D(Vt,O,zt,re,Jt+gi,Nt,Ot,dt,vt):P.copyTexSubImage2D(Vt,O,zt,re,Jt+gi,Nt,Ot,dt,vt);Bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ye?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Vt,O,zt,re,Jt,dt,vt,Lt,Ce,de,oe.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Vt,O,zt,re,Jt,dt,vt,Lt,Ce,oe.data):P.texSubImage3D(Vt,O,zt,re,Jt,dt,vt,Lt,Ce,de,oe):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,zt,re,dt,vt,Ce,de,oe.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,zt,re,oe.width,oe.height,Ce,oe.data):P.texSubImage2D(P.TEXTURE_2D,O,zt,re,dt,vt,Ce,de,oe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Yn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),P.pixelStorei(P.UNPACK_SKIP_ROWS,es),P.pixelStorei(P.UNPACK_SKIP_IMAGES,sn),O===0&&U.generateMipmaps&&P.generateMipmap(Vt),Bt.unbindTexture()},this.copyTextureToTexture3D=function(M,U,k=null,q=null,O=0){return M.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,q=arguments[1]||null,M=arguments[2],U=arguments[3],O=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,k,q,O)},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),Bt.unbindTexture()},this.resetState=function(){A=0,C=0,F=null,Bt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ra=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var uh=new V,fh=new he,dh=new he,d0=new V,ph=new Qt,Or=new V,uo=new ri,mh=new Qt,fo=new $r,aa=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Or),this.boundingBox.expandByPoint(Or)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Or),this.boundingSphere.expandByPoint(Or)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(s),t.ray.intersectsSphere(uo)!==!1&&(mh.copy(s).invert(),fo.copy(t.ray).applyMatrix4(mh),!(this.boundingBox!==null&&fo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;fh.fromBufferAttribute(s.attributes.skinIndex,t),dh.fromBufferAttribute(s.attributes.skinWeight,t),uh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=dh.getComponent(r);if(o!==0){let a=fh.getComponent(r);ph.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(d0.copy(uh).applyMatrix4(ph),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},or=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},oa=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ln,h=ln,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gh=new Qt,p0=new Qt,la=class i{constructor(t=[],e=[]){this.uuid=Us(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:p0;gh.multiplyMatrices(a,e[r]),gh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new oa(e,t,t,_n,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new or),this.bones.push(o),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ca=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Qt,vh=new Qt,Br=[],_h=new zn,m0=new Qt,js=new ee,Qs=new ri,Ps=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,m0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),_h.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(_h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Qs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),vh.multiplyMatrices(n,gs),js.matrixWorld=vh,js.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Nl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ha=class extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ua=class i extends hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,d=new V,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let T=[],S=u/n,b=0;u===0&&o===0?b=.5/e:u===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){let A=L/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(A+b,1-S),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){let S=h[u][T+1],b=h[u][T],L=h[u+1][T],A=h[u+1][T+1];(u!==0||o>0)&&p.push(S,b,A),(u!==n-1||l<Math.PI)&&p.push(b,L,A)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xe=class extends qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=t,a=2*e-n;break;case vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:o=t,l=2*n-e;break;case vc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+T*o[c+L]+S*o[l+L]+b*o[f+L];return r}},xl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},yl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&g0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=tl;var Yi=class extends In{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Xr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends In{};Ml.prototype.ValueTypeName="color";var bl=class extends In{};bl.prototype.ValueTypeName="number";var Sl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends In{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends In{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Xr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends In{};wl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},v0=new El,Tl=class{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},po=new Qt,xh=new V,yh=new V,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(xh),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mh=new Qt,tr=new V,mo=new V,Al=class extends pa{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),Mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh)}},ma=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends pa{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kl="\\[\\]\\.:\\/",_0=new RegExp("["+kl+"]","g"),Vl="[^"+kl+"]",x0="[^"+kl.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",Vl),M0=/(WCOD+)?/.source.replace("WCOD",x0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),w0=new RegExp("^"+y0+M0+b0+S0+"$"),E0=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=w0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Cl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xa=class extends Is{constructor(){super();let t=new Cn;t.deleteAttribute("uv");let e=new Xe({side:Ue}),n=new Xe,s=new ma(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ee(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ee(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ee(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ee(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ee(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ee(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new ee(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let d=new ee(t,Fs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ee(t,Fs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ee(t,Fs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new ee(t,Fs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new ee(t,Fs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new ee(t,Fs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fs(i){let t=new Ai;return t.color.setScalar(i),t}var un=Uint8Array,Os=Uint16Array,T0=Int32Array,Wh=new un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Xh=new un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),A0=new un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qh=function(i,t){for(var e=new Os(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new T0(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Yh=qh(Wh,2),Zh=Yh.b,R0=Yh.r;Zh[28]=258,R0[258]=28;var Jh=qh(Xh,0),C0=Jh.b,yv=Jh.r,Xl=new Os(32768);for(fe=0;fe<32768;++fe)ai=(fe&43690)>>1|(fe&21845)<<1,ai=(ai&52428)>>2|(ai&13107)<<2,ai=(ai&61680)>>4|(ai&3855)<<4,Xl[fe]=((ai&65280)>>8|(ai&255)<<8)>>1;var ai,fe,ur=(function(i,t,e){for(var n=i.length,s=0,r=new Os(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Os(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Os(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=o[i[s]-1]++<<h,d=f|(1<<h)-1;f<=d;++f)a[Xl[f]>>l]=c}else for(a=new Os(n),s=0;s<n;++s)i[s]&&(a[s]=Xl[o[i[s]-1]++]>>15-i[s]);return a}),fr=new un(288);for(fe=0;fe<144;++fe)fr[fe]=8;var fe;for(fe=144;fe<256;++fe)fr[fe]=9;var fe;for(fe=256;fe<280;++fe)fr[fe]=7;var fe;for(fe=280;fe<288;++fe)fr[fe]=8;var fe,$h=new un(32);for(fe=0;fe<32;++fe)$h[fe]=5;var fe;var I0=ur(fr,9,1);var P0=ur($h,5,1),Gl=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Pn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Wl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},L0=function(i){return(i+7)/8|0},D0=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new un(i.subarray(t,e))};var U0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ln=function(i,t,e){var n=new Error(t||U0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ln),!e)throw n;return n},N0=function(i,t,e,n){var s=i.length,r=n?n.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,f=t.p||0,d=t.b||0,p=t.l,g=t.d,x=t.m,m=t.n;if(!s||h&&!p)return a?new un(0):e.subarray(0,t.b||0);a&&(e=new un(s*3));var u=function(st){var mt=e.length;if(st>mt){var Et=new un(Math.max(mt*2,st));Et.set(e),e=Et}};do{if(!p){h=Pn(i,f,1);var T=Pn(i,f+1,3);if(f+=3,T)if(T==1)p=I0,g=P0,x=9,m=5;else if(T==2){var A=Pn(i,f,31)+257,C=Pn(i,f+10,15)+4,F=A+Pn(i,f+5,31)+1;f+=14;for(var v=new un(F),y=new un(19),w=0;w<C;++w)y[A0[w]]=Pn(i,f+w*3,7);f+=C*3;for(var H=Gl(y),G=(1<<H)-1,J=ur(y,H,1),w=0;w<F;){var et=J[Pn(i,f,G)];f+=et&15;var S=et>>4;if(S<16)v[w++]=S;else{var $=0,ot=0;for(S==16?(ot=3+Pn(i,f,3),f+=2,$=v[w-1]):S==17?(ot=3+Pn(i,f,7),f+=3):S==18&&(ot=11+Pn(i,f,127),f+=7);ot--;)v[w++]=$}}var Y=v.subarray(0,A),ct=v.subarray(A);x=Gl(Y),m=Gl(ct),p=ur(Y,x,1),g=ur(ct,m,1)}else Ln(1);else{var S=L0(f)+4,b=i[S-4]|i[S-3]<<8,L=S+b;if(L>s){l&&Ln(0);break}c&&u(d+b),e.set(i.subarray(S,Math.min(L,S+e.length-d)),d),t.b=d+=b,t.p=f=L*8,t.f=h;continue}if(f>o){l&&Ln(0);break}}c&&u(d+131072);for(var yt=(1<<x)-1,pt=(1<<m)-1,Ft=f;;Ft=f){var $=p[Wl(i,f)&yt],qt=$>>4;if(f+=$&15,f>o){l&&Ln(0);break}if($||Ln(2),qt<256)e[d++]=qt;else if(qt==256){Ft=f,p=null;break}else{var Q=qt-254;if(qt>264){var w=qt-257,lt=Wh[w];Q=Pn(i,f,(1<<lt)-1)+Zh[w],f+=lt}var Dt=g[Wl(i,f)&pt],ut=Dt>>4;Dt||Ln(3),f+=Dt&15;var ct=C0[ut];if(ut>3){var lt=Xh[ut];ct+=Wl(i,f)&(1<<lt)-1,f+=lt}if(f>o){l&&Ln(0);break}c&&u(d+131072);var _t=d+Q;if(d<ct){var X=r-ct,z=Math.min(ct,_t);for(X+d<0&&Ln(3);d<z;++d)e[d]=n[X+d]}for(;d<_t;++d)e[d]=e[d-ct]}}t.l=p,t.p=Ft,t.b=d,t.f=h,p&&(h=1,t.m=x,t.d=g,t.n=m)}while(!h&&(c||d<e.length));return d!=e.length&&a?D0(e,0,d):e.subarray(0,d)};var F0=new un(0);var O0=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Ln(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},B0=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Kh(i,t){var e=O0(i),n=i.length-e-8,s=B0(i);return(n<0||s>n*1032)&&Ln(6,"invalid gzip data"),N0(i.subarray(e,-8),{i:2},t&&t.out||new un(s),t&&t.dictionary)}var z0=typeof TextDecoder<"u"&&new TextDecoder,k0=0;try{z0.decode(F0,{stream:!0}),k0=1}catch{}var Sv={skin:{value:new Yt("#ffffff")},bag:{value:new Yt("#ffffff")}};function Bs(i={}){let t={tSkin:{value:new Yt(1,1,1)},tBag:{value:new Yt(1,1,1)}},e=new Xe({roughness:1,metalness:1,...i});return e.userData.U=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col; attribute vec4 mt; varying vec4 vC; varying vec4 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=col; vM=mt;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; uniform vec3 tSkin; uniform vec3 tBag;`).replace("#include <color_fragment>","vec3 c0=pow(vC.rgb,vec3(2.15)); float tg=vM.x*255./40.; if(tg>.5&&tg<1.5) c0*=tSkin; else if(tg>1.5&&tg<2.5) c0*=tBag; diffuseColor.rgb*=c0;").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vC.a,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.z;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=c0*vM.y*4.;").replace("#include <aomap_fragment>","float ao=mix(.38,1.,vM.w); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao; reflectedLight.directDiffuse*=mix(.55,1.,vM.w);")},e}async function ya(i){let t=await fetch(i);if(!t.ok)throw new Error(i);return V0(Kh(new Uint8Array(await t.arrayBuffer())))}function V0(i){let t=new DataView(i.buffer,i.byteOffset),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={x:n.x,g:{}};for(let[o,a,l,c]of n.g){let h=n.x.H?3:0,f=18+h,d=i.subarray(s,s+a*f);s+=a*f;let p=new Float32Array(a*3),g=new Float32Array(a*3),x=new Uint8Array(a*4),m=new Uint8Array(a*4),u=h&&new Uint8Array(a*4),T=h&&new Float32Array(a*4);for(let L=0;L<a;L++){for(let A=0;A<3;A++){p[L*3+A]=n.lo[A]+n.s[A]*(d[a*(A*2)+L]+d[a*(A*2+1)+L]*256);let C=d[a*(6+A)+L];g[L*3+A]=(C>127?C-256:C)/127}for(let A=0;A<4;A++)x[L*4+A]=d[a*(10+A)+L],m[L*4+A]=d[a*(14+A)+L];if(h){u[L*4]=d[a*18+L],u[L*4+1]=d[a*19+L];let A=d[a*20+L]/255;T[L*4]=1-A,T[L*4+1]=A}}let S=c?new Uint32Array(i.slice(s,s+l*4).buffer):new Uint16Array(i.slice(s,s+l*2).buffer);s+=l*(c?4:2);let b=new hn;b.setAttribute("position",new we(p,3)),b.setAttribute("normal",new we(g,3)),b.setAttribute("col",new we(x,4,!0)),b.setAttribute("mt",new we(m,4,!0)),h&&(b.setAttribute("skinIndex",new we(u,4)),b.setAttribute("skinWeight",new we(T,4))),b.setIndex(new we(S,1)),r.g[o]=b}return r}var jh=new cn,Qh=new Je,kn=V,dr=class{constructor(t,e,n){let s=t.x,r=[],o=(d,p)=>{let g=new or;d>=0?(r[d].add(g),g.position.copy(p).sub(r[d].userData.w)):g.position.copy(p),g.userData.w=p.clone(),r.push(g)},a=Math.sin(s.AB),l=Math.cos(s.AB),c=d=>new kn(d*s.sh[0],s.H+s.sh[1],-.004),h=d=>c(d).add(new kn(d*a*s.el,-l*s.el,0));o(-1,new kn(0,s.H,0)),o(0,new kn(0,s.H,0)),o(1,new kn(0,s.H+.53,0));for(let d of[1,-1])o(0,new kn(d*.07,s.H,0)),o(r.length-1,new kn(d*.07,s.KN,0)),o(r.length-1,new kn(d*.07,s.AN,0));for(let d of[1,-1])o(1,c(d)),o(r.length-1,h(d));this.B=r,this.x=s,this.root=new on,this.mat=n;let f=new la(r);this.meshes={},this.root.add(r[0]),r[0].updateMatrixWorld(!0),f.calculateInverses(),this.sk=f;for(let d of e){let p=new aa(t.g[d],n);p.bind(f,new Qt),p.frustumCulled=!1,p.castShadow=!0,p.receiveShadow=!0,this.root.add(p),this.meshes[d]=p}this.P={},this.T={hL:0,kL:0,hR:0,kR:0,aL:0,eL:.18,aR:0,eR:.18,bL:.14,bR:.14,iL:0,iR:0,ln:0,tw:0,hx:0,hy:0,hz:0,bob:0},Object.assign(this.P,this.T),this.apply()}apply(){let t=this.P,e=this.B,n=this.x;e[0].position.y=n.H+t.bob,e[1].rotation.set(t.ln,t.tw,0),e[2].rotation.set(t.hx,t.hy,t.hz),e[3].rotation.x=-t.hL,e[4].rotation.x=t.kL,e[5].rotation.x=(t.hL-t.kL)*.5,e[6].rotation.x=-t.hR,e[7].rotation.x=t.kR,e[8].rotation.x=(t.hR-t.kR)*.5;for(let[s,r,o,a,l,c]of[[9,1,t.aL,t.bL,t.eL,t.iL],[11,-1,t.aR,t.bR,t.eR,t.iR]]){jh.set(-o,0,r*a,"XZY"),Qh.setFromEuler(new cn(0,0,-r*n.AB)),e[s].quaternion.setFromEuler(jh).multiply(Qh);let h=new kn(-Math.cos(n.AB),-r*Math.sin(n.AB),0);e[s+1].quaternion.setFromAxisAngle(h,l),c&&e[s+1].quaternion.premultiply(new Je().setFromAxisAngle(new kn(r*Math.sin(n.AB),-Math.cos(n.AB),0),c))}}walk(t,e=1){let n=Math.sin(t),s=Math.cos(t),r=this.T;r.hL=(.5*n+.04)*e,r.hR=(-.5*n+.04)*e,r.kL=(.08+.85*Math.pow(Math.max(0,s),1.6))*e,r.kR=(.08+.85*Math.pow(Math.max(0,-s),1.6))*e,r.aL=-.45*n*e,r.aR=.45*n*e,r.eL=.32,r.eR=.32,r.bL=r.bR=.12,r.iL=r.iR=0,r.ln=.05*e,r.tw=.1*n*e,r.bob=-.028*e+.024*Math.abs(s)*e,r.hx=r.hz=0,r.hy=-.06*n*e,Object.assign(this.P,r),this.apply()}ease(t){for(let e in this.T)this.P[e]+=(this.T[e]-this.P[e])*t;this.apply()}},Vn={calm:{aL:-.03,eL:.18,aR:.02,eR:.22,bL:.14,bR:.14,hx:0,hy:0,hz:0,ln:0},happy:{aL:1,eL:1.6,aR:2.6,eR:.45,bL:.45,bR:.55,hx:-.06,hz:.06,ln:-.05},think:{aL:.4,eL:1.35,aR:.85,eR:2.05,bL:.05,bR:-.05,iL:.5,iR:-.35,hx:-.02,hz:-.12,ln:.02},sure:{aL:.02,eL:.5,aR:.85,eR:1.9,bL:.35,bR:.32,hx:.05,hz:0,ln:-.03},shock:{aL:.75,eL:1.65,aR:.8,eR:1.7,bL:.5,bR:.5,hx:-.08,hz:0,ln:-.12},sad:{aL:.06,eL:.12,aR:.06,eR:.12,bL:.08,bR:.08,hx:.16,hz:.05,ln:.09},ask:{aL:.35,eL:1.2,aR:.55,eR:1.25,bL:.25,bR:.35,hx:.03,hz:.04,ln:.03}};for(let i in Vn)Vn[i]={hL:0,kL:.02,hR:0,kR:.02,iL:0,iR:0,tw:0,hy:0,bob:0,...Vn[i]};var zs=V;var Ri=4.8,ba=30,Sa=5,yn=i=>Sa+i*Ri,Ma=[],Be=Sa+ba*Ri+16;{let i=0,t=0,e=.25;for(let n=-14;n<=Be+14;n+=e){let s=.42*Math.sin(n/13)+.22*Math.sin(n/6.1+1);Ma.push([n,i,t,s]),i+=Math.sin(s)*e,t-=Math.cos(s)*e}}function dn(i,t=0){let e=Math.min(Ma.length-1.001,Math.max(0,(i+14)/.25)),n=e|0,s=e-n,r=Ma[n],o=Ma[n+1],a=r[1]+(o[1]-r[1])*s,l=r[2]+(o[2]-r[2])*s,c=r[3]+(o[3]-r[3])*s;return{x:a+Math.cos(c)*t,z:l+Math.sin(c)*t,a:c,p:new zs(a+Math.cos(c)*t,0,l+Math.sin(c)*t),d:new zs(Math.sin(c),0,-Math.cos(c)),r:new zs(Math.cos(c),0,Math.sin(c))}}var Ci=i=>Math.atan2(i.x,i.z),H0=i=>Math.min(4,Math.max(0,Math.floor((i-Sa+Ri*.6)/(Ri*6))));function ql(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ha(s);return r.colorSpace=Ke,r.wrapS=r.wrapT=sr,r.anisotropy=4,r}var fn=(i=>()=>(i=i*16807%2147483647)/2147483647)(77),G0=()=>ql(512,512,(i,t,e)=>{i.fillStyle="#a08c74",i.fillRect(0,0,t,e);let n=["#d8c3a6","#cfb798","#e0cdb2","#c8af90","#d3bb9c"],s=8,r=t/s;for(let o=0;o<s*2;o++)for(let a=-1;a<s;a++){let l=a*r+o%2*r/2,c=o*r/2;i.fillStyle=n[fn()*5|0],i.beginPath(),i.roundRect(l+2,c+2,r-4,r/2-4,4),i.fill(),i.fillStyle="#ffffff22",i.fillRect(l+4,c+3,r-10,2)}}),W0=()=>ql(256,256,(i,t,e)=>{i.fillStyle="#86ae5a",i.fillRect(0,0,t,e);for(let n=0;n<900;n++)i.fillStyle=["#7ba34e","#90b863","#739a48","#9cc270"][fn()*4|0],i.globalAlpha=.55,i.beginPath(),i.ellipse(fn()*t,fn()*e,2+fn()*7,1+fn()*3,fn()*3,0,7),i.fill()});function oi(i,t,e,n,s=-13,r=Be+12,o=.8,a=3,l=3,c){let h=[],f=[],d=[],p=[],g=0;for(let u=s;u<=r;u+=o){let T=dn(u,i),S=dn(u,t);if(h.push(T.x,e+(c?c(u,0):0),T.z,S.x,e+(c?c(u,1):0),S.z),f.push(i/l,u/a,t/l,u/a),p.push(0,1,0,0,1,0),g){let b=g*2;d.push(b-2,b-1,b,b-1,b+1,b)}g++}let x=new hn;x.setAttribute("position",new Oe(h,3)),x.setAttribute("uv",new Oe(f,2)),x.setAttribute("normal",new Oe(p,3)),x.setIndex(d);let m=new ee(x,n);return m.receiveShadow=!0,m}function tu(i){let t=new Cn(.16,.13,.94),e=new Ps(t,new Xe({roughness:.8}),220),n=new Qt,s=new Je,r=new Yt,o=0;for(let a=-12;a<Be+10&&o<220;a+=.96){let l=dn(a,i);s.setFromAxisAngle(new zs(0,1,0),-l.a),n.compose(new zs(l.x,.045,l.z),s,new zs(1,1,1)),e.setMatrixAt(o,n),e.setColorAt(o,r.set(o%2?"#f3eee2":"#d5574a")),o++}return e.count=o,e.receiveShadow=!0,e.frustumCulled=!1,e}async function eu(i,t,e){let n=new on;i.add(n);let s=W0(),r=G0();s.repeat.set(1,1);let o=new Xe({map:s,roughness:1}),a=new Xe({map:r,roughness:.9});n.add(oi(-40,40,-.03,o,-13,Be+12,2,4,4));let l=new ee(new Rs(400,400),new Xe({color:"#86ae5a",roughness:1}));l.rotation.x=-Math.PI/2,l.position.set(0,-.08,-70),n.add(l),n.add(oi(-1.55,1.55,0,a,-13,Be+12,.6,2.2,2.2),tu(-1.62),tu(1.62));let c=Ri*6,h=v=>Sa-Ri*.6+c*v,f=a.clone();f.color.set("#e9dcc8"),n.add(oi(-3.4,-1.7,-.006,f,-13,h(1)+1,.8,2.2,2.2),oi(1.7,8,-.006,f,-13,h(1)-2,.8,2.2,2.2),oi(-9,-1.7,-.006,f,h(4)+2,Be+12,.8,2.2,2.2),oi(1.7,9,-.006,f,h(4)+3,Be+12,.8,2.2,2.2),oi(-9,9,-.009,f,Be-13,Be+12,.8,2.2,2.2));let d=new Xe({color:"#4fa3b8",roughness:.12,metalness:.15,transparent:!0,opacity:.93}),p=ql(256,256,(v,y,w)=>{v.fillStyle="#808080",v.fillRect(0,0,y,w);for(let H=0;H<260;H++){v.strokeStyle=fn()>.5?"#a5a5a5":"#5c5c5c",v.lineWidth=1+fn()*2,v.beginPath();let G=fn()*y,J=fn()*w;v.moveTo(G,J),v.quadraticCurveTo(G+14,J+3-fn()*6,G+28+fn()*20,J),v.stroke()}});p.colorSpace=On,d.bumpMap=p,d.bumpScale=1.2;let g=oi(5.6,34,.012,d,h(3)-5,h(4)+1,.8,5,5);n.add(g);let x=new Xe({color:"#cbbfa8",roughness:.9});n.add(oi(5.2,5.7,.03,x,h(3)-5,h(4)+1,.8));for(let[v,y,w,H]of[[62,11,"#a9c4d8",46],[48,6.5,"#9cc0a4",52]]){let G=[],J=[];for(let ot of[-1,1]){let Y=G.length/3;for(let ct=0;ct<=H;ct++){let yt=40-ct*(260/H),pt=y*(.45+.3*Math.sin(ct*.9+ot*2+v)+.25*Math.sin(ct*.37+v*2));if(G.push(ot*v,-1,yt,ot*(v+6),Math.max(1,pt),yt),ct<H){let Ft=Y+ct*2;ot<0?J.push(Ft,Ft+2,Ft+1,Ft+1,Ft+2,Ft+3):J.push(Ft,Ft+1,Ft+2,Ft+1,Ft+3,Ft+2)}}}{let ot=G.length/3;for(let Y=0;Y<=H;Y++){let ct=-70+Y*(140/H),yt=y*(.6+.3*Math.sin(Y*.8+v)+.25*Math.sin(Y*.33));if(G.push(ct,-1,-Be-v+20,ct,Math.max(1.5,yt),-Be-v+14),Y<H){let pt=ot+Y*2;J.push(pt,pt+2,pt+1,pt+1,pt+2,pt+3)}}}let et=new hn;et.setAttribute("position",new Oe(G,3)),et.setIndex(J),et.computeVertexNormals();let $=new ee(et,new Ai({color:w,side:Qe,fog:!1}));$.frustumCulled=!1,n.add($)}let m=new ee(new ua(150,24,14),new xn({side:Ue,depthWrite:!1,fog:!1,uniforms:{t:{value:0}},vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ float y=max(d.y,0.); vec3 c=mix(vec3(1.,.93,.80),vec3(.55,.80,.96),smoothstep(0.,.22,y)); c=mix(c,vec3(.25,.58,.90),smoothstep(.2,.8,y)); vec2 p=d.xz/(y+.22)*1.3+vec2(t*.01,0.); float f=n(p)*.5+n(p*2.1)*.28+n(p*4.3)*.14+n(p*8.7)*.08; c=mix(c,vec3(1.,.985,.96),smoothstep(.50,.72,f)*smoothstep(.02,.2,y)*.92); gl_FragColor=vec4(pow(c,vec3(1.)),1.); }`}));m.renderOrder=-1,i.add(m);let u=Bs({side:Qe}),T=["shopA","shopB","shopC","shopD","shopE","tree","tree2","cart","palm","pot","lamp","pole","flag","stall","fence","wallT","school","temple","chedi","hall","boat","board"],S={};await Promise.all(T.map(async v=>{S[v]=(await ya("m/s_"+v+".bin")).g.m,e&&e()}));let b=[],L=(v,y,w,H=1,G=0,J={})=>{let et=dn(y,w),$=new ee(S[v],u);return $.position.set(et.x,J.y||0,et.z),$.rotation.y=-et.a+(w<0?Math.PI/2:-Math.PI/2)+G,$.scale.setScalar(H),$.castShadow=!J.ns,$.receiveShadow=!0,n.add($),b.push($),$.userData.r=J.far||46,$},A=v=>yn(v*6+5)+1.9,C=(v,y)=>[0,1,2,3,4].every(w=>Math.abs(v-A(w)-.2)>y),F=(v,y=1.5)=>{for(let w=0;w<ba;w++)if(w%6<5&&Math.abs(v-yn(w)-.1)<y)return!1;return!0};{let v=["shopA","shopB","shopC","shopE","shopD","shopB"],y=0;for(let w=-10;w<h(1)-1;w+=3.15)C(w,2.6)&&L(v[y++%6],w,-3.5,1.6);for(let w=-8,H=0;w<h(1)-2;w+=3.3,H++)L(["stall","shopD","stall","shopC"][H%4],w,H%2?10.5:8.2,H%2?1.6:1.25);for(let w=-7;w<h(1);w+=4.8)L("tree2",w,5.9,1.15,w);for(let w=0;w<6;w+=2)L("pot",yn(w)+2.4,-2.2,1.1);L("cart",yn(1)+2.35,-2.75,1.15,.2)}{for(let v=h(1)+.4;v<h(2)-2;v+=3.12)C(v,2.3)&&L("fence",v,-2.7,1.3);L("school",h(1)+8,-8.2,1.5,0,{far:60}),L("school",h(1)+20,-8.6,1.5,0,{far:60}),L("flag",h(1)+14,-5.4,1.35);for(let v=h(1)+2;v<h(2)-1;v+=4.6)L(v%2>1?"tree":"tree2",v,-4.9,1.15,v);for(let v=h(1)+1;v<h(2);v+=5.2)L("tree",v,7.2,1.35,v);L("board",yn(8)+2.4,-2.1,1);for(let v=h(1)+4;v<h(2);v+=6.3)L("shopB",v,11.5,1.6)}{for(let v=h(2)+.6;v<h(3)-1.5;v+=2.9)C(v,2.3)&&L("wallT",v,-2.8,1.2);L("temple",h(2)+8,-7.6,1.75,0,{far:60}),L("chedi",h(2)+16.5,-7.2,1.8,0,{far:60}),L("temple",h(2)+24,-8.4,1.35,0,{far:60});for(let v=h(2)+2;v<h(3)-1;v+=5.1)L("tree",v,-5,1.2,v*2);for(let v=h(2)+1;v<h(3);v+=3.7)L(v%3>1.4?"palm":"tree2",v,6.6+v%2,1.35,v)}{let v=["shopE","shopA"],y=0;for(let w=h(3)+1.5;w<h(4)-1.5;w+=4.3)C(w,2.8)&&L(v[y++%2],w,-3.9,1.6),L("palm",w+2.1,-5.2,1.5,w);for(let w=h(3);w<h(4)-1;w+=4.8)F(w+2.4,1.3)&&L("lamp",w+2.4,-2.1,1.35);[2,9,15,22].forEach((w,H)=>{let G=L("boat",h(3)+w,8.2+H%2*2.6,1.7,1.2+H*.4,{y:.06});G.userData.bob=H});for(let w=h(3)-3;w<h(4);w+=3.6)L(w%2>1?"tree":"palm",w,30,2.2,w,{far:70,ns:1})}{for(let w=h(4)+2.4;w<Be-9;w+=4.8)C(w,2.2)&&L("tree",w,-3.6,1.2,w),F(w,1.2)&&L("lamp",w,-2.2,1.35),L("pot",w+1.4,-2.3,1.2);for(let w=h(4)+3;w<Be-8;w+=3.9)L(["shopB","shopD","shopC"][(w|0)%3],w,9.2,1.6);for(let w=h(4)+3;w<Be-10;w+=3.9)C(w,2)&&L(["shopD","shopB","shopA"][(w|0)%3],w,-6.4,1.6);let v=dn(Be-3.4,0),y=new ee(S.hall,u);y.position.copy(v.p),y.rotation.y=Math.atan2(-v.d.x,-v.d.z),y.scale.setScalar(1.9),y.castShadow=y.receiveShadow=!0,y.userData.r=90,n.add(y),b.push(y);for(let w of[-3,3]){let H=L("flag",Be-7,w,1.5);H.userData.r=80}}for(let v=-4;v<Be-6;v+=13.7)F(v,1.6)&&H0(v)!==3&&L("pole",v,-1.95,1.35);return{G:n,items:b,river:g,sky:m,foeS:A,tick(v,y,w){m.position.set(y.x,0,y.z),m.material.uniforms.t.value=v,p.offset.set(v*.012,v*.02);for(let H of b)H.visible=(H.position.x-y.x)**2+(H.position.z-y.z)**2<H.userData.r**2,H.userData.bob!==void 0&&(H.position.y=.06+Math.sin(v*1.3+H.userData.bob*2)*.03)}}}var X0=[[1.05,1.08,1.1],[.97,.94,.89],[.81,.71,.61],[.56,.46,.38]],q0=["#2f6fd0","#ee6a9c","#f0b429","#3f9e63","#7f5cc8"];function Yl(i,t,e){let n=i.userData.U,s=X0[t];n.tSkin.value.setRGB(...s.map(r=>Math.pow(r,2.2))),n.tBag.value.set(q0[e]).multiplyScalar(1.7)}var Hn={yai:"\u0E22\u0E32\u0E22\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C",daeng:"\u0E1B\u0E49\u0E32\u0E41\u0E14\u0E07",lung:"\u0E25\u0E38\u0E07\u0E2A\u0E21\u0E32\u0E19",kru:"\u0E04\u0E23\u0E39\u0E2A\u0E31\u0E07\u0E04\u0E21",jao:"\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25",mind:"\u0E21\u0E32\u0E22\u0E14\u0E4C",praew:"\u0E41\u0E1E\u0E23\u0E27",nam:"\u0E19\u0E49\u0E33",phum:"\u0E20\u0E39\u0E21\u0E34",tonkhao:"\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27"},nu={yai:1,daeng:2,lung:2,kru:1,jao:1,mind:0,praew:1,nam:1,phum:2,tonkhao:1},Ji={1:["daeng","kru","yai","lung","jao"],2:["nam","phum","mind","praew","tonkhao"],3:["daeng","mind","yai","phum","jao"],4:["lung","praew","nam","yai","kru"],5:["phum","kru","tonkhao","daeng","jao"],6:["lung","mind","praew","nam","jao"],7:["daeng","tonkhao","yai","lung","kru"]};var iu=["\u0E01\u0E01","\u0E01\u0E02\u0E04\u0E07","\u0E01\u0E02\u0E04\u0E07\u0E08","\u0E01\u0E0E","\u0E01\u0E0E\u0E08\u0E23\u0E32\u0E08\u0E23","\u0E01\u0E0E\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22\u0E21\u0E2B\u0E32\u0E0A\u0E19","\u0E01\u0E0E\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E01\u0E14","\u0E01\u0E14\u0E14\u0E31\u0E19","\u0E01\u0E14\u0E1B\u0E38\u0E48\u0E21","\u0E01\u0E15\u0E31\u0E0D\u0E0D\u0E39","\u0E01\u0E15\u0E34\u0E01\u0E32","\u0E01\u0E23\u0E07","\u0E01\u0E23\u0E13\u0E35","\u0E01\u0E23\u0E21","\u0E01\u0E23\u0E21\u0E18\u0E23\u0E23\u0E21\u0E4C","\u0E01\u0E23\u0E21\u0E2A\u0E23\u0E23\u0E1E\u0E32\u0E01\u0E23","\u0E01\u0E23\u0E23\u0E21\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E23\u0E21\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E23\u0E42\u0E0A\u0E01","\u0E01\u0E23\u0E23\u0E44\u0E01\u0E23","\u0E01\u0E23\u0E2D\u0E01","\u0E01\u0E23\u0E2D\u0E1A","\u0E01\u0E23\u0E30","\u0E01\u0E23\u0E30\u0E08\u0E01","\u0E01\u0E23\u0E30\u0E08\u0E01\u0E02\u0E49\u0E32\u0E07","\u0E01\u0E23\u0E30\u0E08\u0E01\u0E23\u0E16","\u0E01\u0E23\u0E30\u0E08\u0E32\u0E22","\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07","\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E1A","\u0E01\u0E23\u0E30\u0E0A\u0E32\u0E01","\u0E01\u0E23\u0E30\u0E14\u0E32\u0E29","\u0E01\u0E23\u0E30\u0E17\u0E07","\u0E01\u0E23\u0E30\u0E17\u0E1A","\u0E01\u0E23\u0E30\u0E17\u0E23\u0E27\u0E07","\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E01\u0E23\u0E30\u0E17\u0E37\u0E1A","\u0E01\u0E23\u0E30\u0E17\u0E39\u0E49\u0E16\u0E32\u0E21","\u0E01\u0E23\u0E30\u0E1A\u0E27\u0E19\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E30\u0E1A\u0E35\u0E48","\u0E01\u0E23\u0E30\u0E1B\u0E38\u0E01\u0E2D\u0E2D\u0E21\u0E2A\u0E34\u0E19","\u0E01\u0E23\u0E30\u0E2A\u0E2D\u0E1A\u0E17\u0E23\u0E32\u0E22","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32","\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01","\u0E01\u0E23\u0E32\u0E1A\u0E1E\u0E23\u0E30","\u0E01\u0E23\u0E35\u0E14","\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E21\u0E2B\u0E32\u0E19\u0E04\u0E23","\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F","\u0E01\u0E23\u0E38\u0E48\u0E19","\u0E01\u0E23\u0E49\u0E32\u0E19","\u0E01\u0E25\u0E1A","\u0E01\u0E25\u0E21\u0E01\u0E25\u0E37\u0E19","\u0E01\u0E25\u0E31\u0E1A","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32","\u0E01\u0E25\u0E31\u0E27","\u0E01\u0E25\u0E31\u0E48\u0E19\u0E41\u0E01\u0E25\u0E49\u0E07","\u0E01\u0E25\u0E31\u0E49\u0E19\u0E2B\u0E32\u0E22\u0E43\u0E08","\u0E01\u0E25\u0E32\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E41\u0E08\u0E49\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E41\u0E14\u0E14","\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19","\u0E01\u0E25\u0E34\u0E48\u0E19","\u0E01\u0E25\u0E34\u0E48\u0E19\u0E2B\u0E2D\u0E21","\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E04\u0E19","\u0E01\u0E25\u0E44\u0E01","\u0E01\u0E25\u0E48\u0E2D\u0E07","\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E42\u0E1F\u0E21","\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E16\u0E36\u0E07","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E27\u0E48\u0E32","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E2B\u0E32","\u0E01\u0E25\u0E49\u0E2D\u0E07","\u0E01\u0E25\u0E49\u0E2D\u0E07\u0E27\u0E07\u0E08\u0E23\u0E1B\u0E34\u0E14","\u0E01\u0E25\u0E49\u0E32","\u0E01\u0E25\u0E49\u0E32\u0E2B\u0E32\u0E0D","\u0E01\u0E27\u0E48\u0E32","\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C","\u0E01\u0E2A\u0E21","\u0E01\u0E2A\u0E34\u0E13","\u0E01\u0E2D\u0E07","\u0E01\u0E2D\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E1A\u0E01","\u0E01\u0E30","\u0E01\u0E31\u0E01\u0E02\u0E31\u0E07","\u0E01\u0E31\u0E07\u0E27\u0E25","\u0E01\u0E31\u0E19","\u0E01\u0E31\u0E19\u0E0A\u0E19","\u0E01\u0E31\u0E19\u0E17\u0E35\u0E48","\u0E01\u0E31\u0E19\u0E19\u0E49\u0E33","\u0E01\u0E31\u0E19\u0E20\u0E31\u0E22","\u0E01\u0E31\u0E19\u0E40\u0E2D\u0E07","\u0E01\u0E31\u0E19\u0E41\u0E25\u0E30\u0E01\u0E31\u0E19","\u0E01\u0E31\u0E1A","\u0E01\u0E31\u0E21\u0E1E\u0E39\u0E0A\u0E32","\u0E01\u0E31\u0E49\u0E19","\u0E01\u0E32","\u0E01\u0E32\u0E0A\u0E32\u0E14","\u0E01\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E01\u0E32\u0E23\u0E01\u0E35\u0E14\u0E01\u0E31\u0E19","\u0E01\u0E32\u0E23\u0E01\u0E38\u0E28\u0E25","\u0E01\u0E32\u0E23\u0E02\u0E48\u0E21\u0E02\u0E39\u0E48","\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E04\u0E49\u0E32","\u0E01\u0E32\u0E23\u0E08\u0E31\u0E1A\u0E01\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E01\u0E32\u0E23\u0E15\u0E2D\u0E1A\u0E42\u0E15\u0E49","\u0E01\u0E32\u0E23\u0E16\u0E21","\u0E01\u0E32\u0E23\u0E16\u0E48\u0E27\u0E07","\u0E01\u0E32\u0E23\u0E17\u0E2B\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E17\u0E2D","\u0E01\u0E32\u0E23\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E02\u0E27\u0E31\u0E0D","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E14\u0E35","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E15\u0E32\u0E21","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E23\u0E49\u0E32\u0E22","\u0E01\u0E32\u0E23\u0E18\u0E33\u0E23\u0E07","\u0E01\u0E32\u0E23\u0E19\u0E33","\u0E01\u0E32\u0E23\u0E19\u0E34\u0E19\u0E17\u0E32","\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E1A\u0E49\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E1B\u0E01\u0E1B\u0E49\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E1B\u0E0F\u0E34\u0E23\u0E39\u0E1B","\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E21\u0E39\u0E25","\u0E01\u0E32\u0E23\u0E1B\u0E30\u0E17\u0E30","\u0E01\u0E32\u0E23\u0E1C\u0E25\u0E31\u0E01","\u0E01\u0E32\u0E23\u0E1C\u0E25\u0E34\u0E15","\u0E01\u0E32\u0E23\u0E1D\u0E48\u0E32\u0E1D\u0E37\u0E19","\u0E01\u0E32\u0E23\u0E1E\u0E19\u0E31\u0E19","\u0E01\u0E32\u0E23\u0E1E\u0E31\u0E12\u0E19\u0E32","\u0E01\u0E32\u0E23\u0E1F\u0E49\u0E2D\u0E19\u0E23\u0E33","\u0E01\u0E32\u0E23\u0E22\u0E01\u0E21\u0E37\u0E2D","\u0E01\u0E32\u0E23\u0E22\u0E37\u0E21","\u0E01\u0E32\u0E23\u0E22\u0E38\u0E1A\u0E2A\u0E20\u0E32","\u0E01\u0E32\u0E23\u0E23\u0E30\u0E07\u0E31\u0E1A","\u0E01\u0E32\u0E23\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E01\u0E32\u0E23\u0E23\u0E33","\u0E01\u0E32\u0E23\u0E25\u0E07\u0E19\u0E32\u0E21","\u0E01\u0E32\u0E23\u0E25\u0E30\u0E40\u0E25\u0E48\u0E19","\u0E01\u0E32\u0E23\u0E27\u0E32\u0E07\u0E41\u0E1C\u0E19","\u0E01\u0E32\u0E23\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E01\u0E32\u0E23\u0E2A\u0E2D\u0E19","\u0E01\u0E32\u0E23\u0E2A\u0E37\u0E1A\u0E17\u0E2D\u0E14","\u0E01\u0E32\u0E23\u0E2D\u0E1A\u0E23\u0E21","\u0E01\u0E32\u0E23\u0E40\u0E07\u0E34\u0E19","\u0E01\u0E32\u0E23\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E01\u0E32\u0E23\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48","\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E17\u0E22\u0E4C","\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07","\u0E01\u0E32\u0E23\u0E41\u0E2B\u0E48","\u0E01\u0E32\u0E23\u0E41\u0E2D\u0E1A","\u0E01\u0E32\u0E23\u0E42\u0E04\u0E49\u0E07","\u0E01\u0E32\u0E23\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E44\u0E1F\u0E1F\u0E49\u0E32","\u0E01\u0E32\u0E23\u0E4C\u0E14","\u0E01\u0E32\u0E23\u0E4C\u0E15\u0E39\u0E19","\u0E01\u0E33\u0E01\u0E31\u0E1A","\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30","\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E43\u0E2B\u0E49","\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E01\u0E33\u0E41\u0E1E\u0E07","\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21","\u0E01\u0E34\u0E08\u0E01\u0E32\u0E23","\u0E01\u0E34\u0E19","\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E01\u0E34\u0E42\u0E25\u0E40\u0E21\u0E15\u0E23","\u0E01\u0E34\u0E48\u0E07","\u0E01\u0E34\u0E48\u0E07\u0E44\u0E21\u0E49","\u0E01\u0E35\u0E14\u0E01\u0E31\u0E19","\u0E01\u0E35\u0E2C\u0E32","\u0E01\u0E35\u0E48","\u0E01\u0E38\u0E21\u0E20\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E01\u0E39\u0E49","\u0E01\u0E39\u0E49\u0E22\u0E37\u0E21","\u0E01\u0E39\u0E49\u0E40\u0E07\u0E34\u0E19","\u0E01\u0E47","\u0E01\u0E47\u0E15\u0E32\u0E21","\u0E01\u0E47\u0E44\u0E14\u0E49","\u0E01\u0E48\u0E2D","\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E49\u0E07","\u0E01\u0E48\u0E2D\u0E19","\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E01\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E01\u0E49\u0E2D\u0E07","\u0E01\u0E49\u0E2D\u0E19\u0E2B\u0E34\u0E19","\u0E01\u0E49\u0E32\u0E27","\u0E01\u0E49\u0E32\u0E27\u0E01\u0E48\u0E32\u0E22","\u0E01\u0E49\u0E32\u0E27\u0E23\u0E49\u0E32\u0E27","\u0E01\u0E4B\u0E27\u0E22","\u0E02\u0E08\u0E31\u0E14","\u0E02\u0E13\u0E30","\u0E02\u0E13\u0E30\u0E17\u0E35\u0E48","\u0E02\u0E19","\u0E02\u0E19\u0E21","\u0E02\u0E19\u0E21\u0E08\u0E32\u0E01","\u0E02\u0E19\u0E32\u0E14\u0E40\u0E25\u0E47\u0E01","\u0E02\u0E19\u0E32\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u0E02\u0E22\u0E30","\u0E02\u0E22\u0E31\u0E19","\u0E02\u0E22\u0E32\u0E22","\u0E02\u0E27\u0E14","\u0E02\u0E27\u0E31\u0E0D","\u0E02\u0E27\u0E32\u0E07\u0E17\u0E32\u0E07","\u0E02\u0E27\u0E49\u0E32\u0E07","\u0E02\u0E2D","\u0E02\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E02\u0E2D\u0E07","\u0E02\u0E2D\u0E07\u0E02\u0E27\u0E31\u0E0D","\u0E02\u0E2D\u0E07\u0E08\u0E23\u0E34\u0E07","\u0E02\u0E2D\u0E07\u0E14\u0E35","\u0E02\u0E2D\u0E07\u0E15\u0E25\u0E32\u0E14","\u0E02\u0E2D\u0E07\u0E16\u0E27\u0E32\u0E22","\u0E02\u0E2D\u0E07\u0E27\u0E31\u0E14","\u0E02\u0E2D\u0E07\u0E2B\u0E21\u0E31\u0E49\u0E19","\u0E02\u0E2D\u0E07\u0E40\u0E01\u0E48\u0E32","\u0E02\u0E2D\u0E07\u0E41\u0E17\u0E49","\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13","\u0E02\u0E2D\u0E1A\u0E40\u0E02\u0E15","\u0E02\u0E2D\u0E1D\u0E19","\u0E02\u0E2D\u0E1E\u0E23","\u0E02\u0E2D\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E02\u0E2D\u0E41\u0E2A\u0E14\u0E07\u0E04\u0E27\u0E32\u0E21\u0E19\u0E31\u0E1A\u0E16\u0E37\u0E2D","\u0E02\u0E2D\u0E42\u0E17\u0E29","\u0E02\u0E2D\u0E43\u0E2B\u0E49","\u0E02\u0E31\u0E07","\u0E02\u0E31\u0E14","\u0E02\u0E31\u0E14\u0E01\u0E31\u0E19","\u0E02\u0E31\u0E14\u0E02\u0E27\u0E32\u0E07","\u0E02\u0E31\u0E14\u0E15\u0E48\u0E2D","\u0E02\u0E31\u0E14\u0E40\u0E01\u0E25\u0E32","\u0E02\u0E31\u0E14\u0E41\u0E22\u0E49\u0E07","\u0E02\u0E31\u0E19\u0E42\u0E15\u0E01","\u0E02\u0E31\u0E1A","\u0E02\u0E31\u0E1A\u0E23\u0E16","\u0E02\u0E31\u0E1A\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19","\u0E02\u0E31\u0E49\u0E19","\u0E02\u0E31\u0E49\u0E19\u0E15\u0E2D\u0E19","\u0E02\u0E31\u0E49\u0E19\u0E15\u0E48\u0E33","\u0E02\u0E31\u0E49\u0E27","\u0E02\u0E32","\u0E02\u0E32\u0E14","\u0E02\u0E32\u0E14\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E02\u0E32\u0E14\u0E41\u0E04\u0E25\u0E19","\u0E02\u0E32\u0E22","\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07","\u0E02\u0E32\u0E22\u0E15\u0E48\u0E2D","\u0E02\u0E32\u0E22\u0E1D\u0E32\u0E01","\u0E02\u0E32\u0E22\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E02\u0E32\u0E27","\u0E02\u0E33","\u0E02\u0E35\u0E48","\u0E02\u0E35\u0E49\u0E42\u0E01\u0E07","\u0E02\u0E36\u0E49\u0E19","\u0E02\u0E36\u0E49\u0E19\u0E01\u0E31\u0E1A","\u0E02\u0E36\u0E49\u0E19\u0E0A\u0E37\u0E48\u0E2D","\u0E02\u0E36\u0E49\u0E19\u0E28\u0E32\u0E25","\u0E02\u0E36\u0E49\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B","\u0E02\u0E39\u0E48","\u0E02\u0E42\u0E21\u0E22","\u0E02\u0E48\u0E21\u0E02\u0E39\u0E48","\u0E02\u0E48\u0E32\u0E27","\u0E02\u0E48\u0E32\u0E27\u0E14\u0E48\u0E27\u0E19","\u0E02\u0E48\u0E32\u0E27\u0E1B\u0E25\u0E2D\u0E21","\u0E02\u0E48\u0E32\u0E27\u0E25\u0E37\u0E2D","\u0E02\u0E48\u0E32\u0E27\u0E2A\u0E32\u0E23","\u0E02\u0E49\u0E2D","\u0E02\u0E49\u0E2D\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21","\u0E02\u0E49\u0E2D\u0E04\u0E34\u0E14","\u0E02\u0E49\u0E2D\u0E08\u0E33\u0E01\u0E31\u0E14","\u0E02\u0E49\u0E2D\u0E14\u0E35","\u0E02\u0E49\u0E2D\u0E15\u0E01\u0E25\u0E07","\u0E02\u0E49\u0E2D\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E02\u0E49\u0E2D\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19","\u0E02\u0E49\u0E2D\u0E1E\u0E34\u0E1E\u0E32\u0E17","\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0E02\u0E49\u0E2D\u0E22\u0E01\u0E40\u0E27\u0E49\u0E19","\u0E02\u0E49\u0E2D\u0E2A\u0E23\u0E38\u0E1B","\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A","\u0E02\u0E49\u0E2D\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15","\u0E02\u0E49\u0E2D\u0E2D\u0E49\u0E32\u0E07","\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19","\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D","\u0E02\u0E49\u0E2D\u0E41\u0E01\u0E49\u0E15\u0E31\u0E27","\u0E02\u0E49\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E15\u0E49\u0E19","\u0E02\u0E49\u0E32\u0E07\u0E17\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E25\u0E48\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E02\u0E49\u0E32\u0E21","\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E02\u0E49\u0E32\u0E21\u0E16\u0E19\u0E19","\u0E02\u0E49\u0E32\u0E21\u0E1E\u0E23\u0E21\u0E41\u0E14\u0E19","\u0E02\u0E49\u0E32\u0E23\u0E32\u0E0A\u0E01\u0E32\u0E23","\u0E02\u0E49\u0E32\u0E27","\u0E02\u0E49\u0E32\u0E27\u0E15\u0E49\u0E2D\u0E07","\u0E02\u0E49\u0E32\u0E27\u0E40\u0E22\u0E47\u0E19","\u0E02\u0E49\u0E32\u0E27\u0E42\u0E1E\u0E14","\u0E02\u0E49\u0E32\u0E2B\u0E25\u0E27\u0E07\u0E43\u0E2B\u0E0D\u0E48","\u0E04\u0E07","\u0E04\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E04\u0E13\u0E30","\u0E04\u0E13\u0E30\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E04\u0E13\u0E30\u0E2A\u0E07\u0E06\u0E4C","\u0E04\u0E14\u0E35","\u0E04\u0E14\u0E35\u0E2D\u0E32\u0E0D\u0E32","\u0E04\u0E14\u0E35\u0E41\u0E1E\u0E48\u0E07","\u0E04\u0E15\u0E07","\u0E04\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E04\u0E19","\u0E04\u0E19\u0E02\u0E31\u0E1A","\u0E04\u0E19\u0E02\u0E31\u0E1A\u0E23\u0E16","\u0E04\u0E19\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07","\u0E04\u0E19\u0E07\u0E32\u0E19","\u0E04\u0E19\u0E14\u0E35","\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E14\u0E49\u0E32\u0E27","\u0E04\u0E19\u0E23\u0E38\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19","\u0E04\u0E19\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48","\u0E04\u0E19\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01","\u0E04\u0E19\u0E23\u0E49\u0E32\u0E22","\u0E04\u0E19\u0E25\u0E30","\u0E04\u0E19\u0E2B\u0E19\u0E38\u0E48\u0E21\u0E2A\u0E32\u0E27","\u0E04\u0E19\u0E2D\u0E37\u0E48\u0E19","\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E04\u0E19\u0E42\u0E15","\u0E04\u0E19\u0E43\u0E14","\u0E04\u0E19\u0E43\u0E14\u0E04\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E04\u0E19\u0E43\u0E19","\u0E04\u0E19\u0E44\u0E17\u0E22","\u0E04\u0E1A\u0E2B\u0E32","\u0E04\u0E23\u0E1A","\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19","\u0E04\u0E23\u0E1A\u0E27\u0E32\u0E23\u0E30","\u0E04\u0E23\u0E1A\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E04\u0E23\u0E2D\u0E07\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E04\u0E23\u0E2D\u0E1A","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E2D\u0E07","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E25\u0E38\u0E21","\u0E04\u0E23\u0E31\u0E1A","\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E01\u0E48\u0E2D\u0E19","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E04\u0E23\u0E32\u0E27","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E19\u0E35\u0E49","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01","\u0E04\u0E23\u0E36\u0E48\u0E07","\u0E04\u0E23\u0E39","\u0E04\u0E25\u0E2D\u0E07","\u0E04\u0E25\u0E2D\u0E14","\u0E04\u0E25\u0E31\u0E07","\u0E04\u0E25\u0E32\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19","\u0E04\u0E25\u0E34\u0E1B","\u0E04\u0E25\u0E37\u0E48\u0E19","\u0E04\u0E25\u0E49\u0E32\u0E22","\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21","\u0E04\u0E27\u0E1A\u0E04\u0E39\u0E48","\u0E04\u0E27\u0E23","\u0E04\u0E27\u0E31\u0E19","\u0E04\u0E27\u0E32\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E04\u0E34\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E08\u0E33","\u0E04\u0E27\u0E32\u0E21\u0E0A\u0E2D\u0E1A","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E35","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E39\u0E41\u0E25","\u0E04\u0E27\u0E32\u0E21\u0E15\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E15\u0E48\u0E32\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E19\u0E34\u0E22\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E1A\u0E31\u0E19\u0E40\u0E17\u0E34\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E34\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E1E\u0E2D\u0E14\u0E35","\u0E04\u0E27\u0E32\u0E21\u0E22\u0E32\u0E01\u0E08\u0E19","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E31\u0E01","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E07\u0E1A","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E19\u0E43\u0E08","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E01\u0E23\u0E07\u0E01\u0E25\u0E31\u0E27","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E04\u0E32\u0E23\u0E1E","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E08\u0E23\u0E34\u0E0D","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E09\u0E37\u0E48\u0E2D\u0E22\u0E0A\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E0A\u0E37\u0E48\u0E2D","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2B\u0E47\u0E19","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2D\u0E37\u0E49\u0E2D\u0E40\u0E1F\u0E37\u0E49\u0E2D","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E43\u0E19","\u0E04\u0E2D\u0E19\u0E40\u0E2A\u0E34\u0E23\u0E4C\u0E15","\u0E04\u0E2D\u0E21\u0E21\u0E2D\u0E19\u0E2A\u0E4C","\u0E04\u0E2D\u0E21\u0E21\u0E34\u0E27\u0E19\u0E34\u0E2A\u0E15\u0E4C","\u0E04\u0E2D\u0E22","\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C","\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E04\u0E31\u0E14\u0E04\u0E49\u0E32\u0E19","\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01","\u0E04\u0E31\u0E14\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E04\u0E31\u0E14\u0E41\u0E22\u0E01","\u0E04\u0E31\u0E1F","\u0E04\u0E32\u0E14","\u0E04\u0E32\u0E14\u0E2B\u0E27\u0E31\u0E07","\u0E04\u0E32\u0E1A","\u0E04\u0E33","\u0E04\u0E33\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E04\u0E33\u0E02\u0E27\u0E31\u0E0D","\u0E04\u0E33\u0E02\u0E2D","\u0E04\u0E33\u0E15\u0E2D\u0E1A","\u0E04\u0E33\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E04\u0E33\u0E19\u0E27\u0E13","\u0E04\u0E33\u0E19\u0E31\u0E1A","\u0E04\u0E33\u0E19\u0E36\u0E07\u0E16\u0E36\u0E07","\u0E04\u0E33\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E22","\u0E04\u0E33\u0E1A\u0E2D\u0E01\u0E40\u0E25\u0E48\u0E32","\u0E04\u0E33\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32","\u0E04\u0E33\u0E23\u0E49\u0E2D\u0E07","\u0E04\u0E33\u0E23\u0E49\u0E2D\u0E07\u0E02\u0E2D","\u0E04\u0E33\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22","\u0E04\u0E33\u0E2A\u0E19\u0E2D\u0E07","\u0E04\u0E33\u0E2A\u0E2D\u0E19","\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E04\u0E33\u0E2B\u0E22\u0E32\u0E1A","\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22","\u0E04\u0E33\u0E40\u0E2A\u0E19\u0E2D","\u0E04\u0E34\u0E14","\u0E04\u0E34\u0E14\u0E04\u0E49\u0E19","\u0E04\u0E34\u0E14\u0E16\u0E36\u0E07","\u0E04\u0E34\u0E27","\u0E04\u0E35\u0E22\u0E4C","\u0E04\u0E37\u0E19","\u0E04\u0E37\u0E19\u0E19\u0E35\u0E49","\u0E04\u0E37\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E04\u0E37\u0E19\u0E40\u0E07\u0E34\u0E19","\u0E04\u0E37\u0E19\u0E43\u0E2B\u0E49","\u0E04\u0E37\u0E2D","\u0E04\u0E38\u0E01\u0E04\u0E32\u0E21","\u0E04\u0E38\u0E13","\u0E04\u0E38\u0E13\u0E04\u0E48\u0E32","\u0E04\u0E38\u0E13\u0E18\u0E23\u0E23\u0E21","\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E","\u0E04\u0E38\u0E13\u0E22\u0E32\u0E22","\u0E04\u0E38\u0E13\u0E25\u0E31\u0E01\u0E29\u0E13\u0E30","\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E1A\u0E31\u0E15\u0E34","\u0E04\u0E38\u0E21","\u0E04\u0E38\u0E22","\u0E04\u0E38\u0E49\u0E07","\u0E04\u0E38\u0E49\u0E21","\u0E04\u0E38\u0E49\u0E21\u0E04\u0E23\u0E2D\u0E07","\u0E04\u0E38\u0E49\u0E21\u0E04\u0E48\u0E32","\u0E04\u0E39\u0E48","\u0E04\u0E39\u0E48\u0E01\u0E23\u0E13\u0E35","\u0E04\u0E39\u0E48\u0E2A\u0E21\u0E23\u0E2A","\u0E04\u0E48\u0E2D\u0E22","\u0E04\u0E48\u0E2D\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E48\u0E2D\u0E22\u0E44\u0E1B","\u0E04\u0E48\u0E32","\u0E04\u0E48\u0E32\u0E07\u0E27\u0E14","\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07","\u0E04\u0E48\u0E32\u0E19\u0E34\u0E22\u0E21","\u0E04\u0E48\u0E32\u0E1A\u0E33\u0E23\u0E38\u0E07","\u0E04\u0E48\u0E32\u0E22","\u0E04\u0E48\u0E32\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E04\u0E48\u0E32\u0E2A\u0E34\u0E19\u0E44\u0E2B\u0E21\u0E17\u0E14\u0E41\u0E17\u0E19","\u0E04\u0E48\u0E32\u0E40\u0E0A\u0E48\u0E32","\u0E04\u0E48\u0E32\u0E41\u0E23\u0E07","\u0E04\u0E49\u0E19","\u0E04\u0E49\u0E32","\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22","\u0E04\u0E49\u0E32\u0E07","\u0E04\u0E49\u0E32\u0E07\u0E0A\u0E33\u0E23\u0E30","\u0E04\u0E49\u0E32\u0E19","\u0E06\u0E48\u0E32","\u0E07\u0E01","\u0E07\u0E14","\u0E07\u0E1A","\u0E07\u0E1A\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E07\u0E27\u0E07","\u0E07\u0E27\u0E14","\u0E07\u0E2D\u0E01\u0E40\u0E07\u0E22","\u0E07\u0E31\u0E14","\u0E07\u0E32\u0E19","\u0E07\u0E32\u0E19\u0E01\u0E32\u0E23","\u0E07\u0E32\u0E19\u0E1A\u0E38\u0E0D","\u0E07\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E07\u0E32\u0E19\u0E1E\u0E34\u0E18\u0E35","\u0E07\u0E32\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E07\u0E32\u0E19\u0E27\u0E31\u0E14","\u0E07\u0E32\u0E19\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E07\u0E32\u0E19\u0E28\u0E1E","\u0E07\u0E32\u0E19\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25","\u0E07\u0E39","\u0E07\u0E48\u0E32\u0E22","\u0E08\u0E07\u0E43\u0E08","\u0E08\u0E14","\u0E08\u0E14\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19","\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22","\u0E08\u0E19","\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32","\u0E08\u0E19\u0E16\u0E36\u0E07","\u0E08\u0E1A","\u0E08\u0E21\u0E19\u0E49\u0E33","\u0E08\u0E23\u0E32\u0E08\u0E23","\u0E08\u0E23\u0E34\u0E07","\u0E08\u0E23\u0E34\u0E07\u0E08\u0E31\u0E07","\u0E08\u0E23\u0E34\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E08\u0E23\u0E34\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E08\u0E2D","\u0E08\u0E2D\u0E14","\u0E08\u0E2D\u0E21\u0E17\u0E31\u0E1E","\u0E08\u0E30","\u0E08\u0E30\u0E41\u0E08\u0E49\u0E07","\u0E08\u0E31\u0E01\u0E23\u0E22\u0E32\u0E19","\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E31\u0E14","\u0E08\u0E31\u0E14","\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23","\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19","\u0E08\u0E31\u0E14\u0E08\u0E49\u0E32\u0E07","\u0E08\u0E31\u0E14\u0E09\u0E32\u0E01","\u0E08\u0E31\u0E14\u0E0B\u0E37\u0E49\u0E2D","\u0E08\u0E31\u0E14\u0E15\u0E31\u0E49\u0E07","\u0E08\u0E31\u0E14\u0E17\u0E33","\u0E08\u0E31\u0E14\u0E2A\u0E23\u0E23","\u0E08\u0E31\u0E14\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","\u0E08\u0E31\u0E14\u0E40\u0E01\u0E47\u0E1A","\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07","\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E08\u0E31\u0E1A","\u0E08\u0E31\u0E1A\u0E01\u0E38\u0E21","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48","\u0E08\u0E31\u0E1A\u0E09\u0E25\u0E32\u0E01","\u0E08\u0E31\u0E1A\u0E15\u0E49\u0E2D\u0E07","\u0E08\u0E31\u0E1A\u0E21\u0E37\u0E2D","\u0E08\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19","\u0E08\u0E31\u0E1A\u0E40\u0E27\u0E25\u0E32","\u0E08\u0E31\u0E1A\u0E44\u0E14\u0E49","\u0E08\u0E32","\u0E08\u0E32\u0E01","\u0E08\u0E32\u0E01\u0E01\u0E31\u0E19","\u0E08\u0E32\u0E01\u0E19\u0E31\u0E49\u0E19","\u0E08\u0E32\u0E07","\u0E08\u0E32\u0E23\u0E35\u0E15","\u0E08\u0E33\u0E01\u0E31\u0E14","\u0E08\u0E33\u0E04\u0E38\u0E01","\u0E08\u0E33\u0E19\u0E27\u0E19","\u0E08\u0E33\u0E19\u0E27\u0E19\u0E21\u0E32\u0E01","\u0E08\u0E33\u0E19\u0E2D\u0E07","\u0E08\u0E33\u0E19\u0E33","\u0E08\u0E33\u0E25\u0E2D\u0E07","\u0E08\u0E33\u0E2B\u0E19\u0E48\u0E32\u0E22","\u0E08\u0E33\u0E40\u0E1B\u0E47\u0E19","\u0E08\u0E33\u0E40\u0E25\u0E22","\u0E08\u0E33\u0E44\u0E14\u0E49","\u0E08\u0E33\u0E44\u0E27\u0E49","\u0E08\u0E34\u0E15","\u0E08\u0E34\u0E15\u0E2A\u0E33\u0E19\u0E36\u0E01","\u0E08\u0E34\u0E15\u0E43\u0E08","\u0E08\u0E36\u0E07","\u0E08\u0E38","\u0E08\u0E38\u0E14","\u0E08\u0E38\u0E14\u0E02\u0E32\u0E22","\u0E08\u0E38\u0E14\u0E14\u0E35","\u0E08\u0E38\u0E14\u0E1B\u0E23\u0E30\u0E2A\u0E07\u0E04\u0E4C","\u0E08\u0E38\u0E14\u0E22\u0E37\u0E19","\u0E08\u0E38\u0E14\u0E40\u0E14\u0E48\u0E19","\u0E08\u0E38\u0E14\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E08\u0E48\u0E32\u0E22","\u0E08\u0E49\u0E32\u0E07","\u0E09\u0E01\u0E09\u0E27\u0E22","\u0E09\u0E1A\u0E31\u0E1A","\u0E09\u0E25\u0E32\u0E01","\u0E09\u0E31\u0E19","\u0E09\u0E32\u0E01","\u0E09\u0E38\u0E01\u0E40\u0E09\u0E34\u0E19","\u0E09\u0E49\u0E2D\u0E42\u0E01\u0E07","\u0E0A\u0E01\u0E15\u0E48\u0E2D\u0E22","\u0E0A\u0E14\u0E40\u0E0A\u0E22","\u0E0A\u0E14\u0E43\u0E0A\u0E49","\u0E0A\u0E19","\u0E0A\u0E19\u0E1A\u0E17","\u0E0A\u0E19\u0E30","\u0E0A\u0E19\u0E30\u0E40\u0E25\u0E34\u0E28","\u0E0A\u0E21","\u0E0A\u0E21\u0E23\u0E21","\u0E0A\u0E21\u0E40\u0E0A\u0E22","\u0E0A\u0E23\u0E32","\u0E0A\u0E25\u0E1A\u0E38\u0E23\u0E35","\u0E0A\u0E27\u0E19","\u0E0A\u0E2D\u0E1A","\u0E0A\u0E30\u0E15\u0E32","\u0E0A\u0E30\u0E25\u0E2D","\u0E0A\u0E31\u0E01\u0E0A\u0E49\u0E32","\u0E0A\u0E31\u0E01\u0E1E\u0E23\u0E30","\u0E0A\u0E31\u0E14","\u0E0A\u0E31\u0E14\u0E40\u0E08\u0E19","\u0E0A\u0E31\u0E19","\u0E0A\u0E31\u0E48\u0E07\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01","\u0E0A\u0E31\u0E48\u0E27","\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27","\u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07","\u0E0A\u0E31\u0E49\u0E19","\u0E0A\u0E31\u0E49\u0E19\u0E15\u0E49\u0E19","\u0E0A\u0E32\u0E15\u0E23\u0E35","\u0E0A\u0E32\u0E15\u0E34","\u0E0A\u0E32\u0E15\u0E34\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","\u0E0A\u0E32\u0E1A\u0E39","\u0E0A\u0E32\u0E22","\u0E0A\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07","\u0E0A\u0E32\u0E22\u0E41\u0E14\u0E19","\u0E0A\u0E32\u0E23\u0E4C\u0E08","\u0E0A\u0E32\u0E27","\u0E0A\u0E32\u0E27\u0E19\u0E32","\u0E0A\u0E32\u0E27\u0E1A\u0E49\u0E32\u0E19","\u0E0A\u0E32\u0E27\u0E2A\u0E27\u0E19","\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E0A\u0E32\u0E27\u0E44\u0E17\u0E22","\u0E0A\u0E33\u0E23\u0E30","\u0E0A\u0E33\u0E23\u0E38\u0E14","\u0E0A\u0E34\u0E07\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E0A\u0E34\u0E49\u0E19","\u0E0A\u0E35\u0E15","\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E","\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E0A\u0E35\u0E49","\u0E0A\u0E35\u0E49\u0E02\u0E32\u0E14","\u0E0A\u0E35\u0E49\u0E19\u0E33","\u0E0A\u0E35\u0E49\u0E41\u0E08\u0E07","\u0E0A\u0E37\u0E48\u0E19\u0E0A\u0E2D\u0E1A","\u0E0A\u0E37\u0E48\u0E2D","\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E0A\u0E38\u0E14","\u0E0A\u0E38\u0E21\u0E0A\u0E19","\u0E0A\u0E38\u0E21\u0E19\u0E38\u0E21","\u0E0A\u0E48\u0E27\u0E07","\u0E0A\u0E48\u0E27\u0E07\u0E19\u0E35\u0E49","\u0E0A\u0E48\u0E27\u0E07\u0E2B\u0E25\u0E31\u0E07","\u0E0A\u0E48\u0E27\u0E22","\u0E0A\u0E48\u0E27\u0E22\u0E01\u0E31\u0E19","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E0A\u0E48\u0E2D\u0E07","\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E32\u0E07","\u0E0A\u0E48\u0E32\u0E07","\u0E0A\u0E49\u0E32","\u0E0A\u0E49\u0E33","\u0E0B\u0E1A\u0E40\u0E0B\u0E32","\u0E0B\u0E2D\u0E1F\u0E15\u0E4C","\u0E0B\u0E2D\u0E22","\u0E0B\u0E31\u0E07","\u0E0B\u0E35\u0E23\u0E35\u0E2A\u0E4C","\u0E0B\u0E36\u0E48\u0E07","\u0E0B\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E0B\u0E37\u0E48\u0E2D\u0E2A\u0E31\u0E15\u0E22\u0E4C","\u0E0B\u0E37\u0E49\u0E2D","\u0E0B\u0E37\u0E49\u0E2D\u0E02\u0E32\u0E22","\u0E0B\u0E37\u0E49\u0E2D\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E0B\u0E38\u0E1A\u0E0B\u0E34\u0E1A","\u0E0B\u0E48\u0E2D\u0E19","\u0E0B\u0E48\u0E2D\u0E21","\u0E0B\u0E49\u0E2D\u0E19","\u0E0B\u0E49\u0E2D\u0E21","\u0E0B\u0E49\u0E32\u0E22","\u0E0B\u0E49\u0E33","\u0E0B\u0E49\u0E33\u0E0A\u0E31\u0E49\u0E19","\u0E0B\u0E49\u0E33\u0E40\u0E15\u0E34\u0E21","\u0E0D\u0E31\u0E15\u0E15\u0E34","\u0E0D\u0E32\u0E15\u0E34","\u0E0D\u0E35\u0E48\u0E1B\u0E38\u0E48\u0E19","\u0E0E\u0E35\u0E01\u0E32","\u0E10\u0E32\u0E19","\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0E10\u0E32\u0E19\u0E30","\u0E14\u0E19\u0E15\u0E23\u0E35","\u0E14\u0E27\u0E07","\u0E14\u0E27\u0E07\u0E14\u0E32\u0E27","\u0E14\u0E2D\u0E01\u0E1C\u0E25","\u0E14\u0E2D\u0E01\u0E40\u0E1A\u0E35\u0E49\u0E22","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49","\u0E14\u0E2D\u0E22","\u0E14\u0E31\u0E07","\u0E14\u0E31\u0E07\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E14\u0E31\u0E49\u0E07\u0E40\u0E14\u0E34\u0E21","\u0E14\u0E32\u0E23\u0E13\u0E35","\u0E14\u0E32\u0E25\u0E42\u0E17\u0E2A\u0E30","\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21","\u0E14\u0E33","\u0E14\u0E33\u0E23\u0E07","\u0E14\u0E33\u0E23\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E04\u0E14\u0E35","\u0E14\u0E34\u0E08\u0E34\u0E17\u0E31\u0E25","\u0E14\u0E34\u0E1A","\u0E14\u0E35","\u0E14\u0E35\u0E01\u0E27\u0E48\u0E32","\u0E14\u0E35\u0E02\u0E36\u0E49\u0E19","\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E14\u0E35\u0E08\u0E23\u0E34\u0E07","\u0E14\u0E35\u0E21\u0E32\u0E01","\u0E14\u0E35\u0E41\u0E15\u0E48","\u0E14\u0E36\u0E01","\u0E14\u0E36\u0E07\u0E14\u0E39\u0E14","\u0E14\u0E37\u0E48\u0E21","\u0E14\u0E38\u0E25\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E14\u0E39","\u0E14\u0E39\u0E01\u0E48\u0E2D\u0E19","\u0E14\u0E39\u0E16\u0E39\u0E01","\u0E14\u0E39\u0E41\u0E25","\u0E14\u0E48\u0E27\u0E19","\u0E14\u0E48\u0E32","\u0E14\u0E48\u0E32\u0E17\u0E2D","\u0E14\u0E48\u0E32\u0E19","\u0E14\u0E49\u0E27\u0E22","\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19","\u0E14\u0E49\u0E2D\u0E22","\u0E14\u0E49\u0E32\u0E19","\u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07","\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E15\u0E01","\u0E15\u0E01\u0E25\u0E07","\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19","\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E2D\u0E07","\u0E15\u0E19","\u0E15\u0E19\u0E40\u0E2D\u0E07","\u0E15\u0E23\u0E07","\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19","\u0E15\u0E23\u0E07\u0E02\u0E49\u0E32\u0E21","\u0E15\u0E23\u0E07\u0E40\u0E27\u0E25\u0E32","\u0E15\u0E23\u0E07\u0E44\u0E2B\u0E19","\u0E15\u0E23\u0E27\u0E08","\u0E15\u0E23\u0E27\u0E08\u0E01\u0E32\u0E23","\u0E15\u0E23\u0E27\u0E08\u0E02\u0E48\u0E32\u0E27","\u0E15\u0E23\u0E27\u0E08\u0E04\u0E49\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E07\u0E32\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E08\u0E31\u0E1A","\u0E15\u0E23\u0E27\u0E08\u0E14\u0E39","\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A","\u0E15\u0E23\u0E32","\u0E15\u0E23\u0E32\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E15\u0E23\u0E32\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A","\u0E15\u0E25\u0E2D\u0E14","\u0E15\u0E25\u0E2D\u0E14\u0E08\u0E19","\u0E15\u0E25\u0E2D\u0E14\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E15\u0E25\u0E2D\u0E14\u0E21\u0E32","\u0E15\u0E25\u0E2D\u0E14\u0E44\u0E1B","\u0E15\u0E25\u0E32\u0E14","\u0E15\u0E25\u0E32\u0E14\u0E19\u0E31\u0E14","\u0E15\u0E25\u0E32\u0E14\u0E2A\u0E14","\u0E15\u0E2D\u0E19","\u0E15\u0E2D\u0E19\u0E04\u0E48\u0E33","\u0E15\u0E2D\u0E19\u0E17\u0E35\u0E48","\u0E15\u0E2D\u0E19\u0E17\u0E49\u0E32\u0E22","\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49","\u0E15\u0E2D\u0E19\u0E41\u0E23\u0E01","\u0E15\u0E2D\u0E1A","\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A","\u0E15\u0E2D\u0E1A\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E15\u0E2D\u0E1A\u0E42\u0E15\u0E49","\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01","\u0E15\u0E30\u0E40\u0E20\u0E32","\u0E15\u0E30\u0E42\u0E01\u0E19","\u0E15\u0E31\u0E01\u0E1A\u0E32\u0E15\u0E23","\u0E15\u0E31\u0E14","\u0E15\u0E31\u0E14\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E15\u0E31\u0E14\u0E15\u0E48\u0E2D","\u0E15\u0E31\u0E14\u0E15\u0E48\u0E2D\u0E20\u0E32\u0E1E","\u0E15\u0E31\u0E14\u0E1C\u0E48\u0E32\u0E19","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E14\u0E35","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19\u0E43\u0E08","\u0E15\u0E31\u0E14\u0E40\u0E22\u0E47\u0E1A","\u0E15\u0E31\u0E27","\u0E15\u0E31\u0E27\u0E08\u0E23\u0E34\u0E07","\u0E15\u0E31\u0E27\u0E16\u0E31\u0E07","\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E15\u0E31\u0E27\u0E1C\u0E39\u0E49","\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23","\u0E15\u0E31\u0E27\u0E40\u0E23\u0E32","\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02","\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07","\u0E15\u0E31\u0E27\u0E41\u0E17\u0E19","\u0E15\u0E31\u0E49\u0E07","\u0E15\u0E31\u0E49\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32","\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D","\u0E15\u0E31\u0E49\u0E07\u0E15\u0E23\u0E07","\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48","\u0E15\u0E31\u0E49\u0E07\u0E43\u0E08","\u0E15\u0E31\u0E49\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E15\u0E31\u0E4B\u0E27","\u0E15\u0E32","\u0E15\u0E32\u0E0A\u0E31\u0E48\u0E07","\u0E15\u0E32\u0E19","\u0E15\u0E32\u0E21","\u0E15\u0E32\u0E21\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E15\u0E32\u0E21\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E15\u0E32\u0E21\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33","\u0E15\u0E32\u0E21\u0E10\u0E32\u0E19\u0E30","\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27","\u0E15\u0E32\u0E21\u0E17\u0E35\u0E48","\u0E15\u0E32\u0E21\u0E1B\u0E01\u0E15\u0E34","\u0E15\u0E32\u0E21\u0E21\u0E32","\u0E15\u0E32\u0E21\u0E23\u0E2D\u0E22","\u0E15\u0E32\u0E21\u0E24\u0E14\u0E39\u0E01\u0E32\u0E25","\u0E15\u0E32\u0E21\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E15\u0E32\u0E21\u0E2D\u0E33\u0E40\u0E20\u0E2D\u0E43\u0E08","\u0E15\u0E32\u0E21\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E15\u0E32\u0E21\u0E41\u0E1F\u0E0A\u0E31\u0E48\u0E19","\u0E15\u0E32\u0E21\u0E43\u0E08","\u0E15\u0E32\u0E22","\u0E15\u0E32\u0E23\u0E32\u0E07","\u0E15\u0E33\u0E23\u0E27\u0E08","\u0E15\u0E33\u0E2B\u0E19\u0E34","\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07","\u0E15\u0E34\u0E14","\u0E15\u0E34\u0E14\u0E01\u0E31\u0E1A","\u0E15\u0E34\u0E14\u0E04\u0E38\u0E01","\u0E15\u0E34\u0E14\u0E15\u0E31\u0E27","\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21","\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D","\u0E15\u0E34\u0E14\u0E1A\u0E2D\u0E23\u0E4C\u0E14","\u0E15\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E15\u0E34\u0E14\u0E1B\u0E49\u0E32\u0E22","\u0E15\u0E34\u0E21\u0E2D\u0E23\u0E4C","\u0E15\u0E34\u0E27","\u0E15\u0E34\u0E4A\u0E01","\u0E15\u0E34\u0E4A\u0E01\u0E15\u0E47\u0E2D\u0E01","\u0E15\u0E35","\u0E15\u0E35\u0E04\u0E27\u0E32\u0E21","\u0E15\u0E35\u0E15\u0E23\u0E32","\u0E15\u0E35\u0E19\u0E08\u0E01","\u0E15\u0E35\u0E23\u0E32\u0E04\u0E32","\u0E15\u0E36\u0E01","\u0E15\u0E37\u0E48\u0E19\u0E15\u0E23\u0E30\u0E2B\u0E19\u0E01","\u0E15\u0E37\u0E48\u0E19\u0E15\u0E31\u0E27","\u0E15\u0E38\u0E25\u0E32\u0E01\u0E32\u0E23","\u0E15\u0E48\u0E2D","\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19","\u0E15\u0E48\u0E2D\u0E15\u0E49\u0E32\u0E19","\u0E15\u0E48\u0E2D\u0E17\u0E49\u0E32\u0E22","\u0E15\u0E48\u0E2D\u0E21\u0E32","\u0E15\u0E48\u0E2D\u0E22\u0E2D\u0E14","\u0E15\u0E48\u0E2D\u0E23\u0E2D\u0E07","\u0E15\u0E48\u0E2D\u0E2B\u0E19\u0E49\u0E32","\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E49","\u0E15\u0E48\u0E2D\u0E44\u0E1B","\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E19\u0E35\u0E49","\u0E15\u0E48\u0E32\u0E07","\u0E15\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19","\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E15\u0E48\u0E32\u0E07\u0E27\u0E31\u0E22","\u0E15\u0E48\u0E33\u0E01\u0E27\u0E48\u0E32","\u0E15\u0E49\u0E19","\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E15\u0E49\u0E19\u0E17\u0E32\u0E07","\u0E15\u0E49\u0E19\u0E17\u0E38\u0E19","\u0E15\u0E49\u0E19\u0E19\u0E49\u0E33","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49","\u0E15\u0E49\u0E2D\u0E07","\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23","\u0E15\u0E49\u0E2D\u0E07\u0E15\u0E32\u0E21","\u0E15\u0E49\u0E2D\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E16\u0E19\u0E19","\u0E16\u0E25\u0E2D\u0E01","\u0E16\u0E27\u0E32\u0E22","\u0E16\u0E2D\u0E14\u0E16\u0E2D\u0E19","\u0E16\u0E2D\u0E19\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E16\u0E2D\u0E19\u0E15\u0E31\u0E27","\u0E16\u0E2D\u0E22","\u0E16\u0E2D\u0E22\u0E23\u0E16","\u0E16\u0E31\u0E07","\u0E16\u0E31\u0E14\u0E44\u0E1B","\u0E16\u0E32\u0E21","\u0E16\u0E32\u0E27\u0E23","\u0E16\u0E34\u0E48\u0E19","\u0E16\u0E35\u0E48","\u0E16\u0E36\u0E07","\u0E16\u0E36\u0E07\u0E41\u0E01\u0E48\u0E01\u0E23\u0E23\u0E21","\u0E16\u0E37\u0E2D","\u0E16\u0E37\u0E2D\u0E27\u0E48\u0E32","\u0E16\u0E37\u0E2D\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E16\u0E37\u0E2D\u0E2B\u0E38\u0E49\u0E19","\u0E16\u0E37\u0E2D\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E16\u0E37\u0E2D\u0E40\u0E1B\u0E47\u0E19","\u0E16\u0E38\u0E07","\u0E16\u0E38\u0E07\u0E1E\u0E25\u0E32\u0E2A\u0E15\u0E34\u0E01","\u0E16\u0E39\u0E01","\u0E16\u0E39\u0E01\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E16\u0E39\u0E01\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E16\u0E39\u0E01\u0E08\u0E31\u0E1A","\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07","\u0E16\u0E39\u0E01\u0E17\u0E35\u0E48","\u0E16\u0E39\u0E01\u0E1B\u0E23\u0E31\u0E1A","\u0E16\u0E48\u0E27\u0E07","\u0E16\u0E48\u0E27\u0E07\u0E14\u0E38\u0E25","\u0E16\u0E48\u0E32\u0E22","\u0E16\u0E48\u0E32\u0E22\u0E17\u0E2D\u0E14","\u0E16\u0E48\u0E32\u0E22\u0E20\u0E32\u0E1E","\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B","\u0E16\u0E49\u0E2D\u0E22\u0E04\u0E33","\u0E16\u0E49\u0E32","\u0E17\u0E14","\u0E17\u0E14\u0E25\u0E2D\u0E07","\u0E17\u0E14\u0E2A\u0E2D\u0E1A","\u0E17\u0E19","\u0E17\u0E19\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21","\u0E17\u0E1A\u0E17\u0E27\u0E19","\u0E17\u0E23\u0E07","\u0E17\u0E23\u0E07\u0E1C\u0E21","\u0E17\u0E23\u0E21\u0E32\u0E19","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E32\u0E01\u0E23","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C\u0E2A\u0E34\u0E19","\u0E17\u0E23\u0E32\u0E1A","\u0E17\u0E24\u0E29\u0E0E\u0E35","\u0E17\u0E27\u0E07\u0E16\u0E32\u0E21","\u0E17\u0E27\u0E34\u0E20\u0E32\u0E04\u0E35","\u0E17\u0E28\u0E19\u0E34\u0E22\u0E21","\u0E17\u0E28\u0E27\u0E23\u0E23\u0E29","\u0E17\u0E2B\u0E32\u0E23","\u0E17\u0E2D","\u0E17\u0E2D\u0E07\u0E04\u0E33","\u0E17\u0E2D\u0E1C\u0E49\u0E32","\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19","\u0E17\u0E30\u0E40\u0E25","\u0E17\u0E30\u0E40\u0E25\u0E32\u0E30","\u0E17\u0E31\u0E01","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","\u0E17\u0E31\u0E01\u0E17\u0E49\u0E27\u0E07","\u0E17\u0E31\u0E01\u0E29\u0E30","\u0E17\u0E31\u0E14\u0E17\u0E32\u0E19","\u0E17\u0E31\u0E19","\u0E17\u0E31\u0E19\u0E17\u0E35","\u0E17\u0E31\u0E19\u0E2A\u0E21\u0E31\u0E22","\u0E17\u0E31\u0E1A","\u0E17\u0E31\u0E1A\u0E0B\u0E49\u0E2D\u0E19","\u0E17\u0E31\u0E28\u0E19\u0E04\u0E15\u0E34","\u0E17\u0E31\u0E28\u0E19\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E17\u0E31\u0E48\u0E27","\u0E17\u0E31\u0E48\u0E27\u0E16\u0E36\u0E07","\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01","\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E17\u0E31\u0E49\u0E07","\u0E17\u0E31\u0E49\u0E07\u0E04\u0E37\u0E19","\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48","\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48","\u0E17\u0E31\u0E49\u0E07\u0E19\u0E35\u0E49","\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07","\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E17\u0E32\u0E07","\u0E17\u0E32\u0E07\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E17\u0E32\u0E07\u0E01\u0E32\u0E22","\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23","\u0E17\u0E32\u0E07\u0E08\u0E34\u0E15\u0E43\u0E08","\u0E17\u0E32\u0E07\u0E15\u0E23\u0E07","\u0E17\u0E32\u0E07\u0E2A\u0E31\u0E07\u0E04\u0E21","\u0E17\u0E32\u0E07\u0E2D\u0E2D\u0E01","\u0E17\u0E32\u0E07\u0E2D\u0E32\u0E0D\u0E32","\u0E17\u0E32\u0E07\u0E2D\u0E49\u0E2D\u0E21","\u0E17\u0E32\u0E07\u0E40\u0E02\u0E49\u0E32","\u0E17\u0E32\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E17\u0E32\u0E07\u0E41\u0E01\u0E49","\u0E17\u0E32\u0E07\u0E41\u0E01\u0E49\u0E44\u0E02","\u0E17\u0E32\u0E22\u0E32\u0E17","\u0E17\u0E32\u0E23\u0E01","\u0E17\u0E32\u0E2A","\u0E17\u0E33","\u0E17\u0E33\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21","\u0E17\u0E33\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E17\u0E33\u0E07\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E17\u0E33\u0E07\u0E32\u0E19\u0E2B\u0E19\u0E31\u0E01","\u0E17\u0E33\u0E0B\u0E49\u0E33","\u0E17\u0E33\u0E14\u0E35","\u0E17\u0E33\u0E15\u0E32\u0E21","\u0E17\u0E33\u0E15\u0E48\u0E2D","\u0E17\u0E33\u0E19\u0E32","\u0E17\u0E33\u0E1A\u0E38\u0E0D","\u0E17\u0E33\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E17\u0E33\u0E1C\u0E34\u0E14","\u0E17\u0E33\u0E21\u0E32\u0E2B\u0E32\u0E01\u0E34\u0E19","\u0E17\u0E33\u0E23\u0E49\u0E32\u0E22","\u0E17\u0E33\u0E25\u0E32\u0E22","\u0E17\u0E33\u0E2A\u0E27\u0E19","\u0E17\u0E33\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E17\u0E33\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E17\u0E33\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E17\u0E33\u0E40\u0E19\u0E35\u0E22\u0E1A\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25","\u0E17\u0E33\u0E40\u0E1B\u0E47\u0E19","\u0E17\u0E33\u0E40\u0E25","\u0E17\u0E33\u0E40\u0E27\u0E23","\u0E17\u0E33\u0E43\u0E2B\u0E49","\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E40\u0E01\u0E34\u0E14","\u0E17\u0E33\u0E44\u0E14\u0E49","\u0E17\u0E33\u0E44\u0E21","\u0E17\u0E34\u0E28","\u0E17\u0E34\u0E28\u0E17\u0E32\u0E07","\u0E17\u0E34\u0E49\u0E07","\u0E17\u0E35\u0E21","\u0E17\u0E35\u0E25\u0E30","\u0E17\u0E35\u0E25\u0E30\u0E19\u0E49\u0E2D\u0E22","\u0E17\u0E35\u0E2B\u0E25\u0E31\u0E07","\u0E17\u0E35\u0E44\u0E23","\u0E17\u0E35\u0E48","\u0E17\u0E35\u0E48\u0E08\u0E23\u0E34\u0E07","\u0E17\u0E35\u0E48\u0E08\u0E30","\u0E17\u0E35\u0E48\u0E08\u0E31\u0E1A","\u0E17\u0E35\u0E48\u0E14\u0E34\u0E19","\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07","\u0E17\u0E35\u0E48\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32","\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E21\u0E32","\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E01","\u0E17\u0E35\u0E48\u0E21\u0E32","\u0E17\u0E35\u0E48\u0E23\u0E27\u0E21","\u0E17\u0E35\u0E48\u0E23\u0E30\u0E25\u0E36\u0E01","\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A","\u0E17\u0E35\u0E48\u0E27\u0E31\u0E14","\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32","\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14","\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48","\u0E17\u0E35\u0E48\u0E2D\u0E37\u0E48\u0E19","\u0E17\u0E35\u0E48\u0E40\u0E01\u0E34\u0E14","\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A","\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07","\u0E17\u0E35\u0E48\u0E41\u0E25\u0E49\u0E27","\u0E17\u0E35\u0E48\u0E42\u0E25\u0E48\u0E07","\u0E17\u0E35\u0E48\u0E43\u0E14","\u0E17\u0E35\u0E48\u0E44\u0E2B\u0E19","\u0E17\u0E38","\u0E17\u0E38\u0E01","\u0E17\u0E38\u0E01\u0E04\u0E19","\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E17\u0E38\u0E01\u0E17\u0E35\u0E48","\u0E17\u0E38\u0E01\u0E1B\u0E35","\u0E17\u0E38\u0E01\u0E1D\u0E48\u0E32\u0E22","\u0E17\u0E38\u0E01\u0E23\u0E32\u0E22","\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19","\u0E17\u0E38\u0E01\u0E2A\u0E34\u0E48\u0E07","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E17\u0E38\u0E01\u0E40\u0E21\u0E37\u0E48\u0E2D","\u0E17\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E17\u0E38\u0E15\u0E34\u0E22\u0E20\u0E39\u0E21\u0E34","\u0E17\u0E38\u0E19","\u0E17\u0E38\u0E19\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32","\u0E17\u0E38\u0E48\u0E21","\u0E17\u0E39\u0E1A","\u0E17\u0E48\u0E2D\u0E07\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27","\u0E17\u0E48\u0E32","\u0E17\u0E48\u0E32\u0E19","\u0E17\u0E49\u0E2D\u0E07","\u0E17\u0E49\u0E2D\u0E07\u0E15\u0E25\u0E32\u0E14","\u0E17\u0E49\u0E2D\u0E07\u0E16\u0E34\u0E48\u0E19","\u0E17\u0E49\u0E32\u0E17\u0E32\u0E22","\u0E17\u0E49\u0E32\u0E22","\u0E18\u0E07","\u0E18\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E18\u0E19","\u0E18\u0E19\u0E32","\u0E18\u0E23","\u0E18\u0E23\u0E23\u0E21","\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E18\u0E23\u0E23\u0E21\u0E14\u0E32","\u0E18\u0E23\u0E23\u0E21\u0E19\u0E39\u0E0D","\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21","\u0E18\u0E31\u0E19\u0E27\u0E32\u0E04\u0E21","\u0E18\u0E33\u0E23\u0E07","\u0E18\u0E38\u0E23\u0E01\u0E23\u0E23\u0E21","\u0E18\u0E38\u0E23\u0E30","\u0E19\u0E04\u0E23","\u0E19\u0E17\u0E23\u0E4C","\u0E19\u0E21\u0E31\u0E2A\u0E01\u0E32\u0E23","\u0E19\u0E27\u0E14","\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21","\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E19\u0E2D\u0E01","\u0E19\u0E2D\u0E01\u0E40\u0E27\u0E25\u0E32","\u0E19\u0E2D\u0E19","\u0E19\u0E2D\u0E23\u0E4C","\u0E19\u0E2D\u0E23\u0E4C\u0E40\u0E27\u0E22\u0E4C","\u0E19\u0E30","\u0E19\u0E31\u0E01","\u0E19\u0E31\u0E01\u0E01\u0E32\u0E23\u0E17\u0E39\u0E15","\u0E19\u0E31\u0E01\u0E01\u0E35\u0E2C\u0E32","\u0E19\u0E31\u0E01\u0E02\u0E31\u0E15\u0E24\u0E01\u0E29\u0E4C","\u0E19\u0E31\u0E01\u0E1F\u0E38\u0E15\u0E1A\u0E2D\u0E25","\u0E19\u0E31\u0E01\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E19\u0E31\u0E01\u0E2A\u0E37\u0E1A","\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E19\u0E31\u0E14","\u0E19\u0E31\u0E19\u0E17\u0E19\u0E32\u0E01\u0E32\u0E23","\u0E19\u0E31\u0E1A","\u0E19\u0E31\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E19\u0E31\u0E1A\u0E16\u0E37\u0E2D","\u0E19\u0E31\u0E48\u0E07","\u0E19\u0E31\u0E49\u0E19","\u0E19\u0E32\u0E07","\u0E19\u0E32\u0E07\u0E2A\u0E32\u0E27","\u0E19\u0E32\u0E17\u0E35","\u0E19\u0E32\u0E19","\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25","\u0E19\u0E32\u0E22","\u0E19\u0E32\u0E22\u0E01","\u0E19\u0E32\u0E22\u0E01\u0E2F","\u0E19\u0E32\u0E22\u0E01\u0E40\u0E17\u0E28\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E19\u0E32\u0E22\u0E08\u0E49\u0E32\u0E07","\u0E19\u0E32\u0E22\u0E17\u0E2B\u0E32\u0E23","\u0E19\u0E32\u0E22\u0E2B\u0E19\u0E49\u0E32","\u0E19\u0E33","\u0E19\u0E33\u0E21\u0E32","\u0E19\u0E33\u0E44\u0E1B\u0E2A\u0E39\u0E48","\u0E19\u0E33\u0E44\u0E1B\u0E43\u0E0A\u0E49","\u0E19\u0E34\u0E14\u0E2B\u0E19\u0E48\u0E2D\u0E22","\u0E19\u0E34\u0E15\u0E34\u0E01\u0E23\u0E23\u0E21","\u0E19\u0E34\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E19\u0E34\u0E15\u0E34\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E19\u0E34\u0E15\u0E34\u0E23\u0E31\u0E10","\u0E19\u0E34\u0E17\u0E23\u0E23\u0E28\u0E01\u0E32\u0E23","\u0E19\u0E34\u0E17\u0E32\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E19\u0E34\u0E19\u0E17\u0E32","\u0E19\u0E34\u0E22\u0E21","\u0E19\u0E34\u0E22\u0E32\u0E21","\u0E19\u0E34\u0E2A\u0E31\u0E22","\u0E19\u0E34\u0E2A\u0E34\u0E15","\u0E19\u0E34\u0E48\u0E07","\u0E19\u0E34\u0E48\u0E07\u0E40\u0E09\u0E22","\u0E19\u0E35\u0E49","\u0E19\u0E36\u0E01\u0E16\u0E36\u0E07","\u0E19\u0E42\u0E22\u0E1A\u0E32\u0E22","\u0E19\u0E48\u0E32","\u0E19\u0E48\u0E32\u0E19","\u0E19\u0E48\u0E32\u0E19\u0E19\u0E49\u0E33","\u0E19\u0E48\u0E32\u0E22\u0E01\u0E22\u0E48\u0E2D\u0E07","\u0E19\u0E48\u0E32\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E19\u0E48\u0E32\u0E2D\u0E31\u0E1A\u0E2D\u0E32\u0E22","\u0E19\u0E49\u0E2D\u0E07","\u0E19\u0E49\u0E2D\u0E07\u0E0A\u0E32\u0E22","\u0E19\u0E49\u0E2D\u0E22","\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32","\u0E19\u0E49\u0E2D\u0E22\u0E25\u0E07","\u0E19\u0E49\u0E33","\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21","\u0E19\u0E49\u0E33\u0E1B\u0E23\u0E30\u0E1B\u0E32","\u0E19\u0E49\u0E33\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E19\u0E49\u0E33\u0E1D\u0E19","\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01","\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E49\u0E32","\u0E1A\u0E17","\u0E1A\u0E17\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E1A\u0E17\u0E1A\u0E32\u0E17","\u0E1A\u0E17\u0E25\u0E07\u0E42\u0E17\u0E29","\u0E1A\u0E17\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E1A\u0E19","\u0E1A\u0E23\u0E23\u0E08\u0E38","\u0E1A\u0E23\u0E23\u0E17\u0E31\u0E14\u0E10\u0E32\u0E19","\u0E1A\u0E23\u0E23\u0E1E\u0E1A\u0E38\u0E23\u0E38\u0E29","\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E22","\u0E1A\u0E23\u0E23\u0E25\u0E38\u0E19\u0E34\u0E15\u0E34\u0E20\u0E32\u0E27\u0E30","\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23","\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E1A\u0E23\u0E34\u0E1A\u0E17","\u0E1A\u0E23\u0E34\u0E1A\u0E39\u0E23\u0E13\u0E4C","\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17","\u0E1A\u0E23\u0E34\u0E2A\u0E38\u0E17\u0E18\u0E34\u0E4C","\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E1A\u0E23\u0E34\u0E40\u0E27\u0E13","\u0E1A\u0E23\u0E34\u0E42\u0E20\u0E04","\u0E1A\u0E25\u0E39\u0E17\u0E39\u0E18","\u0E1A\u0E25\u0E47\u0E2D\u0E01","\u0E1A\u0E27\u0E0A","\u0E1A\u0E2D","\u0E1A\u0E2D\u0E01","\u0E1A\u0E2D\u0E01\u0E15\u0E48\u0E2D","\u0E1A\u0E2D\u0E23\u0E4C\u0E14","\u0E1A\u0E2D\u0E25","\u0E1A\u0E2D\u0E2A","\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A\u0E43\u0E0A\u0E49","\u0E1A\u0E31\u0E0D\u0E0A\u0E35","\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E1A\u0E31\u0E15\u0E23","\u0E1A\u0E31\u0E19","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","\u0E1A\u0E31\u0E19\u0E44\u0E14","\u0E1A\u0E31\u0E27","\u0E1A\u0E31\u0E49\u0E07\u0E44\u0E1F","\u0E1A\u0E32\u0E07","\u0E1A\u0E32\u0E07\u0E04\u0E19","\u0E1A\u0E32\u0E07\u0E23\u0E32\u0E22","\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19","\u0E1A\u0E32\u0E07\u0E41\u0E2B\u0E48\u0E07","\u0E1A\u0E32\u0E14\u0E40\u0E08\u0E47\u0E1A","\u0E1A\u0E32\u0E17","\u0E1A\u0E32\u0E17\u0E20\u0E32\u0E04","\u0E1A\u0E34\u0E14\u0E32","\u0E1A\u0E38\u0E01\u0E23\u0E38\u0E01","\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E1A\u0E38\u0E04\u0E25\u0E32\u0E01\u0E23","\u0E1A\u0E38\u0E04\u0E25\u0E34\u0E01\u0E20\u0E32\u0E1E","\u0E1A\u0E38\u0E0D","\u0E1A\u0E38\u0E15\u0E23","\u0E1A\u0E38\u0E1A","\u0E1A\u0E38\u0E1E\u0E01\u0E32\u0E23\u0E35","\u0E1A\u0E38\u0E2B\u0E23\u0E35\u0E48","\u0E1A\u0E48\u0E19","\u0E1A\u0E48\u0E19\u0E27\u0E48\u0E32","\u0E1A\u0E48\u0E2D\u0E22","\u0E1A\u0E48\u0E2D\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E1A\u0E49\u0E32\u0E07","\u0E1A\u0E49\u0E32\u0E19","\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E14\u0E35\u0E48\u0E22\u0E27","\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1A\u0E4A\u0E2D\u0E1A","\u0E1B\u0E01","\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E1B\u0E01\u0E15\u0E34","\u0E1B\u0E01\u0E1B\u0E49\u0E2D\u0E07","\u0E1B\u0E01\u0E41\u0E02\u0E47\u0E07","\u0E1B\u0E0F\u0E34\u0E0D\u0E0D\u0E32","\u0E1B\u0E0F\u0E34\u0E17\u0E34\u0E19","\u0E1B\u0E0F\u0E34\u0E1A\u0E31\u0E15\u0E34","\u0E1B\u0E0F\u0E34\u0E1A\u0E31\u0E15\u0E34\u0E15\u0E19","\u0E1B\u0E0F\u0E34\u0E23\u0E39\u0E1B","\u0E1B\u0E0F\u0E34\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18","\u0E1B\u0E10\u0E21\u0E20\u0E39\u0E21\u0E34","\u0E1B\u0E19","\u0E1B\u0E19\u0E40\u0E1B\u0E37\u0E49\u0E2D\u0E19","\u0E1B\u0E21","\u0E1B\u0E23\u0E19\u0E31\u0E22","\u0E1B\u0E23\u0E30\u0E01\u0E27\u0E14","\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A\u0E01\u0E32\u0E23","\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19\u0E20\u0E31\u0E22","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E23","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E23\u0E31\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E43\u0E0A\u0E49","\u0E1B\u0E23\u0E30\u0E04\u0E2D\u0E07","\u0E1B\u0E23\u0E30\u0E08\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E0A\u0E32\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E1B\u0E35","\u0E1B\u0E23\u0E30\u0E0A\u0E32","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E01\u0E23","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E04\u0E21","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E19","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E32\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E18\u0E34\u0E1B\u0E44\u0E15\u0E22","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E21\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E1B\u0E23\u0E30\u0E13\u0E32\u0E21","\u0E1B\u0E23\u0E30\u0E15\u0E39","\u0E1B\u0E23\u0E30\u0E16\u0E21\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A","\u0E1B\u0E23\u0E30\u0E17\u0E49\u0E27\u0E07","\u0E1B\u0E23\u0E30\u0E18\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E18\u0E32\u0E19\u0E32\u0E18\u0E34\u0E1A\u0E14\u0E35","\u0E1B\u0E23\u0E30\u0E1E\u0E24\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E20\u0E32\u0E2A","\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E17","\u0E1B\u0E23\u0E30\u0E21\u0E38\u0E02","\u0E1B\u0E23\u0E30\u0E22\u0E38\u0E01\u0E15\u0E4C","\u0E1B\u0E23\u0E30\u0E2A\u0E1A","\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14","\u0E1B\u0E23\u0E30\u0E2B\u0E32\u0E23\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E1B\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19","\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28","\u0E1B\u0E23\u0E30\u0E40\u0E1E\u0E13\u0E35","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E1B\u0E23\u0E30\u0E40\u0E21\u0E34\u0E19","\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E04","\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E1B\u0E23\u0E31\u0E0A\u0E0D\u0E32","\u0E1B\u0E23\u0E31\u0E1A","\u0E1B\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E27","\u0E1B\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E38\u0E07","\u0E1B\u0E23\u0E32\u0E01\u0E0F","\u0E1B\u0E23\u0E32\u0E0A\u0E0D\u0E4C","\u0E1B\u0E23\u0E32\u0E1A\u0E1B\u0E23\u0E32\u0E21","\u0E1B\u0E23\u0E32\u0E28\u0E08\u0E32\u0E01","\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32","\u0E1B\u0E25\u0E2D\u0E14\u0E20\u0E31\u0E22","\u0E1B\u0E25\u0E2D\u0E21","\u0E1B\u0E25\u0E32","\u0E1B\u0E25\u0E32\u0E22","\u0E1B\u0E25\u0E39\u0E01","\u0E1B\u0E25\u0E39\u0E01\u0E1B\u0E48\u0E32","\u0E1B\u0E25\u0E39\u0E01\u0E1D\u0E31\u0E07","\u0E1B\u0E25\u0E48\u0E2D\u0E22","\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E21\u0E37\u0E2D","\u0E1B\u0E27\u0E07\u0E0A\u0E19","\u0E1B\u0E2D\u0E01","\u0E1B\u0E2D\u0E14","\u0E1B\u0E31\u0E08\u0E08\u0E31\u0E22","\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E1B\u0E31\u0E14","\u0E1B\u0E31\u0E48\u0E19","\u0E1B\u0E32","\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49","\u0E1B\u0E34\u0E14","\u0E1B\u0E34\u0E14\u0E15\u0E32\u0E22","\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32","\u0E1B\u0E34\u0E14\u0E40\u0E17\u0E2D\u0E21","\u0E1B\u0E34\u0E48\u0E19","\u0E1B\u0E35","\u0E1B\u0E35\u0E01\u0E48\u0E2D\u0E19","\u0E1B\u0E35\u0E07\u0E1A\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1B\u0E35\u0E19","\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48","\u0E1B\u0E38\u0E48\u0E21","\u0E1B\u0E38\u0E4B\u0E22","\u0E1B\u0E39\u0E48\u0E22\u0E48\u0E32","\u0E1B\u0E39\u0E48\u0E22\u0E48\u0E32\u0E15\u0E32\u0E22\u0E32\u0E22","\u0E1B\u0E48\u0E27\u0E22","\u0E1B\u0E48\u0E32","\u0E1B\u0E49\u0E2D\u0E07","\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","\u0E1B\u0E49\u0E2D\u0E21","\u0E1B\u0E49\u0E32\u0E22","\u0E1B\u0E49\u0E32\u0E41\u0E14\u0E07","\u0E1B\u0E4A\u0E2D\u0E1B","\u0E1C\u0E21","\u0E1C\u0E25","\u0E1C\u0E25\u0E01\u0E23\u0E30\u0E17\u0E1A","\u0E1C\u0E25\u0E07\u0E32\u0E19","\u0E1C\u0E25\u0E14\u0E35","\u0E1C\u0E25\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E1C\u0E25\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E1C\u0E25\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E25\u0E1E\u0E25\u0E2D\u0E22\u0E44\u0E14\u0E49","\u0E1C\u0E25\u0E2A\u0E2D\u0E1A","\u0E1C\u0E25\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E1C\u0E25\u0E31\u0E01","\u0E1C\u0E25\u0E31\u0E01\u0E14\u0E31\u0E19","\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E25\u0E40\u0E2A\u0E35\u0E22","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E1C\u0E2A\u0E21\u0E1C\u0E2A\u0E32\u0E19","\u0E1C\u0E31\u0E01","\u0E1C\u0E31\u0E07","\u0E1C\u0E34","\u0E1C\u0E34\u0E14","\u0E1C\u0E34\u0E14\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E1C\u0E34\u0E14\u0E17\u0E32\u0E07","\u0E1C\u0E34\u0E14\u0E17\u0E35\u0E48","\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E1C\u0E35","\u0E1C\u0E39\u0E01","\u0E1C\u0E39\u0E01\u0E02\u0E32\u0E14","\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19","\u0E1C\u0E39\u0E49","\u0E1C\u0E39\u0E49\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E1C\u0E39\u0E49\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E1C\u0E39\u0E49\u0E02\u0E31\u0E1A\u0E02\u0E35\u0E48","\u0E1C\u0E39\u0E49\u0E02\u0E32\u0E22","\u0E1C\u0E39\u0E49\u0E04\u0E19","\u0E1C\u0E39\u0E49\u0E04\u0E49\u0E32","\u0E1C\u0E39\u0E49\u0E0A\u0E19\u0E30","\u0E1C\u0E39\u0E49\u0E0A\u0E32\u0E22","\u0E1C\u0E39\u0E49\u0E0A\u0E35\u0E49\u0E02\u0E32\u0E14","\u0E1C\u0E39\u0E49\u0E0A\u0E48\u0E27\u0E22","\u0E1C\u0E39\u0E49\u0E0B\u0E37\u0E49\u0E2D","\u0E1C\u0E39\u0E49\u0E14\u0E39","\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25","\u0E1C\u0E39\u0E49\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E1C\u0E39\u0E49\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21","\u0E1C\u0E39\u0E49\u0E15\u0E49\u0E2D\u0E07\u0E2B\u0E32","\u0E1C\u0E39\u0E49\u0E17\u0E23\u0E07","\u0E1C\u0E39\u0E49\u0E17\u0E33","\u0E1C\u0E39\u0E49\u0E19\u0E33","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E42\u0E20\u0E04","\u0E1C\u0E39\u0E49\u0E1A\u0E31\u0E0D\u0E0A\u0E32","\u0E1C\u0E39\u0E49\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E1C\u0E39\u0E49\u0E1B\u0E48\u0E27\u0E22","\u0E1C\u0E39\u0E49\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E39\u0E49\u0E1E\u0E39\u0E14","\u0E1C\u0E39\u0E49\u0E21\u0E35\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49","\u0E1C\u0E39\u0E49\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38","\u0E1C\u0E39\u0E49\u0E22\u0E32\u0E01\u0E44\u0E23\u0E49","\u0E1C\u0E39\u0E49\u0E22\u0E37\u0E21","\u0E1C\u0E39\u0E49\u0E23\u0E39\u0E49","\u0E1C\u0E39\u0E49\u0E25\u0E30\u0E40\u0E21\u0E34\u0E14","\u0E1C\u0E39\u0E49\u0E25\u0E35\u0E49\u0E20\u0E31\u0E22","\u0E1C\u0E39\u0E49\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E1C\u0E39\u0E49\u0E2A\u0E37\u0E1A\u0E2A\u0E31\u0E19\u0E14\u0E32\u0E19","\u0E1C\u0E39\u0E49\u0E2B\u0E0D\u0E34\u0E07","\u0E1C\u0E39\u0E49\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E01\u0E32\u0E23","\u0E1C\u0E39\u0E49\u0E2D\u0E37\u0E48\u0E19","\u0E1C\u0E39\u0E49\u0E2D\u0E48\u0E32\u0E19","\u0E1C\u0E39\u0E49\u0E40\u0E0A\u0E48\u0E32","\u0E1C\u0E39\u0E49\u0E40\u0E12\u0E48\u0E32","\u0E1C\u0E39\u0E49\u0E40\u0E22\u0E32\u0E27\u0E4C","\u0E1C\u0E39\u0E49\u0E40\u0E2A\u0E19\u0E2D","\u0E1C\u0E39\u0E49\u0E41\u0E17\u0E19","\u0E1C\u0E39\u0E49\u0E41\u0E17\u0E19\u0E23\u0E32\u0E29\u0E0E\u0E23","\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49","\u0E1C\u0E39\u0E49\u0E43\u0E14","\u0E1C\u0E39\u0E49\u0E43\u0E2B\u0E0D\u0E48","\u0E1C\u0E39\u0E49\u0E43\u0E2B\u0E49","\u0E1C\u0E48\u0E2D\u0E19","\u0E1C\u0E48\u0E2D\u0E19\u0E0A\u0E33\u0E23\u0E30","\u0E1C\u0E48\u0E32\u0E15\u0E31\u0E14","\u0E1C\u0E48\u0E32\u0E19","\u0E1C\u0E48\u0E32\u0E19\u0E23\u0E32\u0E04\u0E32","\u0E1C\u0E49\u0E32","\u0E1C\u0E49\u0E32\u0E02\u0E32\u0E27\u0E21\u0E49\u0E32","\u0E1C\u0E49\u0E32\u0E0B\u0E34\u0E48\u0E19","\u0E1C\u0E49\u0E32\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07","\u0E1C\u0E49\u0E32\u0E44\u0E2B\u0E21","\u0E1D\u0E19","\u0E1D\u0E31\u0E48\u0E07","\u0E1D\u0E32\u0E01","\u0E1D\u0E32\u0E22","\u0E1D\u0E36\u0E01","\u0E1D\u0E36\u0E01\u0E07\u0E32\u0E19","\u0E1D\u0E36\u0E01\u0E1D\u0E19","\u0E1D\u0E36\u0E01\u0E2D\u0E1A\u0E23\u0E21","\u0E1D\u0E37\u0E19\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E1D\u0E38\u0E48\u0E19","\u0E1D\u0E48\u0E32","\u0E1D\u0E48\u0E32\u0E1D\u0E37\u0E19","\u0E1D\u0E48\u0E32\u0E22","\u0E1D\u0E48\u0E32\u0E22\u0E04\u0E49\u0E32\u0E19","\u0E1D\u0E48\u0E32\u0E22\u0E43\u0E19","\u0E1E\u0E07\u0E29\u0E4C","\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19","\u0E1E\u0E1A","\u0E1E\u0E22\u0E32\u0E01\u0E23\u0E13\u0E4C\u0E2D\u0E32\u0E01\u0E32\u0E28","\u0E1E\u0E22\u0E32\u0E19","\u0E1E\u0E22\u0E32\u0E22\u0E32\u0E21","\u0E1E\u0E23\u0E23\u0E04","\u0E1E\u0E23\u0E30","\u0E1E\u0E23\u0E30\u0E04\u0E38\u0E13","\u0E1E\u0E23\u0E30\u0E21\u0E2B\u0E32\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C","\u0E1E\u0E23\u0E30\u0E23\u0E32\u0E0A\u0E27\u0E31\u0E07","\u0E1E\u0E23\u0E30\u0E2A\u0E07\u0E06\u0E4C","\u0E1E\u0E23\u0E30\u0E2D\u0E07\u0E04\u0E4C","\u0E1E\u0E23\u0E32\u0E01","\u0E1E\u0E23\u0E49\u0E2D\u0E21","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E1A","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E17\u0E31\u0E49\u0E07","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E2B\u0E19\u0E49\u0E32","\u0E1E\u0E24\u0E15\u0E34","\u0E1E\u0E24\u0E15\u0E34\u0E01\u0E23\u0E23\u0E21","\u0E1E\u0E24\u0E2B\u0E31\u0E2A\u0E1A\u0E14\u0E35","\u0E1E\u0E25","\u0E1E\u0E25\u0E30","\u0E1E\u0E25\u0E32\u0E14","\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1E\u0E25\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0E1E\u0E27\u0E01","\u0E1E\u0E27\u0E01\u0E1E\u0E49\u0E2D\u0E07","\u0E1E\u0E27\u0E01\u0E40\u0E23\u0E32","\u0E1E\u0E2D","\u0E1E\u0E2D\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1E\u0E2D\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E1E\u0E2D\u0E40\u0E1E\u0E35\u0E22\u0E07","\u0E1E\u0E2D\u0E43\u0E08","\u0E1E\u0E31\u0E01","\u0E1E\u0E31\u0E01\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07","\u0E1E\u0E31\u0E07","\u0E1E\u0E31\u0E12\u0E19\u0E32","\u0E1E\u0E31\u0E19\u0E18\u0E01\u0E23\u0E13\u0E35","\u0E1E\u0E32","\u0E1E\u0E32\u0E14\u0E2B\u0E31\u0E27","\u0E1E\u0E32\u0E27\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E1E\u0E34\u0E08\u0E32\u0E23\u0E13\u0E32","\u0E1E\u0E34\u0E18\u0E35","\u0E1E\u0E34\u0E19\u0E31\u0E22\u0E01\u0E23\u0E23\u0E21","\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32","\u0E1E\u0E34\u0E1E\u0E32\u0E17","\u0E1E\u0E34\u0E1E\u0E34\u0E18\u0E20\u0E31\u0E13\u0E11\u0E4C","\u0E1E\u0E34\u0E21\u0E1E\u0E4C","\u0E1E\u0E34\u0E2A\u0E39\u0E08\u0E19\u0E4C","\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E1E\u0E35\u0E23\u0E30\u0E21\u0E34\u0E14","\u0E1E\u0E35\u0E48","\u0E1E\u0E35\u0E48\u0E0A\u0E32\u0E22","\u0E1E\u0E35\u0E48\u0E19\u0E49\u0E2D\u0E07","\u0E1E\u0E35\u0E48\u0E2A\u0E32\u0E27","\u0E1E\u0E36\u0E07","\u0E1E\u0E36\u0E07\u0E1B\u0E23\u0E30\u0E2A\u0E07\u0E04\u0E4C","\u0E1E\u0E36\u0E48\u0E07","\u0E1E\u0E36\u0E48\u0E07\u0E1E\u0E32","\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48","\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1E\u0E38\u0E17\u0E18\u0E21\u0E32\u0E21\u0E01\u0E30","\u0E1E\u0E38\u0E17\u0E18\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E1E\u0E38\u0E18","\u0E1E\u0E38\u0E48\u0E07","\u0E1E\u0E39\u0E14","\u0E1E\u0E39\u0E14\u0E04\u0E38\u0E22","\u0E1E\u0E39\u0E14\u0E08\u0E32","\u0E1E\u0E39\u0E14\u0E27\u0E48\u0E32","\u0E1E\u0E39\u0E14\u0E41\u0E17\u0E23\u0E01","\u0E1E\u0E48\u0E19","\u0E1E\u0E48\u0E2D","\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32","\u0E1E\u0E48\u0E2D\u0E41\u0E21\u0E48","\u0E1E\u0E49\u0E19","\u0E1F\u0E23\u0E35","\u0E1F\u0E31\u0E07","\u0E1F\u0E31\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E1F\u0E32\u0E2A\u0E0B\u0E34\u0E2A\u0E15\u0E4C","\u0E1F\u0E34\u0E25\u0E4C\u0E21","\u0E1F\u0E38\u0E15\u0E1A\u0E2D\u0E25","\u0E1F\u0E49\u0E2D\u0E07","\u0E1F\u0E49\u0E2D\u0E07\u0E23\u0E49\u0E2D\u0E07","\u0E1F\u0E49\u0E2D\u0E07\u0E28\u0E32\u0E25","\u0E1F\u0E49\u0E2D\u0E07\u0E2B\u0E22\u0E48\u0E32","\u0E1F\u0E49\u0E32","\u0E20\u0E23\u0E23\u0E22\u0E32","\u0E20\u0E31\u0E22","\u0E20\u0E31\u0E22\u0E1E\u0E34\u0E1A\u0E31\u0E15\u0E34","\u0E20\u0E32","\u0E20\u0E32\u0E04","\u0E20\u0E32\u0E04\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E20\u0E32\u0E04\u0E20\u0E39\u0E21\u0E34\u0E43\u0E08","\u0E20\u0E32\u0E04\u0E23\u0E31\u0E10","\u0E20\u0E32\u0E04\u0E2A\u0E19\u0E32\u0E21","\u0E20\u0E32\u0E04\u0E2D\u0E35\u0E2A\u0E32\u0E19","\u0E20\u0E32\u0E04\u0E35","\u0E20\u0E32\u0E04\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E20\u0E32\u0E04\u0E40\u0E2B\u0E19\u0E37\u0E2D","\u0E20\u0E32\u0E04\u0E40\u0E2D\u0E01\u0E0A\u0E19","\u0E20\u0E32\u0E04\u0E43\u0E15\u0E49","\u0E20\u0E32\u0E0A\u0E19\u0E30\u0E14\u0E34\u0E19\u0E40\u0E1C\u0E32","\u0E20\u0E32\u0E1E","\u0E20\u0E32\u0E1E\u0E16\u0E48\u0E32\u0E22","\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21","\u0E20\u0E32\u0E1E\u0E27\u0E32\u0E14","\u0E20\u0E32\u0E22\u0E19\u0E2D\u0E01","\u0E20\u0E32\u0E22\u0E2B\u0E25\u0E31\u0E07","\u0E20\u0E32\u0E22\u0E43\u0E15\u0E49","\u0E20\u0E32\u0E22\u0E43\u0E19","\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08","\u0E20\u0E32\u0E23\u0E30","\u0E20\u0E32\u0E27\u0E30","\u0E20\u0E32\u0E29\u0E32","\u0E20\u0E32\u0E29\u0E32\u0E16\u0E34\u0E48\u0E19","\u0E20\u0E32\u0E29\u0E32\u0E2D\u0E31\u0E07\u0E01\u0E24\u0E29","\u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22","\u0E20\u0E32\u0E29\u0E35","\u0E20\u0E32\u0E29\u0E35\u0E2D\u0E32\u0E01\u0E23","\u0E20\u0E39\u0E21\u0E34","\u0E20\u0E39\u0E21\u0E34\u0E1B\u0E31\u0E0D\u0E0D\u0E32","\u0E20\u0E39\u0E21\u0E34\u0E20\u0E32\u0E04","\u0E20\u0E39\u0E21\u0E34\u0E28\u0E32\u0E2A\u0E15\u0E23\u0E4C","\u0E20\u0E39\u0E21\u0E34\u0E43\u0E08","\u0E20\u0E39\u0E40\u0E02\u0E32","\u0E21\u0E01\u0E23\u0E32\u0E04\u0E21","\u0E21\u0E14","\u0E21\u0E15\u0E34","\u0E21\u0E19\u0E38\u0E29\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E21\u0E19\u0E38\u0E29\u0E22\u0E4C","\u0E21\u0E23\u0E14\u0E01","\u0E21\u0E2B\u0E23\u0E2A\u0E1E","\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E17\u0E22\u0E32\u0E25\u0E31\u0E22","\u0E21\u0E2D\u0E07","\u0E21\u0E2D\u0E07\u0E02\u0E49\u0E32\u0E21","\u0E21\u0E2D\u0E07\u0E27\u0E48\u0E32","\u0E21\u0E2D\u0E07\u0E40\u0E2B\u0E47\u0E19","\u0E21\u0E2D\u0E07\u0E42\u0E25\u0E01","\u0E21\u0E2D\u0E1A","\u0E21\u0E2D\u0E1A\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E21\u0E2D\u0E1A\u0E43\u0E2B\u0E49","\u0E21\u0E2D\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E44\u0E0B\u0E04\u0E4C","\u0E21\u0E31\u0E01","\u0E21\u0E31\u0E18\u0E22\u0E21\u0E28\u0E36\u0E01\u0E29\u0E32\u0E15\u0E2D\u0E19\u0E15\u0E49\u0E19","\u0E21\u0E31\u0E19","\u0E21\u0E31\u0E48\u0E19\u0E04\u0E07","\u0E21\u0E31\u0E48\u0E27","\u0E21\u0E31\u0E49\u0E07","\u0E21\u0E32","\u0E21\u0E32\u0E01","\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32","\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19","\u0E21\u0E32\u0E08\u0E32\u0E01","\u0E21\u0E32\u0E15\u0E23","\u0E21\u0E32\u0E15\u0E23\u0E01\u0E32\u0E23","\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19","\u0E21\u0E32\u0E15\u0E23\u0E32","\u0E21\u0E32\u0E16\u0E36\u0E07","\u0E21\u0E32\u0E22\u0E14\u0E4C","\u0E21\u0E32\u0E23\u0E14\u0E32","\u0E21\u0E32\u0E23\u0E22\u0E32\u0E17","\u0E21\u0E32\u0E40\u0E25\u0E40\u0E0B\u0E35\u0E22","\u0E21\u0E32\u0E42\u0E14\u0E22\u0E15\u0E25\u0E2D\u0E14","\u0E21\u0E34","\u0E21\u0E34\u0E09\u0E30\u0E19\u0E31\u0E49\u0E19","\u0E21\u0E34\u0E15\u0E23","\u0E21\u0E34\u0E15\u0E23\u0E20\u0E32\u0E1E","\u0E21\u0E34\u0E15\u0E34","\u0E21\u0E34\u0E16\u0E38\u0E19\u0E32\u0E22\u0E19","\u0E21\u0E34\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E21\u0E35","\u0E21\u0E35\u0E04\u0E14\u0E35","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E34\u0E14","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22","\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D","\u0E21\u0E35\u0E14","\u0E21\u0E35\u0E19\u0E32\u0E04\u0E21","\u0E21\u0E35\u0E1A\u0E17\u0E1A\u0E32\u0E17","\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E20\u0E32\u0E1E","\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E21\u0E35\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E21\u0E35\u0E1C\u0E25","\u0E21\u0E35\u0E21","\u0E21\u0E35\u0E21\u0E39\u0E25","\u0E21\u0E35\u0E23\u0E30\u0E1A\u0E1A","\u0E21\u0E35\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E21\u0E35\u0E25\u0E39\u0E01","\u0E21\u0E35\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E21\u0E35\u0E27\u0E34\u0E19\u0E31\u0E22","\u0E21\u0E35\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E28\u0E23\u0E35","\u0E21\u0E35\u0E2A\u0E48\u0E27\u0E19","\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38","\u0E21\u0E35\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E21\u0E35\u0E2D\u0E34\u0E17\u0E18\u0E34\u0E1E\u0E25","\u0E21\u0E35\u0E40\u0E07\u0E34\u0E19","\u0E21\u0E35\u0E40\u0E14\u0E35\u0E22","\u0E21\u0E35\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E21\u0E35\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E21\u0E35\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E21\u0E35\u0E41\u0E1A\u0E1A\u0E41\u0E1C\u0E19","\u0E21\u0E35\u0E42\u0E17\u0E29","\u0E21\u0E35\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E21\u0E37\u0E2D","\u0E21\u0E37\u0E2D\u0E2A\u0E2D\u0E07","\u0E21\u0E38\u0E21","\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07","\u0E21\u0E38\u0E48\u0E07","\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32","\u0E21\u0E49\u0E32","\u0E21\u0E49\u0E32\u0E19\u0E31\u0E48\u0E07","\u0E22\u0E01","\u0E22\u0E01\u0E15\u0E31\u0E27","\u0E22\u0E01\u0E21\u0E37\u0E2D","\u0E22\u0E01\u0E22\u0E48\u0E2D\u0E07","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01","\u0E22\u0E2D\u0E14","\u0E22\u0E2D\u0E21","\u0E22\u0E2D\u0E21\u0E04\u0E27\u0E32\u0E21","\u0E22\u0E2D\u0E21\u0E23\u0E31\u0E1A","\u0E22\u0E30","\u0E22\u0E31\u0E01\u0E22\u0E2D\u0E01","\u0E22\u0E31\u0E07","\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19","\u0E22\u0E31\u0E07\u0E04\u0E07","\u0E22\u0E31\u0E07\u0E0A\u0E35\u0E1E","\u0E22\u0E31\u0E07\u0E21\u0E35","\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E22\u0E31\u0E07\u0E44\u0E07","\u0E22\u0E31\u0E48\u0E07\u0E22\u0E37\u0E19","\u0E22\u0E32\u0E01","\u0E22\u0E32\u0E01\u0E08\u0E19","\u0E22\u0E32\u0E01\u0E44\u0E23\u0E49","\u0E22\u0E32\u0E19\u0E22\u0E19\u0E15\u0E4C","\u0E22\u0E32\u0E21","\u0E22\u0E32\u0E22","\u0E22\u0E32\u0E22\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E22\u0E32\u0E27","\u0E22\u0E32\u0E41\u0E1C\u0E19\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","\u0E22\u0E34\u0E19\u0E22\u0E2D\u0E21","\u0E22\u0E34\u0E48\u0E07","\u0E22\u0E36\u0E14","\u0E22\u0E36\u0E14\u0E16\u0E37\u0E2D","\u0E22\u0E37\u0E19","\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19","\u0E22\u0E37\u0E21","\u0E22\u0E37\u0E48\u0E19","\u0E22\u0E37\u0E48\u0E19\u0E04\u0E33\u0E02\u0E2D","\u0E22\u0E38\u0E04","\u0E22\u0E38\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E22\u0E38\u0E1A","\u0E22\u0E38\u0E1A\u0E2A\u0E20\u0E32","\u0E22\u0E38\u0E48\u0E07","\u0E22\u0E39","\u0E22\u0E42\u0E2A\u0E18\u0E23","\u0E22\u0E48\u0E2D","\u0E22\u0E48\u0E2D\u0E22","\u0E22\u0E48\u0E32","\u0E22\u0E48\u0E32\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E15\u0E25\u0E32\u0E14","\u0E22\u0E49\u0E2D\u0E19","\u0E22\u0E49\u0E32\u0E22","\u0E22\u0E49\u0E32\u0E22\u0E2D\u0E2D\u0E01","\u0E22\u0E49\u0E33","\u0E23\u0E13\u0E23\u0E07\u0E04\u0E4C","\u0E23\u0E14\u0E19\u0E49\u0E33\u0E14\u0E33\u0E2B\u0E31\u0E27","\u0E23\u0E16","\u0E23\u0E16\u0E08\u0E31\u0E01\u0E23\u0E22\u0E32\u0E19\u0E22\u0E19\u0E15\u0E4C","\u0E23\u0E16\u0E15\u0E34\u0E14","\u0E23\u0E16\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25","\u0E23\u0E16\u0E22\u0E19\u0E15\u0E4C","\u0E23\u0E16\u0E2A\u0E2D\u0E07\u0E41\u0E16\u0E27","\u0E23\u0E16\u0E42\u0E14\u0E22\u0E2A\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E32\u0E07","\u0E23\u0E27\u0E14\u0E40\u0E23\u0E47\u0E27","\u0E23\u0E27\u0E1A\u0E23\u0E27\u0E21","\u0E23\u0E27\u0E21","\u0E23\u0E27\u0E21\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27","\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27\u0E01\u0E31\u0E19","\u0E23\u0E27\u0E21\u0E16\u0E36\u0E07","\u0E23\u0E27\u0E21\u0E17\u0E31\u0E49\u0E07","\u0E23\u0E27\u0E21\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E23\u0E2A\u0E0A\u0E32\u0E15\u0E34","\u0E23\u0E2B\u0E31\u0E2A","\u0E23\u0E2D","\u0E23\u0E2D\u0E07","\u0E23\u0E2D\u0E07\u0E17\u0E23\u0E07","\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32","\u0E23\u0E2D\u0E1A","\u0E23\u0E2D\u0E1A\u0E14\u0E49\u0E32\u0E19","\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E23\u0E2D\u0E22","\u0E23\u0E2D\u0E22\u0E23\u0E49\u0E32\u0E27","\u0E23\u0E30\u0E14\u0E21\u0E17\u0E38\u0E19","\u0E23\u0E30\u0E14\u0E31\u0E1A","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E0A\u0E31\u0E49\u0E19","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E0A\u0E32\u0E15\u0E34","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E42\u0E25\u0E01","\u0E23\u0E30\u0E1A\u0E1A","\u0E23\u0E30\u0E1A\u0E2D\u0E1A","\u0E23\u0E30\u0E1A\u0E32\u0E22","\u0E23\u0E30\u0E1A\u0E38","\u0E23\u0E30\u0E1A\u0E38\u0E0A\u0E37\u0E48\u0E2D","\u0E23\u0E30\u0E21\u0E31\u0E14\u0E23\u0E30\u0E27\u0E31\u0E07","\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32","\u0E23\u0E30\u0E27\u0E31\u0E07","\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E23\u0E31\u0E01","\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E42\u0E23\u0E04","\u0E23\u0E31\u0E01\u0E29\u0E4C","\u0E23\u0E31\u0E07\u0E40\u0E01\u0E35\u0E22\u0E08","\u0E23\u0E31\u0E07\u0E41\u0E01","\u0E23\u0E31\u0E0A\u0E01\u0E32\u0E25","\u0E23\u0E31\u0E10","\u0E23\u0E31\u0E10\u0E18\u0E23\u0E23\u0E21\u0E19\u0E39\u0E0D","\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25","\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25\u0E1C\u0E2A\u0E21","\u0E23\u0E31\u0E10\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E23\u0E31\u0E10\u0E2A\u0E20\u0E32","\u0E23\u0E31\u0E10\u0E40\u0E14\u0E35\u0E48\u0E22\u0E27","\u0E23\u0E31\u0E15\u0E19\u0E42\u0E01\u0E2A\u0E34\u0E19\u0E17\u0E23\u0E4C","\u0E23\u0E31\u0E15\u0E19\u0E4C","\u0E23\u0E31\u0E1A","\u0E23\u0E31\u0E1A\u0E04\u0E37\u0E19","\u0E23\u0E31\u0E1A\u0E07\u0E32\u0E19","\u0E23\u0E31\u0E1A\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14","\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A","\u0E23\u0E31\u0E1A\u0E1F\u0E31\u0E07","\u0E23\u0E31\u0E1A\u0E20\u0E32\u0E23\u0E30","\u0E23\u0E31\u0E1A\u0E21\u0E23\u0E14\u0E01","\u0E23\u0E31\u0E1A\u0E21\u0E37\u0E2D","\u0E23\u0E31\u0E1A\u0E23\u0E2D\u0E07","\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25","\u0E23\u0E31\u0E1A\u0E2A\u0E32\u0E23\u0E20\u0E32\u0E1E","\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19","\u0E23\u0E31\u0E1A\u0E40\u0E0A\u0E34\u0E0D","\u0E23\u0E31\u0E1A\u0E40\u0E2B\u0E21\u0E32","\u0E23\u0E31\u0E1A\u0E42\u0E17\u0E29","\u0E23\u0E31\u0E1A\u0E44\u0E14\u0E49","\u0E23\u0E31\u0E2A","\u0E23\u0E31\u0E2A\u0E40\u0E0B\u0E35\u0E22","\u0E23\u0E31\u0E48\u0E27\u0E44\u0E2B\u0E25","\u0E23\u0E31\u0E49\u0E27","\u0E23\u0E32\u0E01","\u0E23\u0E32\u0E01\u0E10\u0E32\u0E19","\u0E23\u0E32\u0E04\u0E32","\u0E23\u0E32\u0E04\u0E32\u0E15\u0E01","\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25","\u0E23\u0E32\u0E0A","\u0E23\u0E32\u0E0A\u0E01\u0E32\u0E23","\u0E23\u0E32\u0E0A\u0E01\u0E34\u0E08\u0E08\u0E32\u0E19\u0E38\u0E40\u0E1A\u0E01\u0E29\u0E32","\u0E23\u0E32\u0E0A\u0E1E\u0E34\u0E18\u0E35","\u0E23\u0E32\u0E0A\u0E2D\u0E32\u0E13\u0E32\u0E08\u0E31\u0E01\u0E23","\u0E23\u0E32\u0E22","\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23","\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19","\u0E23\u0E32\u0E22\u0E08\u0E48\u0E32\u0E22","\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D","\u0E23\u0E32\u0E22\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E23\u0E32\u0E22\u0E1B\u0E35","\u0E23\u0E32\u0E22\u0E23\u0E31\u0E1A","\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49","\u0E23\u0E32\u0E27","\u0E23\u0E33","\u0E23\u0E34","\u0E23\u0E34\u0E1A\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C\u0E2A\u0E34\u0E19","\u0E23\u0E34\u0E21","\u0E23\u0E34\u0E21\u0E15\u0E25\u0E34\u0E48\u0E07","\u0E23\u0E34\u0E21\u0E16\u0E19\u0E19","\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33","\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33","\u0E23\u0E35\u0E1A","\u0E23\u0E35\u0E1A\u0E14\u0E48\u0E27\u0E19","\u0E23\u0E35\u0E22\u0E4C\u0E1A\u0E19","\u0E23\u0E35\u0E27\u0E34\u0E27","\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A","\u0E23\u0E35\u0E44\u0E0B\u0E40\u0E04\u0E34\u0E25","\u0E23\u0E37\u0E49\u0E2D","\u0E23\u0E38\u0E01\u0E25\u0E49\u0E33","\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07","\u0E23\u0E38\u0E21","\u0E23\u0E38\u0E48\u0E19","\u0E23\u0E38\u0E48\u0E19\u0E1E\u0E35\u0E48","\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48","\u0E23\u0E39","\u0E23\u0E39\u0E1B","\u0E23\u0E39\u0E1B\u0E18\u0E23\u0E23\u0E21","\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A","\u0E23\u0E39\u0E49","\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01","\u0E23\u0E39\u0E49\u0E21\u0E32\u0E01","\u0E23\u0E39\u0E49\u0E2A\u0E33\u0E19\u0E36\u0E01","\u0E23\u0E39\u0E49\u0E2A\u0E36\u0E01","\u0E23\u0E39\u0E49\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E23\u0E48\u0E27\u0E21","\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E19","\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E1A","\u0E23\u0E48\u0E27\u0E21\u0E07\u0E32\u0E19","\u0E23\u0E48\u0E27\u0E21\u0E21\u0E37\u0E2D","\u0E23\u0E48\u0E27\u0E21\u0E2A\u0E21\u0E31\u0E22","\u0E23\u0E48\u0E27\u0E21\u0E41\u0E23\u0E07\u0E23\u0E48\u0E27\u0E21\u0E43\u0E08","\u0E23\u0E48\u0E27\u0E21\u0E43\u0E19","\u0E23\u0E48\u0E32\u0E07","\u0E23\u0E48\u0E32\u0E07\u0E01\u0E32\u0E22","\u0E23\u0E48\u0E33\u0E23\u0E27\u0E22\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E23\u0E49\u0E2D\u0E07","\u0E23\u0E49\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E02\u0E4C","\u0E23\u0E49\u0E2D\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E23\u0E49\u0E2D\u0E07\u0E44\u0E2B\u0E49","\u0E23\u0E49\u0E2D\u0E19","\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30","\u0E23\u0E49\u0E32\u0E19","\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32","\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E23\u0E49\u0E32\u0E22","\u0E23\u0E49\u0E32\u0E22\u0E41\u0E23\u0E07","\u0E23\u0E49\u0E32\u0E27","\u0E24\u0E14\u0E39\u0E1D\u0E19","\u0E25\u0E07","\u0E25\u0E07\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D","\u0E25\u0E07\u0E17\u0E38\u0E19","\u0E25\u0E07\u0E19\u0E32\u0E21","\u0E25\u0E07\u0E21\u0E15\u0E34","\u0E25\u0E07\u0E21\u0E37\u0E2D","\u0E25\u0E07\u0E21\u0E37\u0E2D\u0E17\u0E33","\u0E25\u0E07\u0E25\u0E32\u0E22\u0E21\u0E37\u0E2D\u0E0A\u0E37\u0E48\u0E2D","\u0E25\u0E07\u0E41\u0E02\u0E01","\u0E25\u0E07\u0E42\u0E17\u0E29","\u0E25\u0E14","\u0E25\u0E14\u0E23\u0E32\u0E04\u0E32","\u0E25\u0E14\u0E25\u0E07","\u0E25\u0E1A","\u0E25\u0E1A\u0E17\u0E34\u0E49\u0E07","\u0E25\u0E1A\u0E25\u0E49\u0E32\u0E07","\u0E25\u0E27\u0E07","\u0E25\u0E2D\u0E01","\u0E25\u0E2D\u0E07","\u0E25\u0E2D\u0E07\u0E02\u0E2D\u0E07","\u0E25\u0E2D\u0E07\u0E14\u0E39","\u0E25\u0E2D\u0E22","\u0E25\u0E2D\u0E22\u0E01\u0E23\u0E30\u0E17\u0E07","\u0E25\u0E2D\u0E22\u0E2B\u0E19\u0E49\u0E32","\u0E25\u0E30","\u0E25\u0E30\u0E04\u0E23","\u0E25\u0E30\u0E04\u0E23\u0E43\u0E19","\u0E25\u0E30\u0E17\u0E34\u0E49\u0E07","\u0E25\u0E30\u0E2D\u0E2D\u0E07\u0E1D\u0E19","\u0E25\u0E30\u0E40\u0E21\u0E34\u0E14","\u0E25\u0E30\u0E40\u0E25\u0E22","\u0E25\u0E30\u0E40\u0E27\u0E49\u0E19","\u0E25\u0E31\u0E01\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E25\u0E31\u0E01\u0E29\u0E13\u0E30","\u0E25\u0E31\u0E07\u0E40\u0E25","\u0E25\u0E31\u0E17\u0E18\u0E34","\u0E25\u0E31\u0E1A","\u0E25\u0E31\u0E1A\u0E41\u0E25","\u0E25\u0E32\u0E07\u0E2A\u0E32\u0E14","\u0E25\u0E32\u0E19","\u0E25\u0E32\u0E19\u0E08\u0E2D\u0E14\u0E23\u0E16","\u0E25\u0E32\u0E21","\u0E25\u0E32\u0E22","\u0E25\u0E32\u0E27","\u0E25\u0E32\u0E2D\u0E2D\u0E01","\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E25\u0E33\u0E15\u0E49\u0E19","\u0E25\u0E33\u0E1A\u0E32\u0E01","\u0E25\u0E34\u0E07\u0E01\u0E4C","\u0E25\u0E35","\u0E25\u0E37\u0E21","\u0E25\u0E38\u0E07","\u0E25\u0E38\u0E07\u0E2A\u0E21\u0E32\u0E19","\u0E25\u0E39\u0E01","\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32","\u0E25\u0E39\u0E01\u0E08\u0E49\u0E32\u0E07","\u0E25\u0E39\u0E01\u0E0A\u0E32\u0E22","\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25","\u0E25\u0E39\u0E01\u0E28\u0E34\u0E29\u0E22\u0E4C","\u0E25\u0E39\u0E01\u0E2A\u0E32\u0E27","\u0E25\u0E39\u0E01\u0E2B\u0E25\u0E32\u0E19","\u0E25\u0E47\u0E2D\u0E01","\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E25\u0E48\u0E27\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E25\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32","\u0E25\u0E48\u0E32\u0E0A\u0E49\u0E32","\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14","\u0E25\u0E49\u0E19","\u0E25\u0E49\u0E21","\u0E25\u0E49\u0E27\u0E19","\u0E25\u0E49\u0E2D\u0E40\u0E25\u0E35\u0E22\u0E19","\u0E25\u0E49\u0E32","\u0E25\u0E49\u0E32\u0E07","\u0E25\u0E49\u0E32\u0E07\u0E08\u0E32\u0E19","\u0E25\u0E49\u0E32\u0E19","\u0E25\u0E49\u0E32\u0E2A\u0E21\u0E31\u0E22","\u0E27\u0E07","\u0E27\u0E07\u0E43\u0E19","\u0E27\u0E08\u0E30","\u0E27\u0E2B\u0E32","\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E27\u0E31\u0E14","\u0E27\u0E31\u0E15\u0E16\u0E38","\u0E27\u0E31\u0E19","\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48","\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49","\u0E27\u0E31\u0E19\u0E1E\u0E23\u0E30","\u0E27\u0E31\u0E19\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E27\u0E31\u0E19\u0E2B\u0E22\u0E38\u0E14","\u0E27\u0E31\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E27\u0E31\u0E19\u0E40\u0E01\u0E34\u0E14","\u0E27\u0E31\u0E22","\u0E27\u0E31\u0E22\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E27\u0E31\u0E22\u0E23\u0E38\u0E48\u0E19","\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01","\u0E27\u0E31\u0E22\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E27\u0E31\u0E2A\u0E14\u0E38","\u0E27\u0E32\u0E07","\u0E27\u0E32\u0E07\u0E22\u0E32\u0E1E\u0E34\u0E29","\u0E27\u0E32\u0E07\u0E41\u0E1C\u0E19","\u0E27\u0E32\u0E08\u0E32","\u0E27\u0E32\u0E14","\u0E27\u0E32\u0E14\u0E20\u0E32\u0E1E","\u0E27\u0E32\u0E22","\u0E27\u0E32\u0E23\u0E30","\u0E27\u0E34\u0E01\u0E24\u0E15","\u0E27\u0E34\u0E01\u0E34","\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E27\u0E34\u0E08\u0E32\u0E23\u0E13\u0E0D\u0E32\u0E13","\u0E27\u0E34\u0E08\u0E32\u0E23\u0E13\u0E4C","\u0E27\u0E34\u0E0A\u0E32","\u0E27\u0E34\u0E0A\u0E32\u0E01\u0E32\u0E23","\u0E27\u0E34\u0E0A\u0E32\u0E0A\u0E35\u0E1E","\u0E27\u0E34\u0E14\u0E35\u0E42\u0E2D","\u0E27\u0E34\u0E16\u0E35","\u0E27\u0E34\u0E16\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E27\u0E34\u0E16\u0E35\u0E1B\u0E23\u0E30\u0E0A\u0E32","\u0E27\u0E34\u0E17\u0E22\u0E32\u0E19\u0E34\u0E1E\u0E19\u0E18\u0E4C","\u0E27\u0E34\u0E17\u0E22\u0E32\u0E28\u0E32\u0E2A\u0E15\u0E23\u0E4C","\u0E27\u0E34\u0E18\u0E35","\u0E27\u0E34\u0E18\u0E35\u0E01\u0E32\u0E23","\u0E27\u0E34\u0E18\u0E35\u0E17\u0E33","\u0E27\u0E34\u0E18\u0E35\u0E43\u0E0A\u0E49","\u0E27\u0E34\u0E19\u0E31\u0E22","\u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22","\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C","\u0E27\u0E34\u0E48\u0E07","\u0E27\u0E34\u0E48\u0E07\u0E23\u0E32\u0E27","\u0E27\u0E34\u0E48\u0E07\u0E2B\u0E19\u0E35","\u0E27\u0E38\u0E48\u0E19\u0E27\u0E32\u0E22","\u0E27\u0E48\u0E32","\u0E27\u0E48\u0E32\u0E01\u0E32\u0E23","\u0E27\u0E48\u0E32\u0E07","\u0E27\u0E48\u0E32\u0E14\u0E49\u0E27\u0E22","\u0E27\u0E48\u0E32\u0E17\u0E35\u0E48","\u0E27\u0E48\u0E32\u0E22\u0E19\u0E49\u0E33","\u0E28\u0E23\u0E31\u0E17\u0E18\u0E32","\u0E28\u0E23\u0E35","\u0E28\u0E23\u0E35\u0E2A\u0E33\u0E42\u0E23\u0E07","\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C","\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E28\u0E23\u0E35","\u0E28\u0E31\u0E01\u0E22\u0E20\u0E32\u0E1E","\u0E28\u0E32\u0E25","\u0E28\u0E32\u0E25\u0E0E\u0E35\u0E01\u0E32","\u0E28\u0E32\u0E25\u0E17\u0E2B\u0E32\u0E23","\u0E28\u0E32\u0E25\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E28\u0E32\u0E25\u0E32","\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07","\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E28\u0E32\u0E2A\u0E19\u0E39\u0E1B\u0E16\u0E31\u0E21\u0E20\u0E01","\u0E28\u0E34\u0E25\u0E1B\u0E30","\u0E28\u0E34\u0E25\u0E1B\u0E34\u0E19","\u0E28\u0E34\u0E25\u0E32","\u0E28\u0E35\u0E25\u0E18\u0E23\u0E23\u0E21","\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E28\u0E38\u0E01\u0E23\u0E4C","\u0E28\u0E39\u0E19\u0E22\u0E4C","\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E23\u0E27\u0E21","\u0E2A\u0E01\u0E1B\u0E23\u0E01","\u0E2A\u0E01\u0E38\u0E25","\u0E2A\u0E04\u0E1A","\u0E2A\u0E07\u0E01\u0E23\u0E32\u0E19\u0E15\u0E4C","\u0E2A\u0E07\u0E04\u0E23\u0E32\u0E21","\u0E2A\u0E07\u0E06\u0E4C","\u0E2A\u0E07\u0E1A","\u0E2A\u0E07\u0E1A\u0E2A\u0E38\u0E02","\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E2A\u0E14","\u0E2A\u0E14\u0E43\u0E2A","\u0E2A\u0E15\u0E23\u0E35","\u0E2A\u0E15\u0E34\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E2A\u0E15\u0E34\u0E4A\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E2A\u0E16\u0E32\u0E19","\u0E2A\u0E16\u0E32\u0E19\u0E01\u0E07\u0E2A\u0E38\u0E25","\u0E2A\u0E16\u0E32\u0E19\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48","\u0E2A\u0E16\u0E32\u0E19\u0E20\u0E32\u0E1E","\u0E2A\u0E16\u0E32\u0E19\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E2A\u0E16\u0E32\u0E19\u0E30","\u0E2A\u0E16\u0E32\u0E19\u0E35\u0E15\u0E33\u0E23\u0E27\u0E08","\u0E2A\u0E16\u0E32\u0E1A\u0E31\u0E19","\u0E2A\u0E16\u0E32\u0E1B\u0E31\u0E15\u0E22\u0E01\u0E23\u0E23\u0E21","\u0E2A\u0E19\u0E18\u0E34\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2A\u0E19\u0E2D\u0E07","\u0E2A\u0E19\u0E31\u0E1A\u0E2A\u0E19\u0E38\u0E19","\u0E2A\u0E19\u0E32\u0E21","\u0E2A\u0E19\u0E34\u0E17","\u0E2A\u0E19\u0E38\u0E01","\u0E2A\u0E19\u0E43\u0E08","\u0E2A\u0E20\u0E32","\u0E2A\u0E20\u0E32\u0E1E","\u0E2A\u0E20\u0E32\u0E1E\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E2A\u0E20\u0E32\u0E27\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2A\u0E21","\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E2A\u0E21\u0E14\u0E38\u0E25","\u0E2A\u0E21\u0E17\u0E1A","\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C","\u0E2A\u0E21\u0E21\u0E38\u0E15\u0E34","\u0E2A\u0E21\u0E23\u0E2A","\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E07\u0E32\u0E19","\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E43\u0E08","\u0E2A\u0E21\u0E31\u0E0A\u0E0A\u0E32","\u0E2A\u0E21\u0E31\u0E22","\u0E2A\u0E21\u0E31\u0E22\u0E01\u0E48\u0E2D\u0E19","\u0E2A\u0E21\u0E32\u0E04\u0E21","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E27\u0E38\u0E12\u0E34\u0E2A\u0E20\u0E32","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E2A\u0E20\u0E32","\u0E2A\u0E21\u0E32\u0E23\u0E4C\u0E15","\u0E2A\u0E21\u0E38\u0E14","\u0E2A\u0E21\u0E38\u0E19\u0E44\u0E1E\u0E23","\u0E2A\u0E21\u0E40\u0E14\u0E47\u0E08","\u0E2A\u0E21\u0E40\u0E2B\u0E15\u0E38\u0E2A\u0E21\u0E1C\u0E25","\u0E2A\u0E21\u0E43\u0E19","\u0E2A\u0E23\u0E38\u0E1B","\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1A\u0E49\u0E32\u0E19","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2A\u0E23\u0E23\u0E04\u0E4C","\u0E2A\u0E25\u0E31\u0E1A","\u0E2A\u0E25\u0E32\u0E01","\u0E2A\u0E25\u0E34\u0E1B","\u0E2A\u0E27","\u0E2A\u0E27\u0E19","\u0E2A\u0E27\u0E19\u0E2A\u0E31\u0E15\u0E27\u0E4C","\u0E2A\u0E27\u0E21","\u0E2A\u0E27\u0E22","\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E34\u0E01\u0E32\u0E23","\u0E2A\u0E27\u0E35\u0E40\u0E14\u0E19","\u0E2A\u0E27\u0E48\u0E32\u0E07","\u0E2A\u0E2A","\u0E2A\u0E2B\u0E18\u0E23\u0E23\u0E21","\u0E2A\u0E2B\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E32\u0E15\u0E34","\u0E2A\u0E2B\u0E1E\u0E31\u0E19\u0E18\u0E23\u0E31\u0E10","\u0E2A\u0E2B\u0E23\u0E31\u0E10\u0E2D\u0E40\u0E21\u0E23\u0E34\u0E01\u0E32","\u0E2A\u0E2B\u0E23\u0E32\u0E0A\u0E2D\u0E32\u0E13\u0E32\u0E08\u0E31\u0E01\u0E23","\u0E2A\u0E2D\u0E07","\u0E2A\u0E2D\u0E14\u0E04\u0E25\u0E49\u0E2D\u0E07","\u0E2A\u0E2D\u0E19","\u0E2A\u0E2D\u0E1A","\u0E2A\u0E2D\u0E1A\u0E16\u0E32\u0E21","\u0E2A\u0E2D\u0E1A\u0E1C\u0E48\u0E32\u0E19","\u0E2A\u0E30\u0E14\u0E27\u0E01","\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19","\u0E2A\u0E30\u0E1E\u0E32\u0E19","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E25\u0E2D\u0E22","\u0E2A\u0E30\u0E2A\u0E21","\u0E2A\u0E31\u0E01\u0E01\u0E32\u0E23\u0E30","\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48","\u0E2A\u0E31\u0E07\u0E04\u0E21","\u0E2A\u0E31\u0E07\u0E04\u0E2B\u0E27\u0E31\u0E15\u0E16\u0E38","\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15","\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15\u0E27\u0E48\u0E32","\u0E2A\u0E31\u0E0D\u0E0A\u0E32\u0E15\u0E34","\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E44\u0E1F","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E40\u0E0A\u0E48\u0E32","\u0E2A\u0E31\u0E0D\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C","\u0E2A\u0E31\u0E19\u0E15\u0E34","\u0E2A\u0E31\u0E19\u0E15\u0E34\u0E20\u0E32\u0E1E","\u0E2A\u0E31\u0E19\u0E15\u0E34\u0E2A\u0E38\u0E02","\u0E2A\u0E31\u0E1A\u0E2A\u0E19","\u0E2A\u0E31\u0E1B","\u0E2A\u0E31\u0E1B\u0E14\u0E32\u0E2B\u0E4C","\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E2A\u0E31\u0E21\u0E20\u0E32\u0E29\u0E13\u0E4C","\u0E2A\u0E31\u0E21\u0E24\u0E17\u0E18\u0E34\u0E4C","\u0E2A\u0E31\u0E48\u0E07","\u0E2A\u0E31\u0E48\u0E07\u0E01\u0E32\u0E23","\u0E2A\u0E31\u0E48\u0E07\u0E07\u0E32\u0E19","\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D","\u0E2A\u0E31\u0E48\u0E07\u0E2A\u0E21","\u0E2A\u0E31\u0E48\u0E07\u0E2B\u0E49\u0E32\u0E21","\u0E2A\u0E31\u0E49\u0E19","\u0E2A\u0E32\u0E01\u0E25","\u0E2A\u0E32\u0E18\u0E32\u0E23\u0E13\u0E2A\u0E38\u0E02","\u0E2A\u0E32\u0E18\u0E32\u0E23\u0E13\u0E30","\u0E2A\u0E32\u0E21","\u0E2A\u0E32\u0E21\u0E31\u0E04\u0E04\u0E35","\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16","\u0E2A\u0E32\u0E21\u0E35","\u0E2A\u0E32\u0E21\u0E35\u0E20\u0E23\u0E23\u0E22\u0E32","\u0E2A\u0E32\u0E22","\u0E2A\u0E32\u0E22\u0E14\u0E48\u0E27\u0E19","\u0E2A\u0E32\u0E23\u0E17","\u0E2A\u0E32\u0E23\u0E1A\u0E31\u0E0D","\u0E2A\u0E32\u0E23\u0E30","\u0E2A\u0E32\u0E40\u0E2B\u0E15\u0E38","\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E2A\u0E33\u0E19\u0E27\u0E19","\u0E2A\u0E33\u0E19\u0E31\u0E01\u0E02\u0E48\u0E32\u0E27","\u0E2A\u0E33\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19","\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E2A\u0E33\u0E23\u0E2D\u0E07","\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A","\u0E2A\u0E33\u0E40\u0E19\u0E32","\u0E2A\u0E33\u0E40\u0E19\u0E35\u0E22\u0E07","\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08","\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08\u0E23\u0E39\u0E1B","\u0E2A\u0E34\u0E07\u0E04\u0E42\u0E1B\u0E23\u0E4C","\u0E2A\u0E34\u0E17\u0E18\u0E34","\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E21\u0E19\u0E38\u0E29\u0E22\u0E0A\u0E19","\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32","\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32","\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E2A\u0E34\u0E19\u0E2A\u0E21\u0E23\u0E2A","\u0E2A\u0E34\u0E19\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27","\u0E2A\u0E34\u0E1A","\u0E2A\u0E34\u0E23\u0E34\u0E01\u0E34\u0E15\u0E34\u0E4C","\u0E2A\u0E34\u0E48\u0E07","\u0E2A\u0E34\u0E48\u0E07\u0E02\u0E2D\u0E07","\u0E2A\u0E34\u0E48\u0E07\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E2A\u0E34\u0E48\u0E07\u0E40\u0E2A\u0E1E\u0E15\u0E34\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21","\u0E2A\u0E34\u0E48\u0E07\u0E43\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E2A\u0E34\u0E49\u0E19","\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14","\u0E2A\u0E35","\u0E2A\u0E35\u0E1C\u0E34\u0E27","\u0E2A\u0E35\u0E2A\u0E14","\u0E2A\u0E35\u0E48","\u0E2A\u0E35\u0E48\u0E41\u0E22\u0E01","\u0E2A\u0E37\u0E1A","\u0E2A\u0E37\u0E1A\u0E04\u0E49\u0E19","\u0E2A\u0E37\u0E1A\u0E15\u0E48\u0E2D","\u0E2A\u0E37\u0E1A\u0E17\u0E2D\u0E14","\u0E2A\u0E37\u0E1A\u0E21\u0E32","\u0E2A\u0E37\u0E48\u0E2D","\u0E2A\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E32\u0E07","\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E27\u0E25\u0E0A\u0E19","\u0E2A\u0E37\u0E48\u0E2D\u0E2A\u0E32\u0E23","\u0E2A\u0E38\u0E02","\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E","\u0E2A\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22","\u0E2A\u0E38\u0E20\u0E32\u0E1E","\u0E2A\u0E38\u0E23","\u0E2A\u0E38\u0E23\u0E0A\u0E31\u0E22","\u0E2A\u0E38\u0E23\u0E32","\u0E2A\u0E38\u0E23\u0E32\u0E29\u0E0E\u0E23\u0E4C\u0E18\u0E32\u0E19\u0E35","\u0E2A\u0E38\u0E23\u0E34\u0E19\u0E17\u0E23\u0E4C","\u0E2A\u0E38\u0E42\u0E02\u0E17\u0E31\u0E22","\u0E2A\u0E39","\u0E2A\u0E39\u0E07","\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14","\u0E2A\u0E39\u0E0D\u0E2B\u0E32\u0E22","\u0E2A\u0E39\u0E1A","\u0E2A\u0E39\u0E1A\u0E1A\u0E38\u0E2B\u0E23\u0E35\u0E48","\u0E2A\u0E39\u0E48","\u0E2A\u0E39\u0E49\u0E23\u0E1A","\u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C","\u0E2A\u0E40\u0E27\u0E25\u0E15\u0E4C","\u0E2A\u0E42\u0E25\u0E41\u0E01\u0E19","\u0E2A\u0E44\u0E25\u0E14\u0E4C","\u0E2A\u0E48\u0E07","\u0E2A\u0E48\u0E07\u0E02\u0E48\u0E32\u0E27","\u0E2A\u0E48\u0E07\u0E04\u0E37\u0E19","\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D","\u0E2A\u0E48\u0E07\u0E1C\u0E25","\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A","\u0E2A\u0E48\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21","\u0E2A\u0E48\u0E27\u0E19","\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27","\u0E2A\u0E48\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E22","\u0E2A\u0E48\u0E27\u0E19\u0E23\u0E27\u0E21","\u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E2A\u0E48\u0E27\u0E19\u0E43\u0E2B\u0E0D\u0E48","\u0E2A\u0E48\u0E2D\u0E07","\u0E2B\u0E0D\u0E34\u0E07","\u0E2B\u0E19\u0E27\u0E14","\u0E2B\u0E19\u0E31\u0E01","\u0E2B\u0E19\u0E31\u0E07\u0E15\u0E30\u0E25\u0E38\u0E07","\u0E2B\u0E19\u0E31\u0E07\u0E2A\u0E37\u0E2D","\u0E2B\u0E19\u0E32\u0E21","\u0E2B\u0E19\u0E35","\u0E2B\u0E19\u0E35\u0E2B\u0E19\u0E35\u0E49","\u0E2B\u0E19\u0E35\u0E49","\u0E2B\u0E19\u0E35\u0E49\u0E2A\u0E34\u0E19","\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E2B\u0E19\u0E39","\u0E2B\u0E19\u0E48\u0E27\u0E22","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E07\u0E32\u0E19","\u0E2B\u0E19\u0E48\u0E2D\u0E22","\u0E2B\u0E19\u0E49\u0E32","\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E32\u0E01","\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D","\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E2B\u0E19\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19","\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E01","\u0E2B\u0E19\u0E49\u0E32\u0E1D\u0E19","\u0E2B\u0E19\u0E49\u0E32\u0E21\u0E49\u0E32","\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E25\u0E49\u0E07","\u0E2B\u0E21\u0E14","\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38","\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32","\u0E2B\u0E21\u0E27\u0E01\u0E19\u0E34\u0E23\u0E20\u0E31\u0E22","\u0E2B\u0E21\u0E27\u0E14","\u0E2B\u0E21\u0E2D\u0E01","\u0E2B\u0E21\u0E31\u0E49\u0E19","\u0E2B\u0E21\u0E32\u0E22","\u0E2B\u0E21\u0E32\u0E22\u0E04\u0E49\u0E19","\u0E2B\u0E21\u0E32\u0E22\u0E16\u0E36\u0E07","\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E23\u0E35\u0E22\u0E01","\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38","\u0E2B\u0E21\u0E34\u0E48\u0E19\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E17","\u0E2B\u0E21\u0E37\u0E48\u0E19","\u0E2B\u0E21\u0E39\u0E48","\u0E2B\u0E21\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19","\u0E2B\u0E21\u0E49\u0E2D\u0E44\u0E1F","\u0E2B\u0E22\u0E32\u0E1A","\u0E2B\u0E22\u0E32\u0E1A\u0E04\u0E32\u0E22","\u0E2B\u0E22\u0E34\u0E1A","\u0E2B\u0E22\u0E34\u0E1A\u0E22\u0E37\u0E21","\u0E2B\u0E22\u0E38\u0E14","\u0E2B\u0E22\u0E38\u0E14\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E2B\u0E22\u0E48\u0E32","\u0E2B\u0E22\u0E48\u0E32\u0E01\u0E31\u0E19","\u0E2B\u0E23\u0E2D\u0E01","\u0E2B\u0E23\u0E37\u0E2D","\u0E2B\u0E23\u0E37\u0E2D\u0E22\u0E31\u0E07","\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E25\u0E48\u0E32","\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48","\u0E2B\u0E25\u0E2D\u0E01","\u0E2B\u0E25\u0E2D\u0E01\u0E25\u0E27\u0E07","\u0E2B\u0E25\u0E31\u0E01","\u0E2B\u0E25\u0E31\u0E01\u0E01\u0E32\u0E23","\u0E2B\u0E25\u0E31\u0E01\u0E10\u0E32\u0E19","\u0E2B\u0E25\u0E31\u0E01\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E2B\u0E25\u0E31\u0E01\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E2B\u0E25\u0E31\u0E07","\u0E2B\u0E25\u0E31\u0E07\u0E04\u0E32","\u0E2B\u0E25\u0E32\u0E01\u0E2B\u0E25\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E19","\u0E2B\u0E25\u0E32\u0E19\u0E0A\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E1A","\u0E2B\u0E25\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E2B\u0E25\u0E32\u0E22\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2B\u0E25\u0E35\u0E01\u0E17\u0E32\u0E07","\u0E2B\u0E25\u0E35\u0E01\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07","\u0E2B\u0E25\u0E48\u0E2D\u0E2B\u0E25\u0E2D\u0E21","\u0E2B\u0E27\u0E31\u0E07","\u0E2B\u0E2D","\u0E2B\u0E2D\u0E1E\u0E31\u0E01","\u0E2B\u0E31\u0E01","\u0E2B\u0E31\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E2B\u0E31\u0E19\u0E21\u0E32","\u0E2B\u0E31\u0E27","\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D","\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32","\u0E2B\u0E31\u0E27\u0E40\u0E23\u0E32\u0E30","\u0E2B\u0E31\u0E27\u0E43\u0E08","\u0E2B\u0E32","\u0E2B\u0E32\u0E01","\u0E2B\u0E32\u0E07","\u0E2B\u0E32\u0E17\u0E32\u0E07","\u0E2B\u0E32\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E2B\u0E32\u0E22","\u0E2B\u0E32\u0E22\u0E15\u0E31\u0E27","\u0E2B\u0E32\u0E23\u0E37\u0E2D","\u0E2B\u0E32\u0E27\u0E48\u0E32","\u0E2B\u0E32\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E2B\u0E32\u0E44\u0E21\u0E48","\u0E2B\u0E38\u0E48\u0E19","\u0E2B\u0E39","\u0E2B\u0E39\u0E1F\u0E31\u0E07","\u0E2B\u0E48\u0E27\u0E07","\u0E2B\u0E49\u0E2D\u0E07","\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E49\u0E33","\u0E2B\u0E49\u0E2D\u0E07\u0E1E\u0E31\u0E01","\u0E2B\u0E49\u0E2D\u0E07\u0E2A\u0E21\u0E38\u0E14","\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E0A\u0E48\u0E32","\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E2B\u0E49\u0E32\u0E21","\u0E2B\u0E49\u0E32\u0E21\u0E1B\u0E23\u0E32\u0E21","\u0E2D\u0E04\u0E15\u0E34","\u0E2D\u0E07","\u0E2D\u0E07\u0E04\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E32\u0E23","\u0E2D\u0E07\u0E04\u0E4C\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A","\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22","\u0E2D\u0E18\u0E34\u0E1B\u0E44\u0E15\u0E22","\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34","\u0E2D\u0E19\u0E38\u0E23\u0E31\u0E01\u0E29\u0E4C","\u0E2D\u0E19\u0E38\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2D\u0E1A","\u0E2D\u0E1A\u0E23\u0E21","\u0E2D\u0E1A\u0E32\u0E22\u0E21\u0E38\u0E02","\u0E2D\u0E1B\u0E23\u0E34\u0E2B\u0E32\u0E19\u0E34\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E2D\u0E20\u0E34\u0E0A\u0E31\u0E22","\u0E2D\u0E20\u0E34\u0E1B\u0E23\u0E32\u0E22","\u0E2D\u0E20\u0E34\u0E23\u0E14\u0E35","\u0E2D\u0E20\u0E34\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E2D\u0E22\u0E32\u0E01","\u0E2D\u0E22\u0E32\u0E01\u0E23\u0E39\u0E49","\u0E2D\u0E22\u0E32\u0E01\u0E44\u0E14\u0E49","\u0E2D\u0E22\u0E39\u0E48","\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E2D\u0E14","\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E48\u0E27\u0E21","\u0E2D\u0E22\u0E39\u0E48\u0E41\u0E25\u0E49\u0E27","\u0E2D\u0E22\u0E48\u0E32","\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E27\u0E48\u0E32","\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E44\u0E23","\u0E2D\u0E23","\u0E2D\u0E2D","\u0E2D\u0E2D\u0E01","\u0E2D\u0E2D\u0E01\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E2D\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01","\u0E2D\u0E2D\u0E01\u0E21\u0E32","\u0E2D\u0E2D\u0E01\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E2D\u0E2D\u0E01\u0E41\u0E1A\u0E1A","\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C","\u0E2D\u0E2D\u0E21","\u0E2D\u0E2D\u0E23\u0E4C\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E2D\u0E2D\u0E2A\u0E40\u0E15\u0E23\u0E40\u0E25\u0E35\u0E22","\u0E2D\u0E30\u0E44\u0E23","\u0E2D\u0E31\u0E01\u0E29\u0E23","\u0E2D\u0E31\u0E04\u0E23","\u0E2D\u0E31\u0E07\u0E04\u0E32\u0E23","\u0E2D\u0E31\u0E14","\u0E2D\u0E31\u0E15\u0E23\u0E32","\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34","\u0E2D\u0E31\u0E19","\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","\u0E2D\u0E31\u0E19\u0E15\u0E23\u0E32\u0E22","\u0E2D\u0E31\u0E1A\u0E2D\u0E32\u0E22","\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15","\u0E2D\u0E31\u0E22\u0E01\u0E32\u0E23","\u0E2D\u0E32\u0E01\u0E32\u0E23","\u0E2D\u0E32\u0E01\u0E32\u0E28","\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E32\u0E19","\u0E2D\u0E32\u0E04\u0E32\u0E23","\u0E2D\u0E32\u0E08","\u0E2D\u0E32\u0E0A\u0E0D\u0E32\u0E01\u0E23\u0E23\u0E21","\u0E2D\u0E32\u0E0A\u0E35\u0E1E","\u0E2D\u0E32\u0E0D\u0E32","\u0E2D\u0E32\u0E13\u0E32\u0E40\u0E02\u0E15","\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C","\u0E2D\u0E32\u0E22","\u0E2D\u0E32\u0E22\u0E38","\u0E2D\u0E32\u0E27\u0E38\u0E18","\u0E2D\u0E32\u0E27\u0E38\u0E42\u0E2A","\u0E2D\u0E32\u0E28\u0E31\u0E22","\u0E2D\u0E32\u0E2A\u0E19\u0E4C","\u0E2D\u0E32\u0E2A\u0E32","\u0E2D\u0E32\u0E2A\u0E32\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E2D\u0E32\u0E40\u0E0B\u0E35\u0E22\u0E19","\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E2D\u0E33\u0E40\u0E20\u0E2D","\u0E2D\u0E34\u0E07","\u0E2D\u0E34\u0E17\u0E18\u0E34\u0E1E\u0E25","\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15","\u0E2D\u0E34\u0E19\u0E42\u0E14\u0E19\u0E35\u0E40\u0E0B\u0E35\u0E22","\u0E2D\u0E34\u0E2A","\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E2D\u0E34\u0E40\u0E25\u0E47\u0E01\u0E17\u0E23\u0E2D\u0E19\u0E34\u0E01\u0E2A\u0E4C","\u0E2D\u0E34\u0E48\u0E21","\u0E2D\u0E35","\u0E2D\u0E35\u0E01","\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E2D\u0E35\u0E01\u0E41\u0E25\u0E49\u0E27","\u0E2D\u0E35\u0E2A\u0E32\u0E19","\u0E2D\u0E37\u0E48\u0E19","\u0E2D\u0E38","\u0E2D\u0E38\u0E14\u0E21\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E15\u0E23\u0E14\u0E34\u0E15\u0E16\u0E4C","\u0E2D\u0E38\u0E15\u0E2A\u0E32\u0E2B\u0E01\u0E23\u0E23\u0E21","\u0E2D\u0E38\u0E17\u0E18\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E1A\u0E31\u0E15\u0E34\u0E40\u0E2B\u0E15\u0E38","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E1B\u0E01\u0E32\u0E23\u0E30","\u0E2D\u0E38\u0E1B\u0E16\u0E31\u0E21\u0E20\u0E4C","\u0E2D\u0E38\u0E1B\u0E2A\u0E23\u0E23\u0E04","\u0E2D\u0E38\u0E42\u0E1A\u0E2A\u0E16","\u0E2D\u0E38\u0E48\u0E19","\u0E2D\u0E38\u0E4B\u0E22","\u0E2D\u0E48\u0E2D\u0E19","\u0E2D\u0E48\u0E2D\u0E19\u0E19\u0E49\u0E2D\u0E21","\u0E2D\u0E48\u0E2D\u0E19\u0E41\u0E2D","\u0E2D\u0E48\u0E32\u0E19","\u0E2D\u0E49\u0E32\u0E07","\u0E2D\u0E49\u0E32\u0E07\u0E27\u0E48\u0E32","\u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07","\u0E2E\u0E32\u0E42\u0E25\u0E27\u0E35\u0E19","\u0E2F\u0E25\u0E2F","\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E40\u0E01\u0E21","\u0E40\u0E01\u0E25\u0E49\u0E32","\u0E40\u0E01\u0E29\u0E15\u0E23","\u0E40\u0E01\u0E29\u0E15\u0E23\u0E01\u0E23","\u0E40\u0E01\u0E29\u0E15\u0E23\u0E01\u0E23\u0E23\u0E21","\u0E40\u0E01\u0E32\u0E2B\u0E25\u0E35\u0E43\u0E15\u0E49","\u0E40\u0E01\u0E34\u0E14","\u0E40\u0E01\u0E34\u0E14\u0E02\u0E36\u0E49\u0E19","\u0E40\u0E01\u0E34\u0E14\u0E1C\u0E25","\u0E40\u0E01\u0E34\u0E14\u0E40\u0E2B\u0E15\u0E38","\u0E40\u0E01\u0E34\u0E19","\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E01\u0E31\u0E1A","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E2D\u0E07","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E32\u0E27","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E01\u0E37\u0E2D\u0E1A","\u0E40\u0E01\u0E37\u0E49\u0E2D\u0E2B\u0E19\u0E38\u0E19","\u0E40\u0E01\u0E47\u0E1A","\u0E40\u0E01\u0E47\u0E1A\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E40\u0E01\u0E48\u0E32","\u0E40\u0E01\u0E49\u0E32\u0E2D\u0E35\u0E49","\u0E40\u0E02\u0E15","\u0E40\u0E02\u0E15\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25","\u0E40\u0E02\u0E32","\u0E40\u0E02\u0E35\u0E22\u0E19","\u0E40\u0E02\u0E37\u0E48\u0E2D\u0E19","\u0E40\u0E02\u0E49\u0E21\u0E07\u0E27\u0E14","\u0E40\u0E02\u0E49\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E01\u0E31\u0E1A","\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E37\u0E48\u0E2D","\u0E40\u0E02\u0E49\u0E32\u0E16\u0E36\u0E07","\u0E40\u0E02\u0E49\u0E32\u0E21\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E23\u0E2B\u0E31\u0E2A","\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21","\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48","\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E02\u0E49\u0E32\u0E41\u0E16\u0E27","\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08","\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08\u0E1C\u0E34\u0E14","\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1B","\u0E40\u0E04","\u0E40\u0E04\u0E22","\u0E40\u0E04\u0E22\u0E0A\u0E34\u0E19","\u0E40\u0E04\u0E23\u0E37\u0E2D\u0E02\u0E48\u0E32\u0E22","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23","\u0E40\u0E04\u0E23\u0E48\u0E07\u0E04\u0E23\u0E31\u0E14","\u0E40\u0E04\u0E2B\u0E2A\u0E16\u0E32\u0E19","\u0E40\u0E04\u0E32\u0E23\u0E1E","\u0E40\u0E04\u0E35\u0E22\u0E07\u0E04\u0E39\u0E48","\u0E40\u0E07\u0E32","\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E07\u0E34\u0E19\u0E01\u0E39\u0E49","\u0E40\u0E07\u0E34\u0E19\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E40\u0E07\u0E34\u0E19\u0E2A\u0E14","\u0E40\u0E07\u0E34\u0E19\u0E2D\u0E2D\u0E21","\u0E40\u0E07\u0E34\u0E19\u0E44\u0E14\u0E49","\u0E40\u0E07\u0E35\u0E22\u0E1A","\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02","\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E40\u0E08\u0E19\u0E35\u0E27\u0E32","\u0E40\u0E08\u0E23\u0E34\u0E0D\u0E01\u0E49\u0E32\u0E27\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E08\u0E2D","\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07","\u0E40\u0E08\u0E49\u0E32\u0E15\u0E31\u0E27","\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32","\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E35\u0E49","\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E40\u0E09\u0E1E\u0E32\u0E30","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E04\u0E19","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E15\u0E31\u0E27","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E17\u0E35\u0E48","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E40\u0E08\u0E32\u0E30\u0E08\u0E07","\u0E40\u0E09\u0E22","\u0E40\u0E09\u0E25\u0E22","\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22","\u0E40\u0E09\u0E35\u0E48\u0E22\u0E27","\u0E40\u0E0A\u0E25\u0E22\u0E28\u0E36\u0E01","\u0E40\u0E0A\u0E34\u0E07","\u0E40\u0E0A\u0E34\u0E0D","\u0E40\u0E0A\u0E34\u0E0D\u0E0A\u0E27\u0E19","\u0E40\u0E0A\u0E35\u0E22\u0E07","\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E4C","\u0E40\u0E0A\u0E37\u0E48\u0E2D","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E1F\u0E31\u0E07","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E48\u0E19","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E42\u0E22\u0E07","\u0E40\u0E0A\u0E37\u0E49\u0E2D\u0E0A\u0E32\u0E15\u0E34","\u0E40\u0E0A\u0E47\u0E01","\u0E40\u0E0A\u0E48\u0E19","\u0E40\u0E0A\u0E48\u0E19\u0E01\u0E31\u0E19","\u0E40\u0E0A\u0E48\u0E19\u0E19\u0E35\u0E49","\u0E40\u0E0A\u0E48\u0E32","\u0E40\u0E0A\u0E48\u0E32\u0E0B\u0E37\u0E49\u0E2D","\u0E40\u0E0A\u0E49\u0E32","\u0E40\u0E0A\u0E49\u0E32\u0E19\u0E35\u0E49","\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E40\u0E0B\u0E47\u0E19","\u0E40\u0E0B\u0E47\u0E19\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E40\u0E0B\u0E48\u0E32","\u0E40\u0E14\u0E0A","\u0E40\u0E14\u0E19\u0E21\u0E32\u0E23\u0E4C\u0E01","\u0E40\u0E14\u0E34\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07","\u0E40\u0E14\u0E34\u0E19\u0E1C\u0E48\u0E32\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E2A\u0E27\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E14\u0E34\u0E21","\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19","\u0E40\u0E14\u0E37\u0E2D\u0E14\u0E23\u0E49\u0E2D\u0E19","\u0E40\u0E14\u0E37\u0E2D\u0E19","\u0E40\u0E14\u0E47\u0E01","\u0E40\u0E14\u0E47\u0E01\u0E0A\u0E32\u0E22","\u0E40\u0E14\u0E47\u0E01\u0E1E\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E14\u0E47\u0E01\u0E2B\u0E0D\u0E34\u0E07","\u0E40\u0E14\u0E47\u0E14\u0E02\u0E32\u0E14","\u0E40\u0E14\u0E48\u0E19","\u0E40\u0E14\u0E48\u0E19\u0E0A\u0E31\u0E14","\u0E40\u0E15\u0E22","\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21","\u0E40\u0E15\u0E30","\u0E40\u0E15\u0E32\u0E41\u0E01\u0E4A\u0E2A","\u0E40\u0E15\u0E34\u0E1A\u0E42\u0E15","\u0E40\u0E15\u0E34\u0E21","\u0E40\u0E15\u0E37\u0E2D\u0E19","\u0E40\u0E15\u0E47\u0E21","\u0E40\u0E15\u0E47\u0E21\u0E17\u0E35\u0E48","\u0E40\u0E15\u0E47\u0E21\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E15\u0E47\u0E21\u0E44\u0E1B\u0E2B\u0E21\u0E14","\u0E40\u0E15\u0E49\u0E19","\u0E40\u0E16\u0E2D\u0E30","\u0E40\u0E16\u0E35\u0E22\u0E07","\u0E40\u0E17\u0E04\u0E42\u0E19\u0E42\u0E25\u0E22\u0E35","\u0E40\u0E17\u0E23\u0E19\u0E14\u0E4C","\u0E40\u0E17\u0E27","\u0E40\u0E17\u0E28\u0E19\u0E4C","\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25","\u0E40\u0E17\u0E2D\u0E21","\u0E40\u0E17\u0E35\u0E22\u0E1A","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E15\u0E23\u0E07","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E18\u0E23\u0E23\u0E21","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27","\u0E40\u0E17\u0E47\u0E08","\u0E40\u0E17\u0E48","\u0E40\u0E17\u0E48\u0E32","\u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19","\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19","\u0E40\u0E17\u0E48\u0E32\u0E40\u0E17\u0E35\u0E22\u0E21","\u0E40\u0E17\u0E48\u0E32\u0E43\u0E14","\u0E40\u0E17\u0E48\u0E32\u0E44\u0E23","\u0E40\u0E18\u0E2D","\u0E40\u0E19\u0E15\u0E34","\u0E40\u0E19\u0E2A\u0E15\u0E35\u0E49","\u0E40\u0E19\u0E2A\u0E15\u0E35\u0E49\u0E2F","\u0E40\u0E19\u0E34\u0E19","\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E32\u0E01","\u0E40\u0E19\u0E37\u0E49\u0E2D","\u0E40\u0E19\u0E37\u0E49\u0E2D\u0E2B\u0E32","\u0E40\u0E19\u0E49\u0E19","\u0E40\u0E1A\u0E23\u0E01","\u0E40\u0E1A\u0E25\u0E2D","\u0E40\u0E1A\u0E2D\u0E23\u0E4C","\u0E40\u0E1A\u0E32","\u0E40\u0E1A\u0E32\u0E27\u0E4C","\u0E40\u0E1A\u0E32\u0E30","\u0E40\u0E1A\u0E32\u0E30\u0E41\u0E2A","\u0E40\u0E1A\u0E34\u0E01","\u0E40\u0E1A\u0E47\u0E14\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A\u0E40\u0E17\u0E35\u0E22\u0E1A","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E44\u0E1B","\u0E40\u0E1B\u0E34\u0E14","\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E31\u0E1A","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E17\u0E2D\u0E21","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E1C\u0E22","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E40\u0E1B\u0E34\u0E14\u0E44\u0E1F","\u0E40\u0E1B\u0E35\u0E22","\u0E40\u0E1B\u0E47\u0E19","\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E25\u0E32\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E32\u0E23","\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E48\u0E32\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E14\u0E35","\u0E40\u0E1B\u0E47\u0E19\u0E07\u0E32\u0E19","\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E23\u0E34\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E48\u0E27\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E35\u0E48","\u0E40\u0E1B\u0E47\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E40\u0E1B\u0E47\u0E19\u0E19\u0E34\u0E2A\u0E31\u0E22","\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E25","\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E1A\u0E1A","\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E31\u0E01","\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E48\u0E27\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E15\u0E32\u0E21","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E44\u0E14\u0E49","\u0E40\u0E1B\u0E49","\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u0E40\u0E1C\u0E0A\u0E34\u0E0D","\u0E40\u0E1C\u0E14\u0E47\u0E08","\u0E40\u0E1C\u0E14\u0E47\u0E08\u0E01\u0E32\u0E23","\u0E40\u0E1C\u0E22","\u0E40\u0E1C\u0E22\u0E41\u0E1E\u0E23\u0E48","\u0E40\u0E1C\u0E32","\u0E40\u0E1C\u0E48\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","\u0E40\u0E1D\u0E49\u0E32","\u0E40\u0E1E\u0E08","\u0E40\u0E1E\u0E0A\u0E23\u0E40\u0E01\u0E29\u0E21","\u0E40\u0E1E\u0E23\u0E32\u0E30","\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2D\u0E30\u0E44\u0E23","\u0E40\u0E1E\u0E25\u0E07","\u0E40\u0E1E\u0E25\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E40\u0E1E\u0E25\u0E34\u0E19","\u0E40\u0E1E\u0E28","\u0E40\u0E1E\u0E32\u0E30\u0E1B\u0E25\u0E39\u0E01","\u0E40\u0E1E\u0E34\u0E01","\u0E40\u0E1E\u0E34\u0E01\u0E16\u0E2D\u0E19","\u0E40\u0E1E\u0E34\u0E01\u0E40\u0E09\u0E22","\u0E40\u0E1E\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21","\u0E40\u0E1E\u0E35\u0E22\u0E07","\u0E40\u0E1E\u0E35\u0E22\u0E07\u0E1E\u0E2D","\u0E40\u0E1E\u0E35\u0E49\u0E22\u0E19","\u0E40\u0E1E\u0E37\u0E48\u0E2D","\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E43\u0E2B\u0E49","\u0E40\u0E21","\u0E40\u0E21\u0E06","\u0E40\u0E21\u0E19\u0E39","\u0E40\u0E21\u0E23\u0E38","\u0E40\u0E21\u0E34\u0E19","\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E40\u0E1B\u0E34\u0E14","\u0E40\u0E21\u0E37\u0E48\u0E2D","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E48\u0E2D\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E27\u0E32\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E0A\u0E49\u0E32","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E43\u0E14","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E44\u0E23","\u0E40\u0E22\u0E2D\u0E30","\u0E40\u0E22\u0E32\u0E27\u0E0A\u0E19","\u0E40\u0E22\u0E35\u0E22\u0E27\u0E22\u0E32","\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21","\u0E40\u0E22\u0E47\u0E19","\u0E40\u0E23\u0E32","\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19","\u0E40\u0E23\u0E35\u0E22\u0E01","\u0E40\u0E23\u0E35\u0E22\u0E01\u0E23\u0E49\u0E2D\u0E07","\u0E40\u0E23\u0E35\u0E22\u0E07","\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E23\u0E35\u0E22\u0E19\u0E15\u0E48\u0E2D","\u0E40\u0E23\u0E35\u0E22\u0E19\u0E23\u0E39\u0E49","\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22","\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E40\u0E23\u0E35\u0E22\u0E07","\u0E40\u0E23\u0E37\u0E2D","\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E41\u0E1E","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E22","\u0E40\u0E23\u0E47\u0E27","\u0E40\u0E23\u0E48\u0E07","\u0E40\u0E25","\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48","\u0E40\u0E25\u0E22","\u0E40\u0E25\u0E2A\u0E40\u0E15","\u0E40\u0E25\u0E34\u0E01","\u0E40\u0E25\u0E34\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E25\u0E35\u0E22\u0E19\u0E41\u0E1A\u0E1A","\u0E40\u0E25\u0E35\u0E22\u0E1A","\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07","\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07","\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E14\u0E39","\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E15\u0E31\u0E49\u0E07","\u0E40\u0E25\u0E37\u0E2D\u0E19\u0E2B\u0E32\u0E22","\u0E40\u0E25\u0E47\u0E01","\u0E40\u0E25\u0E47\u0E01\u0E19\u0E49\u0E2D\u0E22","\u0E40\u0E25\u0E48\u0E19","\u0E40\u0E25\u0E48\u0E32","\u0E40\u0E25\u0E48\u0E32\u0E19\u0E34\u0E17\u0E32\u0E19","\u0E40\u0E27\u0E17\u0E35","\u0E40\u0E27\u0E23","\u0E40\u0E27\u0E25","\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E27\u0E25\u0E32\u0E27\u0E48\u0E32\u0E07","\u0E40\u0E27\u0E2A\u0E15\u0E4C","\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E40\u0E27\u0E47\u0E1A","\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C","\u0E40\u0E27\u0E49\u0E19","\u0E40\u0E28\u0E23\u0E29\u0E10\u0E01\u0E34\u0E08","\u0E40\u0E28\u0E29","\u0E40\u0E2A\u0E16\u0E35\u0E22\u0E23\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E19\u0E2D","\u0E40\u0E2A\u0E19\u0E2D\u0E41\u0E19\u0E30","\u0E40\u0E2A\u0E21\u0E2D","\u0E40\u0E2A\u0E21\u0E2D\u0E01\u0E31\u0E19","\u0E40\u0E2A\u0E21\u0E2D\u0E20\u0E32\u0E04","\u0E40\u0E2A\u0E21\u0E2D\u0E44\u0E1B","\u0E40\u0E2A\u0E23\u0E34\u0E21","\u0E40\u0E2A\u0E23\u0E35","\u0E40\u0E2A\u0E23\u0E35\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E40\u0E2A\u0E32","\u0E40\u0E2A\u0E32\u0E23\u0E4C","\u0E40\u0E2A\u0E35\u0E22","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E14\u0E31\u0E07","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E23\u0E1A\u0E01\u0E27\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E32\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E40\u0E2A\u0E35\u0E22\u0E17\u0E35\u0E48","\u0E40\u0E2A\u0E35\u0E22\u0E20\u0E32\u0E29\u0E35","\u0E40\u0E2A\u0E35\u0E22\u0E2A\u0E25\u0E30","\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E25\u0E31\u0E01","\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E1B\u0E25\u0E48\u0E32","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E2A\u0E35\u0E22\u0E44\u0E14\u0E49","\u0E40\u0E2A\u0E35\u0E48\u0E22\u0E07","\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E42\u0E17\u0E23\u0E21","\u0E40\u0E2A\u0E37\u0E49\u0E2D","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1C\u0E49\u0E32","\u0E40\u0E2A\u0E49\u0E19","\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u0E40\u0E2B\u0E15\u0E38","\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E40\u0E2B\u0E15\u0E38\u0E19\u0E35\u0E49","\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E40\u0E2B\u0E15\u0E38\u0E43\u0E14","\u0E40\u0E2B\u0E19\u0E37\u0E2D","\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E27\u0E48\u0E32","\u0E40\u0E2B\u0E21\u0E32","\u0E40\u0E2B\u0E21\u0E32\u0E30","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E01\u0E31\u0E1A","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E2A\u0E21","\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19","\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E01\u0E31\u0E19","\u0E40\u0E2B\u0E22\u0E37\u0E48\u0E2D","\u0E40\u0E2B\u0E23\u0E31\u0E0D\u0E0D\u0E34\u0E01","\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E40\u0E2B\u0E47\u0E19","\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E2D\u0E1A","\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E31\u0E14","\u0E40\u0E2B\u0E47\u0E19\u0E14\u0E49\u0E27\u0E22","\u0E40\u0E2B\u0E47\u0E19\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E01\u0E48","\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E22\u0E49\u0E07","\u0E40\u0E2B\u0E47\u0E19\u0E43\u0E08","\u0E40\u0E2D","\u0E40\u0E2D\u0E01","\u0E40\u0E2D\u0E01\u0E0A\u0E19","\u0E40\u0E2D\u0E01\u0E20\u0E32\u0E1E","\u0E40\u0E2D\u0E01\u0E23\u0E31\u0E10","\u0E40\u0E2D\u0E01\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C","\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23","\u0E40\u0E2D\u0E07","\u0E40\u0E2D\u0E21","\u0E40\u0E2D\u0E32","\u0E40\u0E2D\u0E32\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A","\u0E40\u0E2D\u0E37\u0E49\u0E2D","\u0E40\u0E2D\u0E40\u0E0A\u0E35\u0E22","\u0E40\u0E2D\u0E40\u0E1B\u0E01","\u0E41\u0E01\u0E30","\u0E41\u0E01\u0E48","\u0E41\u0E01\u0E49","\u0E41\u0E01\u0E49\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E41\u0E01\u0E49\u0E41\u0E04\u0E49\u0E19","\u0E41\u0E01\u0E49\u0E44\u0E02","\u0E41\u0E02\u0E19","\u0E41\u0E02\u0E48\u0E07","\u0E41\u0E02\u0E48\u0E07\u0E02\u0E31\u0E19","\u0E41\u0E04\u0E1A","\u0E41\u0E04\u0E1B","\u0E41\u0E04\u0E1B\u0E34\u0E15\u0E2D\u0E25","\u0E41\u0E04\u0E21\u0E40\u0E1B\u0E0D","\u0E41\u0E04\u0E48","\u0E41\u0E08\u0E01","\u0E41\u0E08\u0E01\u0E08\u0E48\u0E32\u0E22","\u0E41\u0E08\u0E01\u0E31\u0E19","\u0E41\u0E08\u0E49\u0E07","\u0E41\u0E08\u0E49\u0E07\u0E04\u0E27\u0E32\u0E21","\u0E41\u0E08\u0E49\u0E07\u0E40\u0E2B\u0E15\u0E38","\u0E41\u0E0A\u0E15","\u0E41\u0E0A\u0E23\u0E4C","\u0E41\u0E0B\u0E07","\u0E41\u0E0B\u0E07\u0E04\u0E34\u0E27","\u0E41\u0E14\u0E19","\u0E41\u0E14\u0E48","\u0E41\u0E15\u0E01","\u0E41\u0E15\u0E01\u0E01\u0E31\u0E19","\u0E41\u0E15\u0E01\u0E15\u0E48\u0E32\u0E07","\u0E41\u0E15\u0E01\u0E43\u0E1A","\u0E41\u0E15\u0E30","\u0E41\u0E15\u0E48","\u0E41\u0E15\u0E48\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E41\u0E15\u0E48\u0E01\u0E48\u0E2D\u0E19","\u0E41\u0E15\u0E48\u0E07","\u0E41\u0E15\u0E48\u0E07\u0E01\u0E32\u0E22","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E49\u0E07","\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19","\u0E41\u0E15\u0E48\u0E25\u0E30","\u0E41\u0E15\u0E48\u0E25\u0E30\u0E04\u0E19","\u0E41\u0E16\u0E27","\u0E41\u0E17\u0E07","\u0E41\u0E17\u0E19","\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48","\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48\u0E08\u0E30","\u0E41\u0E17\u0E1A","\u0E41\u0E17\u0E23\u0E01\u0E41\u0E0B\u0E07","\u0E41\u0E17\u0E47\u0E1A","\u0E41\u0E17\u0E48\u0E19","\u0E41\u0E17\u0E49","\u0E41\u0E19\u0E1A","\u0E41\u0E19\u0E27","\u0E41\u0E19\u0E27\u0E04\u0E34\u0E14","\u0E41\u0E19\u0E27\u0E17\u0E32\u0E07","\u0E41\u0E19\u0E30\u0E19\u0E33","\u0E41\u0E19\u0E48\u0E0A\u0E31\u0E14","\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E19","\u0E41\u0E1A\u0E07\u0E01\u0E4C","\u0E41\u0E1A\u0E1A","\u0E41\u0E1A\u0E1A\u0E19\u0E35\u0E49","\u0E41\u0E1A\u0E1A\u0E2A\u0E32\u0E01\u0E25","\u0E41\u0E1A\u0E1A\u0E41\u0E1C\u0E19","\u0E41\u0E1A\u0E48\u0E07","\u0E41\u0E1A\u0E48\u0E07\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E41\u0E1A\u0E48\u0E07\u0E07\u0E32\u0E19","\u0E41\u0E1A\u0E48\u0E07\u0E41\u0E22\u0E01","\u0E41\u0E1B\u0E0B\u0E34\u0E1F\u0E34\u0E01","\u0E41\u0E1B\u0E25","\u0E41\u0E1B\u0E25\u0E07","\u0E41\u0E1C\u0E07","\u0E41\u0E1C\u0E07\u0E25\u0E2D\u0E22","\u0E41\u0E1C\u0E19","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","\u0E41\u0E1C\u0E19\u0E1C\u0E31\u0E07","\u0E41\u0E1C\u0E48\u0E19","\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19","\u0E41\u0E1C\u0E48\u0E19\u0E1E\u0E31\u0E1A","\u0E41\u0E1E\u0E07","\u0E41\u0E1E\u0E23\u0E27","\u0E41\u0E1E\u0E23\u0E48\u0E20\u0E32\u0E1E","\u0E41\u0E1E\u0E23\u0E48\u0E23\u0E30\u0E1A\u0E32\u0E14","\u0E41\u0E1E\u0E48\u0E07","\u0E41\u0E1E\u0E49","\u0E41\u0E1F\u0E0A\u0E31\u0E48\u0E19","\u0E41\u0E1F\u0E19\u0E04\u0E25\u0E31\u0E1A","\u0E41\u0E21\u0E25\u0E07","\u0E41\u0E21\u0E48","\u0E41\u0E21\u0E48\u0E04\u0E49\u0E32","\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33","\u0E41\u0E21\u0E48\u0E1A\u0E49\u0E32\u0E19","\u0E41\u0E21\u0E49","\u0E41\u0E22\u0E01","\u0E41\u0E22\u0E01\u0E01\u0E31\u0E19","\u0E41\u0E22\u0E48","\u0E41\u0E22\u0E48\u0E07","\u0E41\u0E22\u0E49\u0E07","\u0E41\u0E23\u0E01","\u0E41\u0E23\u0E01\u0E40\u0E01\u0E34\u0E14","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E41\u0E25\u0E01","\u0E41\u0E25\u0E30","\u0E41\u0E25\u0E49","\u0E41\u0E25\u0E49\u0E27","\u0E41\u0E25\u0E49\u0E27\u0E01\u0E47","\u0E41\u0E25\u0E49\u0E27\u0E08\u0E36\u0E07","\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E48","\u0E41\u0E25\u0E49\u0E27\u0E44\u0E1B","\u0E41\u0E2A\u0E14\u0E07","\u0E41\u0E2A\u0E14\u0E07\u0E15\u0E19","\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25","\u0E41\u0E2A\u0E14\u0E07\u0E27\u0E48\u0E32","\u0E41\u0E2A\u0E14\u0E07\u0E2D\u0E2D\u0E01","\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E41\u0E2A\u0E27\u0E07","\u0E41\u0E2B\u0E25\u0E48\u0E07","\u0E41\u0E2B\u0E48\u0E07","\u0E41\u0E2B\u0E48\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E41\u0E2D","\u0E41\u0E2D\u0E14\u0E21\u0E34\u0E19","\u0E41\u0E2D\u0E1A","\u0E41\u0E2D\u0E21","\u0E41\u0E2D\u0E25\u0E01\u0E2D\u0E2E\u0E2D\u0E25\u0E4C","\u0E42\u0E01\u0E07","\u0E42\u0E01\u0E23\u0E18","\u0E42\u0E02\u0E19","\u0E42\u0E04\u0E23\u0E07","\u0E42\u0E04\u0E23\u0E07\u0E01\u0E32\u0E23","\u0E42\u0E04\u0E23\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E42\u0E04\u0E27\u0E15\u0E32","\u0E42\u0E04\u0E49\u0E0A","\u0E42\u0E06\u0E29\u0E13\u0E32","\u0E42\u0E08\u0E17\u0E22\u0E4C","\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E42\u0E08\u0E23","\u0E42\u0E0A\u0E15\u0E34","\u0E42\u0E0B\u0E40\u0E0A\u0E35\u0E22\u0E25","\u0E42\u0E0B\u0E48","\u0E42\u0E14\u0E14\u0E40\u0E14\u0E48\u0E19","\u0E42\u0E14\u0E19","\u0E42\u0E14\u0E22","\u0E42\u0E14\u0E22\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E42\u0E14\u0E22\u0E08\u0E07\u0E43\u0E08","\u0E42\u0E14\u0E22\u0E15\u0E23\u0E07","\u0E42\u0E14\u0E22\u0E15\u0E31\u0E49\u0E07\u0E43\u0E08","\u0E42\u0E14\u0E22\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E42\u0E14\u0E22\u0E1A\u0E31\u0E07\u0E40\u0E2D\u0E34\u0E0D","\u0E42\u0E14\u0E22\u0E1B\u0E01\u0E15\u0E34","\u0E42\u0E14\u0E22\u0E23\u0E27\u0E21","\u0E42\u0E14\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u0E42\u0E14\u0E22\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E42\u0E14\u0E22\u0E40\u0E09\u0E1E\u0E32\u0E30","\u0E42\u0E15\u0E49\u0E41\u0E22\u0E49\u0E07","\u0E42\u0E15\u0E4A\u0E30","\u0E42\u0E15\u0E4A\u0E30\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E42\u0E17\u0E23","\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C","\u0E42\u0E17\u0E23\u0E42\u0E02\u0E48\u0E07","\u0E42\u0E17\u0E29","\u0E42\u0E17\u0E29\u0E1B\u0E23\u0E31\u0E1A","\u0E42\u0E19\u0E23\u0E32","\u0E42\u0E19\u0E49\u0E15","\u0E42\u0E1A\u0E19\u0E31\u0E2A","\u0E42\u0E1B\u0E23\u0E48\u0E07\u0E43\u0E2A","\u0E42\u0E1B\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E42\u0E1E\u0E2A\u0E15\u0E4C","\u0E42\u0E1F\u0E19","\u0E42\u0E1F\u0E21","\u0E42\u0E1F\u0E25\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E42\u0E21\u0E06\u0E30","\u0E42\u0E21\u0E06\u0E35\u0E22\u0E30","\u0E42\u0E21\u0E07","\u0E42\u0E21\u0E14\u0E39\u0E25","\u0E42\u0E21\u0E40\u0E14\u0E25","\u0E42\u0E22\u0E07","\u0E42\u0E22\u0E19","\u0E42\u0E23\u0E04","\u0E42\u0E23\u0E04\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D","\u0E42\u0E23\u0E04\u0E23\u0E30\u0E1A\u0E32\u0E14","\u0E42\u0E23\u0E07","\u0E42\u0E23\u0E07\u0E07\u0E32\u0E19","\u0E42\u0E23\u0E07\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25","\u0E42\u0E23\u0E07\u0E21\u0E2B\u0E23\u0E2A\u0E1E","\u0E42\u0E23\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E42\u0E25","\u0E42\u0E25\u0E01","\u0E42\u0E25\u0E2B\u0E34\u0E15","\u0E42\u0E2B\u0E21\u0E14","\u0E42\u0E2B\u0E25\u0E14","\u0E42\u0E2B\u0E27\u0E15","\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E42\u0E2D\u0E19","\u0E42\u0E2D\u0E23\u0E2A","\u0E43\u0E01\u0E25\u0E49","\u0E43\u0E01\u0E25\u0E49\u0E0A\u0E34\u0E14","\u0E43\u0E04\u0E23","\u0E43\u0E04\u0E23\u0E01\u0E47\u0E44\u0E14\u0E49","\u0E43\u0E08","\u0E43\u0E08\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E43\u0E08\u0E14\u0E35","\u0E43\u0E08\u0E40\u0E23\u0E47\u0E27","\u0E43\u0E0A\u0E48","\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21","\u0E43\u0E0A\u0E49","\u0E43\u0E0A\u0E49\u0E01\u0E31\u0E1A","\u0E43\u0E0A\u0E49\u0E01\u0E32\u0E23","\u0E43\u0E0A\u0E49\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E43\u0E0A\u0E49\u0E04\u0E37\u0E19","\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","\u0E43\u0E0A\u0E49\u0E08\u0E48\u0E32\u0E22","\u0E43\u0E0A\u0E49\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E22","\u0E43\u0E0A\u0E49\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D","\u0E43\u0E0A\u0E49\u0E41\u0E25\u0E49\u0E27","\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49","\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","\u0E43\u0E14","\u0E43\u0E15\u0E49","\u0E43\u0E15\u0E49\u0E16\u0E38\u0E19","\u0E43\u0E15\u0E49\u0E42\u0E15\u0E4A\u0E30","\u0E43\u0E19","\u0E43\u0E19\u0E01\u0E23\u0E13\u0E35\u0E17\u0E35\u0E48","\u0E43\u0E19\u0E01\u0E23\u0E13\u0E35\u0E19\u0E35\u0E49","\u0E43\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28","\u0E43\u0E19\u0E40\u0E27\u0E25\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19","\u0E43\u0E1A","\u0E43\u0E1A\u0E15\u0E2D\u0E07","\u0E43\u0E1A\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E43\u0E1A\u0E44\u0E21\u0E49","\u0E43\u0E2A\u0E48","\u0E43\u0E2B\u0E0D\u0E48","\u0E43\u0E2B\u0E21\u0E48","\u0E43\u0E2B\u0E49","\u0E43\u0E2B\u0E49\u0E01\u0E32\u0E23","\u0E43\u0E2B\u0E49\u0E01\u0E33\u0E25\u0E31\u0E07\u0E43\u0E08","\u0E43\u0E2B\u0E49\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E43\u0E2B\u0E49\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E43\u0E2B\u0E49\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23","\u0E43\u0E2B\u0E49\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E43\u0E2B\u0E49\u0E2B\u0E19\u0E49\u0E32","\u0E43\u0E2B\u0E49\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E43\u0E2B\u0E49\u0E40\u0E07\u0E34\u0E19","\u0E43\u0E2B\u0E49\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E43\u0E2B\u0E49\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49","\u0E44\u0E01\u0E25","\u0E44\u0E01\u0E25\u0E48\u0E40\u0E01\u0E25\u0E35\u0E48\u0E22","\u0E44\u0E01\u0E48","\u0E44\u0E02\u0E48","\u0E44\u0E0B\u0E15\u0E4C","\u0E44\u0E0B\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E1A\u0E39\u0E25\u0E25\u0E35\u0E48","\u0E44\u0E0B\u0E48\u0E07\u0E48\u0E2D\u0E19","\u0E44\u0E14\u0E49","\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48","\u0E44\u0E14\u0E49\u0E21\u0E32","\u0E44\u0E14\u0E49\u0E22\u0E34\u0E19","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A","\u0E44\u0E14\u0E49\u0E2A\u0E48\u0E27\u0E19","\u0E44\u0E14\u0E49\u0E41\u0E01\u0E48","\u0E44\u0E15\u0E48\u0E2A\u0E27\u0E19","\u0E44\u0E16\u0E01\u0E25\u0E1A","\u0E44\u0E17\u0E21\u0E4C","\u0E44\u0E17\u0E22","\u0E44\u0E1B","\u0E44\u0E1B\u0E2B\u0E32","\u0E44\u0E1F","\u0E44\u0E1F\u0E16\u0E19\u0E19","\u0E44\u0E1F\u0E17\u0E49\u0E32\u0E22","\u0E44\u0E1F\u0E1F\u0E49\u0E32","\u0E44\u0E1F\u0E25\u0E4C","\u0E44\u0E1F\u0E41\u0E14\u0E07","\u0E44\u0E21\u0E48","\u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07","\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E23","\u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E44\u0E23\u0E48","\u0E44\u0E23\u0E49","\u0E44\u0E23\u0E49\u0E2A\u0E32\u0E22","\u0E44\u0E25\u0E01\u0E4C","\u0E44\u0E25\u0E19\u0E4C","\u0E44\u0E25\u0E1F\u0E4C","\u0E44\u0E25\u0E48","\u0E44\u0E27\u0E49","\u0E44\u0E27\u0E49\u0E27\u0E32\u0E07\u0E43\u0E08","\u0E44\u0E27\u0E49\u0E43\u0E08","\u0E44\u0E2B\u0E19","\u0E44\u0E2B\u0E21","\u0E44\u0E2B\u0E27","\u0E44\u0E2B\u0E27\u0E49","\u0E44\u0E2B\u0E27\u0E49\u0E04\u0E23\u0E39","\u0E44\u0E2D"];var Z0=new Set(iu),J0=16,ru=/[\u0E00-\u0E7F]+/g,$0=/[\u0E30-\u0E3A\u0E45\u0E47-\u0E4E\u0E46\u0E2F]/,K0=/[\u0E40-\u0E44]$/,j0=/^(ไม่|การ|ความ|ผู้|นัก|ข้อ|ที่|มี|เป็น|ใน|ของ|และ|หรือ|ให้|จะ|ได้|เพราะ)$/,Q0=/^(ว่า|ได้|แล้ว|ๆ|ฯ|ๆๆ)$/;function tv(i){let t=i.length,e=Array(t+1).fill(1e9),n=Array(t+1).fill(0);e[0]=0;let s=a=>a===t||!$0.test(i[a])&&!K0.test(i[a-1]);for(let a=0;a<t;a++)if(!(e[a]>=1e9)){for(let l=a+1;l<=Math.min(t,a+J0);l++){if(!s(l))continue;let c=Z0.has(i.slice(a,l)),h=e[a]+(c?1:2.5*(l-a));(h<e[l]||h===e[l]&&c&&l-a>l-n[l])&&(e[l]=h,n[l]=a)}if(e[t]>=1e9&&a===t-1)return[i]}let r=[];for(let a=t;a>0;a=n[a])r.unshift(i.slice(n[a],a));let o=[];for(let a of r){let l=o[o.length-1];l&&(j0.test(l)||Q0.test(a))&&l.length+a.length<=11?o[o.length-1]=l+a:o.push(a)}return o}var ev=i=>{let t=document.createElement("span");t.className="th";let e=0,n=i.data,s=[];for(let o of n.matchAll(ru))o.index>e&&s.push([n.slice(e,o.index)]),tv(o[0]).forEach(a=>s.push([a,1])),e=o.index+o[0].length;e<n.length&&s.push([n.slice(e)]);let r="";s.forEach(([o,a],l)=>{if(!a){t.append(o);return}l&&s[l-1][1]&&t.append(document.createElement("wbr"));let c=document.createElement("span");c.textContent=o,t.append(c)}),i.replaceWith(t)};function su(i){let t=[],e=document.createTreeWalker(i,4);for(;e.nextNode();){let n=e.currentNode,s=n.parentElement;!s||s.closest(".th,textarea,select,option,script,style")||(n.data.match(ru)||[]).join("").length<9||t.push(n)}t.forEach(ev)}var Zl=i=>new MutationObserver(t=>{for(let e of t)for(let n of e.addedNodes)n.nodeType===1?su(n):n.nodeType===3&&n.parentElement&&!n.parentElement.closest(".th")&&su(n.parentElement)}).observe(i,{childList:!0,subtree:!0});function au({call:i,act:t,yes:e,say:n,esc:s,nl:r,watch:o,onExit:a}){let l=X=>document.getElementById(X),c=l("tp");o(c);let h="",f="",d=1,p="gate",g=null,x=null,m=null,u=(X,z,...st)=>t(X,()=>i(z,h,...st)),T=[["gate","\u0E40\u0E1B\u0E34\u0E14/\u0E1B\u0E34\u0E14"],["stu","\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19"],["grade","\u0E15\u0E23\u0E27\u0E08\u0E07\u0E32\u0E19"],["watch","\u0E40\u0E1D\u0E49\u0E32\u0E23\u0E30\u0E27\u0E31\u0E07"],["rep","\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19"]],S=(X,z)=>c.querySelectorAll(X).forEach(st=>st.onclick=()=>z(st)),b=()=>{h="",g=null,c.classList.remove("on"),c.innerHTML="",a()},L=X=>g.tdef.ws[X].title.split(" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08")[0],A=()=>Object.keys(g.tdef.ws).sort((X,z)=>parseInt(L(X).replace(/\D+/,""))-parseInt(L(z).replace(/\D+/,"")));async function C(){c.classList.add("on");let X=await t("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07",()=>i("rooms"));if(!X)return b();c.innerHTML='<div class="tw"><div class="th1"><b>\u0E2B\u0E19\u0E49\u0E32\u0E04\u0E23\u0E39</b><button data-x>\u0E2D\u0E2D\u0E01</button></div>'+(X.length?"<h2>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07</h2>"+X.map(z=>'<button class="tc" data-r="'+s(z.room)+'"><b>'+s(z.room)+"</b><span>"+z.count+" \u0E04\u0E19</span></button>").join(""):'<div class="ex"><strong>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19</strong><p>\u0E40\u0E1B\u0E34\u0E14\u0E44\u0E1F\u0E25\u0E4C\u0E0A\u0E35\u0E15 \u0E41\u0E17\u0E47\u0E1A \u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D \u0E41\u0E25\u0E49\u0E27\u0E43\u0E2A\u0E48\u0E2B\u0E49\u0E2D\u0E07 \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48 \u0E41\u0E25\u0E30\u0E0A\u0E37\u0E48\u0E2D-\u0E2A\u0E01\u0E38\u0E25 \u0E2B\u0E19\u0E36\u0E48\u0E07\u0E04\u0E19\u0E15\u0E48\u0E2D\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E41\u0E16\u0E27 \u0E43\u0E2A\u0E48\u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E1B\u0E38\u0E48\u0E21\u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07</p></div><button class="go" data-again>\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button>')+"</div>",S("[data-x]",b),S("[data-again]",C),S("[data-r]",z=>{f=z.dataset.r,F()})}async function F(X){let z=await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2B\u0E49\u0E2D\u0E07","tData",f,d);return z?(g=z,X||(m=null,x=null),w(),g):g||C()}let v=()=>{let X=[];return g.students.forEach(z=>{A().forEach(st=>{z.ws[st]&&z.ws[st].status==="wait"&&X.push({s:z,k:st})}),z.exam&&z.exam.done&&z.exam.wscore==null&&X.push({s:z})}),X},y=()=>g.students.filter(X=>{let z=X.exam&&X.exam.flags;return z&&(z.leave||z.paste||z.timeout>=5)});function w(){let X=c.scrollTop,z={grade:v().length,watch:y().length};c.innerHTML='<div class="tw"><div class="th1"><b>\u0E2B\u0E19\u0E49\u0E32\u0E04\u0E23\u0E39 '+s(f)+'</b><button data-rm>\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2B\u0E49\u0E2D\u0E07</button><button data-x>\u0E2D\u0E2D\u0E01</button></div><div class="un">'+[1,2,3,4,5,6,7].map(st=>'<button data-u="'+st+'" aria-label="\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+st+'" aria-pressed="'+(st===d)+'">'+st+"</button>").join("")+'</div><div class="tt">'+T.map(st=>'<button data-t="'+st[0]+'" aria-pressed="'+(st[0]===p)+'">'+st[1]+(z[st[0]]?" "+z[st[0]]:"")+"</button>").join("")+'</div><div id="tb">'+(m?m():{gate:$,stu:Y,grade:yt,watch:Dt,rep:_t}[p]())+"</div></div>",c.scrollTop=X,S("[data-x]",b),S("[data-rm]",C),S("[data-u]",st=>{d=+st.dataset.u,F()}),S("[data-t]",st=>{p=st.dataset.t,m=null,w(),p==="rep"&&!x&&ut()}),H()}let H=()=>{},G=X=>{m=X,w(),c.scrollTop=0},J='<button class="bk" data-b>\u0E01\u0E25\u0E31\u0E1A</button>',et=(X,z,st,mt)=>'<button class="tc sw2" role="switch" aria-checked="'+!!z+'" data-s="'+X+'"><span class="k"></span><b>'+s(st)+"</b><span>"+(z?"\u0E40\u0E1B\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48":"\u0E1B\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48")+(mt?" "+s(mt):"")+"</span></button>";function $(){let X=g.gates,z=A(),st=g.parts||{},mt=Et=>z.filter(P=>(st[P]||(z.indexOf(P)<z.length/2?1:2))===Et).map(L).join(" \u0E41\u0E25\u0E30 ");return H=()=>{S("[data-s]",async Et=>{let P=Et.dataset.s;await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","tSet",f,{[P]:!X[P]},d)&&F(1)}),S("[data-all]",async()=>{await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","tSet",f,{p1:!0,p2:!0,exam:!0},d)&&F(1)}),S("[data-cd]",async()=>{await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","tSet",f,{code:l("cd").value.trim()},d)&&(await F(1),n("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27"))}),S("[data-an]",async()=>{await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","tSet",f,{ann:l("an").value.trim()},d)&&(await F(1),n("\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E41\u0E25\u0E49\u0E27"))}),S("[data-ex]",async()=>{let Et=await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E38\u0E1B\u0E04\u0E30\u0E41\u0E19\u0E19\u0E25\u0E07\u0E0A\u0E35\u0E15","tExport",f);Et&&n("\u0E2A\u0E23\u0E38\u0E1B\u0E41\u0E25\u0E49\u0E27 "+Et.rows+" \u0E04\u0E19 \u0E14\u0E39\u0E17\u0E35\u0E48\u0E41\u0E17\u0E47\u0E1A "+Et.name,5e3)}),S("[data-fx]",async()=>{let Et=await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E41\u0E17\u0E47\u0E1A","tFixTab");Et&&n(Et.made?"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E41\u0E17\u0E47\u0E1A \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A \u0E41\u0E25\u0E49\u0E27":"\u0E21\u0E35\u0E41\u0E17\u0E47\u0E1A \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A \u0E2D\u0E22\u0E39\u0E48\u0E41\u0E25\u0E49\u0E27",4e3)})},"<h2>\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+d+"</h2>"+et("p1",X.p1,mt(1)||"\u0E43\u0E1A\u0E07\u0E32\u0E19\u0E15\u0E2D\u0E19\u0E17\u0E35\u0E48 1")+et("p2",X.p2,mt(2)||"\u0E43\u0E1A\u0E07\u0E32\u0E19\u0E15\u0E2D\u0E19\u0E17\u0E35\u0E48 2")+et("exam",X.exam,"\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22")+(X.p1&&X.p2&&X.exam?"":'<button class="go alt" data-all>\u0E40\u0E1B\u0E34\u0E14\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22</button>')+"<h2>\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E49\u0E2D\u0E07 \u0E43\u0E0A\u0E49\u0E01\u0E31\u0E1A\u0E17\u0E38\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22</h2>"+et("showKey",X.showKey,"\u0E43\u0E2B\u0E49\u0E14\u0E39\u0E40\u0E09\u0E25\u0E22\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E2D\u0E1A","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E17\u0E38\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E2A\u0E2D\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08")+'<label class="f">\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E2D\u0E1A \u0E40\u0E27\u0E49\u0E19\u0E27\u0E48\u0E32\u0E07 = \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E49<span class="il"><input id="cd" value="'+s(X.code)+'"><button data-cd>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01</button></span></label><label class="f">\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E16\u0E36\u0E07\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19<span class="il"><input id="an" value="'+s(X.ann)+'"><button data-an>\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28</button></span></label><h2>\u0E04\u0E30\u0E41\u0E19\u0E19\u0E41\u0E25\u0E30\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A</h2><button class="go alt" data-ex>\u0E2A\u0E23\u0E38\u0E1B\u0E04\u0E30\u0E41\u0E19\u0E19\u0E17\u0E38\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E25\u0E07\u0E0A\u0E35\u0E15</button><button class="go alt" data-fx>'+(g.fixTab?"\u0E21\u0E35\u0E41\u0E17\u0E47\u0E1A \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A \u0E43\u0E19\u0E0A\u0E35\u0E15\u0E41\u0E25\u0E49\u0E27":"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E41\u0E17\u0E47\u0E1A \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A \u0E43\u0E19\u0E0A\u0E35\u0E15")+"</button>"}let ot=X=>X===""||X==null?"":X;function Y(){return H=()=>S("[data-n]",X=>G(()=>ct(+X.dataset.n))),g.students.map(X=>{let z=A(),st=z.filter(P=>X.ws[P]),mt=st.filter(P=>X.ws[P].status==="ok"),Et=X.exam;return'<button class="tc" data-n="'+X.no+'"><b>'+X.no+". "+s(X.name)+"</b><span>"+(!X.started&&!st.length&&!Et?X.hasPin?"\u0E15\u0E31\u0E49\u0E07 PIN \u0E41\u0E25\u0E49\u0E27 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E04\u0E22\u0E40\u0E02\u0E49\u0E32":"\u0E43\u0E1A\u0E07\u0E32\u0E19 "+st.length+"/"+z.length+(mt.length?" \u0E44\u0E14\u0E49 "+mt.reduce((P,le)=>P+ +X.ws[le].score,0)+"/"+mt.length*10:"")+" \xB7 \u0E2A\u0E2D\u0E1A "+(Et?Et.done?Et.mc+"/30"+(Et.wscore!=null?" \u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 "+Et.wscore:""):"\u0E16\u0E36\u0E07\u0E02\u0E49\u0E2D "+Et.i:"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2A\u0E2D\u0E1A"))+(X.extra>1?" \xB7 \u0E40\u0E27\u0E25\u0E32 1.5 \u0E40\u0E17\u0E48\u0E32":"")+"</span></button>"}).join("")||'<p class="sm">\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D</p>'}function ct(X){let z=g.students.find(Et=>Et.no===X),st=[["note","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E08\u0E14\u0E01\u0E48\u0E2D\u0E19\u0E01\u0E25\u0E32\u0E07\u0E20\u0E32\u0E04",5],["note2","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E08\u0E14\u0E2B\u0E25\u0E31\u0E07\u0E01\u0E25\u0E32\u0E07\u0E20\u0E32\u0E04",5],["mid","\u0E2A\u0E2D\u0E1A\u0E01\u0E25\u0E32\u0E07\u0E20\u0E32\u0E04 \u0E04\u0E30\u0E41\u0E19\u0E19\u0E14\u0E34\u0E1A",g.full.mid],["fin","\u0E2A\u0E2D\u0E1A\u0E1B\u0E25\u0E32\u0E22\u0E20\u0E32\u0E04 \u0E04\u0E30\u0E41\u0E19\u0E19\u0E14\u0E34\u0E1A",g.full.fin]],mt=async Et=>{let P=await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","tStudent",f,X,Et);return P&&await F(1),P};return H=()=>{S("[data-b]",()=>G(null)),S("[data-sv]",async()=>{let Et={};for(let[P,le,Pt]of st){let Tt=l("f_"+P).value.trim();if(Tt!==""&&(isNaN(+Tt)||+Tt<0||Pt&&+Tt>Pt))return n(le+" \u0E15\u0E49\u0E2D\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07 0 \u0E16\u0E36\u0E07 "+(Pt||"\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21"),3500);String(ot(z[P]))!==Tt&&(Et[P]=Tt===""?null:+Tt)}if(!Object.keys(Et).length)return n("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E41\u0E01\u0E49\u0E04\u0E30\u0E41\u0E19\u0E19");await mt(Et)&&n("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19\u0E41\u0E25\u0E49\u0E27")}),S("[data-s]",()=>mt({extra:z.extra>1?1:1.5})),S("[data-pn]",async()=>{await e("\u0E25\u0E49\u0E32\u0E07 PIN \u0E02\u0E2D\u0E07 "+z.name+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E08\u0E30\u0E15\u0E31\u0E49\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E15\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E23\u0E31\u0E49\u0E07\u0E16\u0E31\u0E14\u0E44\u0E1B","\u0E25\u0E49\u0E32\u0E07 PIN","\u0E44\u0E21\u0E48\u0E25\u0E49\u0E32\u0E07")&&await mt({resetPin:!0})&&n("\u0E25\u0E49\u0E32\u0E07 PIN \u0E41\u0E25\u0E49\u0E27")})},J+"<h2>"+z.no+". "+s(z.name)+"</h2>"+st.map(([Et,P,le])=>'<label class="f">'+P+(le?" \u0E40\u0E15\u0E47\u0E21 "+le:"")+'<input id="f_'+Et+'" inputmode="decimal" value="'+s(ot(z[Et]))+'"></label>').join("")+'<button class="go" data-sv>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19</button>'+et("extra",z.extra>1,"\u0E43\u0E2B\u0E49\u0E40\u0E27\u0E25\u0E32\u0E2A\u0E2D\u0E1A 1.5 \u0E40\u0E17\u0E48\u0E32")+'<button class="go alt" data-pn>\u0E25\u0E49\u0E32\u0E07 PIN \u0E43\u0E2B\u0E49\u0E15\u0E31\u0E49\u0E07\u0E43\u0E2B\u0E21\u0E48</button>'}function yt(){let X=v(),z=X.filter(st=>!(st.k?st.s.ws[st.k].ai:st.s.exam.ai)).length;return H=()=>{S("[data-i]",st=>{let mt=X[st.dataset.i];G(()=>lt(mt.s.no,mt.k))}),S("[data-ai]",pt)},(X.length&&g.hasKey&&z?'<button class="go alt" data-ai>\u0E43\u0E2B\u0E49 AI \u0E40\u0E2A\u0E19\u0E2D\u0E04\u0E30\u0E41\u0E19\u0E19 '+z+" \u0E07\u0E32\u0E19</button>":"")+(X.length?X.map((st,mt)=>{let Et=st.k?st.s.ws[st.k]:st.s.exam;return'<button class="tc" data-i="'+mt+'"><b>'+st.s.no+". "+s(st.s.name)+"</b><span>"+(st.k?L(st.k)+" \u0E0A\u0E38\u0E14 "+Et.set+(Et.tries>1?" \u0E2A\u0E48\u0E07\u0E04\u0E23\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48 "+Et.tries:""):"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E17\u0E49\u0E32\u0E22\u0E2A\u0E2D\u0E1A")+(Et.ai?" \xB7 AI \u0E40\u0E2A\u0E19\u0E2D\u0E41\u0E25\u0E49\u0E27":"")+"</span></button>"}).join(""):'<p class="sm">\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E19\u0E35\u0E49\u0E44\u0E21\u0E48\u0E21\u0E35\u0E07\u0E32\u0E19\u0E23\u0E2D\u0E15\u0E23\u0E27\u0E08</p>')}async function pt(){let X=0;for(;;){let z=await u("AI \u0E01\u0E33\u0E25\u0E31\u0E07\u0E2D\u0E48\u0E32\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A \u0E40\u0E2A\u0E23\u0E47\u0E08\u0E41\u0E25\u0E49\u0E27 "+X+" \u0E07\u0E32\u0E19","tAiRoom",f,d);if(!z)break;if(X+=z.done,!z.left||!z.done&&z.error){z.error&&n(z.error,5e3);break}}await F(),X&&n("AI \u0E40\u0E2A\u0E19\u0E2D\u0E04\u0E30\u0E41\u0E19\u0E19 "+X+" \u0E07\u0E32\u0E19 \u0E40\u0E1B\u0E34\u0E14\u0E14\u0E39\u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E35\u0E25\u0E30\u0E07\u0E32\u0E19",4e3)}let Ft=(X,z,st)=>"m"+X+"_"+z.id+(st==null?"":"_"+st),qt=X=>'<p class="ans">'+(String(X||"").trim()?r(X):"\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E15\u0E2D\u0E1A")+"</p>",Q=(X,z,st)=>X.parts.map(mt=>{let Et=P=>st[Ft(z,mt,P)];return mt.t==="text"||mt.t==="line"?"<p><b>"+s(mt.q)+"</b></p>"+qt(Et()):mt.t==="table"?mt.rows.map((P,le)=>'<div class="rw"><b>'+s(isNaN(+P)?P:"\u0E02\u0E49\u0E2D "+P)+"</b>"+mt.cols.map((Pt,Tt)=>'<p class="sm">'+s(Pt[0])+"</p>"+qt(Et(le+"_"+Tt))).join("")+"</div>").join(""):mt.t==="tree"||mt.t==="letter"?mt.fields.map(P=>'<p class="sm">'+s(P[1])+"</p>"+qt(Et(P[0]))).join(""):mt.t==="chat"?"<p>"+s(mt.msg)+"</p>"+qt(Et("type"))+qt(Et("reply")):""}).join("");function lt(X,z){let st=g.students.find(Pt=>Pt.no===X),mt=z?st.ws[z]:st.exam;if(!mt||(z?mt.status!=="wait":mt.wscore!=null))return m=null,yt();let Et=z?g.tdef.ws[z].sets[mt.set]:g.tdef.w[mt.wset],P=mt.ai||{items:[],reasons:[]},le=z?"pts":"max";return H=()=>{S("[data-b]",()=>G(null));let Pt=()=>{let Tt=[...c.querySelectorAll(".gsc")],Bt=Tt.map((Ut,E)=>Ut.value.trim()===""?NaN:+Ut.value),se=Bt.some((Ut,E)=>isNaN(Ut)||Ut<0||Ut>+Tt[E].dataset.max);return l("sum").textContent=se?"":"\u0E23\u0E27\u0E21 "+Math.round(Bt.reduce((Ut,E)=>Ut+E,0)*100)/100+" \u0E40\u0E15\u0E47\u0E21 10",se?null:Bt};c.querySelectorAll(".gsc").forEach(Tt=>Tt.oninput=Pt),S("[data-q]",Tt=>{let Bt=Tt.closest(".gr").querySelector(".gsc");Bt.value=Tt.dataset.q,Pt()}),Pt(),S("[data-ok]",async()=>{let Tt=Pt();if(!Tt)return n("\u0E43\u0E2A\u0E48\u0E04\u0E30\u0E41\u0E19\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A\u0E17\u0E38\u0E01\u0E0A\u0E48\u0E2D\u0E07 \u0E41\u0E25\u0E30\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21",3500);let Bt=Math.round(Tt.reduce((_,W)=>_+W,0)*100)/100,se=v().findIndex(_=>_.s.no===X&&_.k===z);if(!await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19","tGrade",f,X,z?"ws":"w",z||null,Bt,l("fb").value.trim(),z?Tt:null,d))return;await F(1);let Ut=v(),E=Ut[Math.min(se,Ut.length-1)];n("\u0E43\u0E2B\u0E49 "+Bt+" \u0E04\u0E30\u0E41\u0E19\u0E19\u0E41\u0E25\u0E49\u0E27"),G(E?()=>lt(E.s.no,E.k):null)}),S("[data-re]",async()=>{await e("\u0E2A\u0E48\u0E07\u0E04\u0E37\u0E19\u0E43\u0E2B\u0E49 "+st.name+" \u0E41\u0E01\u0E49\u0E41\u0E25\u0E49\u0E27\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21","\u0E2A\u0E48\u0E07\u0E04\u0E37\u0E19","\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19")&&await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E37\u0E19","tGrade",f,X,"unlock",z,null,l("fb").value.trim(),null,d)&&(m=null,await F(1),n("\u0E2A\u0E48\u0E07\u0E04\u0E37\u0E19\u0E41\u0E25\u0E49\u0E27"))}),S("[data-a1]",async()=>{let Tt=await u("AI \u0E01\u0E33\u0E25\u0E31\u0E07\u0E2D\u0E48\u0E32\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A","tAi",f,X,z?"ws":"w",z||null,d);Tt&&(mt.ai={items:Tt.items,reasons:Tt.reasons,fb:Tt.fb},w())})},J+"<h2>"+st.no+". "+s(st.name)+'</h2><p class="sm">'+(z?s(g.tdef.ws[z].title)+" \u0E0A\u0E38\u0E14 "+mt.set:"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E17\u0E49\u0E32\u0E22\u0E2A\u0E2D\u0E1A \u0E1B\u0E23\u0E19\u0E31\u0E22\u0E44\u0E14\u0E49 "+mt.mc+"/30")+"</p>"+(g.hasKey?'<button class="go alt" data-a1>\u0E43\u0E2B\u0E49 AI \u0E40\u0E2A\u0E19\u0E2D\u0E04\u0E30\u0E41\u0E19\u0E19</button>':"")+Et.map((Pt,Tt)=>'<section class="ex gr"><strong>'+s(z?Pt.h:"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E17\u0E35\u0E48 "+(Tt+1))+"</strong>"+(z?(Pt.say?"<p>"+r(Pt.say)+"</p>":"")+(Pt.lead?'<p class="sm">'+r(Pt.lead)+"</p>":"")+Q(Pt,Tt,mt.ans||{}):"<p>"+r(Pt.scen)+"</p>"+Pt.subs.map((Bt,se)=>"<p><b>"+s(Bt.q)+"</b></p>"+qt((mt.wans||{})[Tt+"_"+se])).join(""))+(Pt.rub?"<details><summary>\u0E40\u0E01\u0E13\u0E11\u0E4C\u0E43\u0E2B\u0E49\u0E04\u0E30\u0E41\u0E19\u0E19</summary><p>"+r(Pt.rub)+"</p></details>":"")+'<label class="f">\u0E04\u0E30\u0E41\u0E19\u0E19 \u0E40\u0E15\u0E47\u0E21 '+Pt[le]+'<span class="il"><input class="gsc" inputmode="decimal" data-max="'+Pt[le]+'" value="'+s(ot(P.items[Tt]))+'"><button data-q="'+Pt[le]+'">\u0E40\u0E15\u0E47\u0E21</button></span></label>'+(P.reasons[Tt]?'<p class="sm">AI: '+s(P.reasons[Tt])+"</p>":"")+"</section>").join("")+'<label class="f">\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2B\u0E47\u0E19\u0E16\u0E36\u0E07\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19 \u0E44\u0E21\u0E48\u0E43\u0E2A\u0E48\u0E01\u0E47\u0E44\u0E14\u0E49<textarea id="fb" rows="2">'+s(P.fb||"")+'</textarea></label><p class="sum" id="sum"></p><button class="go" data-ok>\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E30\u0E41\u0E19\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E44\u0E1B\u0E07\u0E32\u0E19\u0E16\u0E31\u0E14\u0E44\u0E1B</button>'+(z?'<button class="go alt" data-re>\u0E2A\u0E48\u0E07\u0E04\u0E37\u0E19\u0E43\u0E2B\u0E49\u0E41\u0E01\u0E49</button>':"")}function Dt(){H=()=>{};let X=y();return X.length?X.map(z=>{let st=z.exam.flags;return'<div class="tc"><b>'+z.no+". "+s(z.name)+"</b><span>\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A "+(st.leave||0)+" \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E1E\u0E22\u0E32\u0E22\u0E32\u0E21\u0E27\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21 "+(st.paste||0)+" \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32 "+(st.timeout||0)+" \u0E02\u0E49\u0E2D</span></div>"}).join("")+'<p class="sm">\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E39\u0E1E\u0E34\u0E08\u0E32\u0E23\u0E13\u0E32\u0E40\u0E2D\u0E07 \u0E23\u0E30\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E15\u0E31\u0E14\u0E04\u0E30\u0E41\u0E19\u0E19</p>':'<p class="sm">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E14\u0E39</p>'}async function ut(){let X=await u("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E17\u0E33\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19","tReport",f,d);X&&(x=X,p==="rep"&&w())}function _t(){if(H=()=>S("[data-l]",ut),!x)return'<button class="go alt" data-l>\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19</button>';if(!x.n)return'<p class="sm">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E04\u0E23\u0E2A\u0E2D\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E19\u0E35\u0E49\u0E40\u0E2A\u0E23\u0E47\u0E08</p>';let X={};return x.items.forEach(z=>{let st=X[z.tp]=X[z.tp]||{n:0,r:0};st.n+=z.n,st.r+=z.right}),"<h2>\u0E1B\u0E23\u0E19\u0E31\u0E22\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22 "+x.avg+"% \u0E08\u0E32\u0E01 "+x.n+" \u0E04\u0E19</h2>"+Object.keys(X).filter(z=>X[z].n).map(z=>[z,Math.round(X[z].r/X[z].n*100)]).sort((z,st)=>z[1]-st[1]).map(([z,st])=>'<div class="tc"><b>'+s(x.topics[z])+'</b><i class="br"><u style="width:'+st+'%"></u></i><span>\u0E16\u0E39\u0E01 '+st+"%</span></div>").join("")+"<h2>\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E16\u0E39\u0E01\u0E19\u0E49\u0E2D\u0E22\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14</h2>"+x.items.filter(z=>z.n).sort((z,st)=>z.right/z.n-st.right/st.n).slice(0,8).map(z=>'<div class="tc"><b>'+s(z.q)+"</b><span>\u0E16\u0E39\u0E01 "+z.right+" \u0E08\u0E32\u0E01 "+z.n+" \u0E04\u0E19</span></div>").join("")}return{start(X){h=X,f="",d=1,p="gate",g=null,m=null,C()},get on(){return!!h}}}var Mn={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t==null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}};var Gn=!window.API,ks=null,Ki=i=>{ks=i,Gn||Mn.set("civic-tok",i)};Gn||(ks=Mn.get("civic-tok"));var Ta=i=>new Promise(t=>setTimeout(t,i));async function li(i,...t){if(Gn){await Ta(window.NOR?0:180);let n=JSON.parse(JSON.stringify(window.DEMO_SRV(JSON.stringify({fn:i,a:t}))));if(n.e)throw new Error(n.e);return n.r}let e;for(let n=0;n<3;n++)try{let s=new AbortController,r=setTimeout(()=>s.abort(),35e3),o=await fetch(window.API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:i,a:t}),signal:s.signal});clearTimeout(r);let a=await o.json();if(a.e)throw e=new Error(a.e),e.srv=1,e;return a.r}catch(s){if(s.srv)throw s;if(e=s,nv[i])break;await Ta(900*(n+1))}throw new Error("\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E23\u0E30\u0E1A\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E0A\u0E47\u0E01\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}var nv={wsSubmit:1,bonusAnswer:1},Ae=(i,...t)=>li(i,ks,...t),$i=[],wa=!1,Ea=()=>{},ou=i=>Ea=i,Aa=(...i)=>{$i.push(i),iv()};async function iv(){if(!wa){for(wa=!0;$i.length;)try{await Ae(...$i[0]),$i.shift(),Ea(!0)}catch(i){if(i.srv||Gn){$i=[],Ea(!1,i.message);break}Ea(!1,"\u0E40\u0E19\u0E47\u0E15\u0E2B\u0E25\u0E38\u0E14 \u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E43\u0E2B\u0E21\u0E48"),await Ta(2500)}wa=!1}}var Jl=async()=>{for(;$i.length||wa;)await Ta(120)},lu=()=>{$i=[]};var Dn=window.PUB,Ra="\u0E01\u0E02\u0E04\u0E07\u0E08",ze=6,ci=3,$l=200,it=i=>document.getElementById(i),hi=matchMedia("(prefers-reduced-motion:reduce)").matches,Rt=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bn=i=>new Promise(t=>setTimeout(t,i)),ui=i=>Rt(i).replace(/\n/g,"<br>"),ji=["\u0E22\u0E48\u0E32\u0E19\u0E15\u0E25\u0E32\u0E14","\u0E22\u0E48\u0E32\u0E19\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E27\u0E31\u0E14","\u0E22\u0E48\u0E32\u0E19\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33","\u0E25\u0E32\u0E19\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07"],sv={b:[["b1","\u0E2B\u0E19\u0E49\u0E32\u0E21\u0E49\u0E32\u0E2A\u0E31\u0E49\u0E19"],["b2","\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E01"],["b3","\u0E23\u0E2D\u0E07\u0E17\u0E23\u0E07\u0E2A\u0E31\u0E49\u0E19"]],g:[["g1","\u0E1A\u0E4A\u0E2D\u0E1A"],["g2","\u0E2B\u0E32\u0E07\u0E21\u0E49\u0E32"],["g3","\u0E40\u0E1B\u0E35\u0E22\u0E04\u0E39\u0E48"]]},cu=["#f1d2b6","#dcb08a","#b8835c","#7d5236"],hu=["#2f6fd0","#ee6a9c","#f0b429","#3f9e63","#7f5cc8"],rv={mind:"\u0E21\u0E32\u0E22\u0E14\u0E4C",phum:"\u0E20\u0E39\u0E21\u0E34",nam:"\u0E19\u0E49\u0E33",praew:"\u0E41\u0E1E\u0E23\u0E27",ton:"\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27"},av=["\u0E2A\u0E34\u0E48\u0E07\u0E40\u0E2A\u0E1E\u0E15\u0E34\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21","\u0E01\u0E32\u0E23\u0E17\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07"],Ne={h:"b1",s:1,b:0},uu=i=>{i&&(/^[bg][123]$/.test(i.h)&&(Ne.h=i.h),cu[i.s]&&(Ne.s=i.s),hu[i.b]&&(Ne.b=i.b))};try{uu(JSON.parse(Mn.get("civic-look")||"{}"))}catch{}function fu(i){let t=null,e="1",n={},s=0,r=0,o=!1,a=!1,l,c,h=it("sheet");[h,it("dlg"),it("say"),it("wait")].forEach(Zl);let f=()=>i.sheet(h.classList.contains("on")?h.offsetHeight+d:0),d=0;if(new ResizeObserver(f).observe(h),window.visualViewport){let R=visualViewport,I=()=>{d=Math.max(0,Math.round(innerHeight-R.height-R.offsetTop)),h.style.bottom=d+"px",document.documentElement.style.setProperty("--vh",R.height+"px"),f()};R.addEventListener("resize",I),R.addEventListener("scroll",I),I()}let p=(R,I="")=>{h.className="on "+I,h.innerHTML=R,f();let D=it("sc");D&&(D.scrollTop=0)},g=()=>{clearInterval(r),i.kind===2?p('<div id="sc"><h1>\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32</h1></div>',"walk"):(h.className="",f())},x=(R,I=2e3)=>{it("say").textContent=R,it("say").classList.add("on"),clearTimeout(l),I&&(l=setTimeout(()=>it("say").classList.remove("on"),I))},m=()=>it("say").classList.remove("on"),u=(R,I,D,B=ze)=>{it("prog").textContent=R,it("zn").textContent=I||"",it("dots").innerHTML=D===void 0?"":Array.from({length:B},(Z,j)=>'<i class="'+(j<D?"on":"")+'"></i>').join("")},T=(R,I,D)=>new Promise(B=>{let Z=it("dlg");Z.innerHTML="<div><p>"+Rt(R)+'</p><div class="two"><button class="go alt">'+Rt(D)+'</button><button class="go">'+Rt(I)+"</button></div></div>",Z.classList.add("on");let[j,xt]=Z.querySelectorAll("button");xt.focus();let ht=$t=>{Z.classList.remove("on"),B($t)};xt.onclick=()=>ht(!0),j.onclick=()=>ht(!1)}),S,b=R=>{let I=it("wait");clearTimeout(S),I.classList.toggle("on",!!R),R&&(I.children[0].textContent=R.replace(/…$/,""),I.children[2].textContent="\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48",S=setTimeout(()=>I.children[2].textContent="\u0E19\u0E32\u0E19\u0E01\u0E27\u0E48\u0E32\u0E1B\u0E01\u0E15\u0E34\u0E19\u0E34\u0E14\u0E2B\u0E19\u0E48\u0E2D\u0E22 \u0E2D\u0E22\u0E48\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E07\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49",6e3))},L=async(R,I,D)=>{let B=0,Z=!1,j=setInterval(()=>{if(D!==s){clearInterval(j),Z&&b(),Z=!1;return}B=i.walking()?0:B+1,B>4&&!Z&&(Z=!0,b(I))},200);try{await R}finally{clearInterval(j),Z&&b()}},A=async(R,I)=>{if(!o){o=!0,b(R);try{let D=await I();if(D&&D.ok===!1)throw new Error(D.error||"\u0E17\u0E33\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");return D}catch(D){return/เข้าระบบใหม่/.test(D.message)&&(Ki(null),J()),/เข้าหน้าครูใหม่/.test(D.message)&&it("tp").classList.contains("on")&&(it("tp").classList.remove("on"),et()),x(D.message,4200),null}finally{o=!1,b()}}},C=R=>R===s,F=(R,I)=>{let D=it("view");D.textContent=R,D.hidden=!R,D.onclick=I},v=()=>i.low?F(i.low()?"\u0E20\u0E32\u0E1E: \u0E40\u0E1A\u0E32":"\u0E20\u0E32\u0E1E: \u0E2A\u0E27\u0E22",()=>{i.low(!i.low()),v()}):F(""),y=R=>{let I=Dn.C[R]||["",""],D=it("big"),B=D.querySelector("img");B.src="img/"+R+".jpg",B.alt=I[0],D.querySelector("div").textContent=I[0]+" \u0E20\u0E32\u0E1E: "+I[1],D.classList.add("on")};it("big").querySelector("button").onclick=()=>it("big").classList.remove("on");let w=(R,I="ph")=>'<button class="'+I+'" data-ph="'+R+'" aria-label="\u0E14\u0E39\u0E20\u0E32\u0E1E '+Rt((Dn.C[R]||[""])[0])+'" style="background-image:url(img/'+R+'.jpg)"><span>\u0E41\u0E15\u0E30\u0E02\u0E22\u0E32\u0E22</span></button>';h.addEventListener("click",R=>{let I=R.target.closest("[data-ph]");I&&y(I.dataset.ph)}),addEventListener("pointerdown",R=>{i.walking()&&!R.target.closest("button")&&i.fast()}),ou((R,I)=>{it("net").textContent=R?"":I,it("net").classList.toggle("on",!R)}),document.addEventListener("visibilitychange",()=>{document.hidden&&a&&(Aa("examFlag",+e,"leave"),setTimeout(()=>x("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A \u0E23\u0E30\u0E1A\u0E1A\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E39\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E25\u0E49\u0E27",4e3),400))}),h.addEventListener("paste",R=>{R.target.matches("textarea,input[type=text]")&&(R.preventDefault(),x("\u0E27\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E14\u0E49\u0E27\u0E22\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E19\u0E30",2600),a&&Aa("examFlag",+e,"paste"))});let H=R=>{n.at=Date.now(),n.look={...Ne},t&&!Gn&&Mn.set("civic-d:"+t.id,JSON.stringify(n)),clearTimeout(c),t&&!t.trial&&(c=setTimeout(()=>Ae("save",{...n,created:!0,house:n.house||{},exp:t.exp}).catch(()=>{}),R?50:15e3))},G=/[?&]test\b/.test(location.search)?'<p class="sm">\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E17\u0E14\u0E25\u0E2D\u0E07 \u0E43\u0E0A\u0E49\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E41\u0E25\u0E30 PIN \u0E02\u0E2D\u0E07\u0E0A\u0E35\u0E15\u0E17\u0E14\u0E2A\u0E2D\u0E1A</p>':"";async function J(){s++,a=!1,t=null,lu(),i.home(),u("\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E2A31101 \u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07"),v();let R='<div class="two"><button class="go alt" id="bt">\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E04\u0E23\u0E39</button><button class="go" id="b1" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19</button></div>';b("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07");let I;try{I=await li("rooms"),b()}catch(Z){b(),p('<div id="sc"><h1>\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</h1><p class="sm">'+Rt(Z.message)+'</p></div><button class="go" id="b1">\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</button>'),it("b1").onclick=J;return}p('<div id="sc"><h1>\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07</h1>'+G+'<label class="f">\u0E2B\u0E49\u0E2D\u0E07<select id="rm"><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07</option>'+I.map(Z=>"<option>"+Rt(Z.room)+"</option>").join("")+'</select></label><label class="f">\u0E0A\u0E37\u0E48\u0E2D<select id="nm" disabled><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19</option></select></label><label class="f">PIN 4 \u0E2B\u0E25\u0E31\u0E01<input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" disabled></label><p class="sm" id="hint">'+(I.length?"":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E2A\u0E48\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E43\u0E19\u0E0A\u0E35\u0E15")+"</p></div>"+R);let D=[],B=()=>{let Z=D.find(xt=>xt.no==it("nm").value);it("pin").disabled=!Z,it("hint").textContent=Z?Z.hasPin?"\u0E43\u0E0A\u0E49 PIN \u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07\u0E44\u0E27\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01 \u0E16\u0E49\u0E32\u0E25\u0E37\u0E21\u0E43\u0E2B\u0E49\u0E1A\u0E2D\u0E01\u0E04\u0E23\u0E39":"\u0E40\u0E02\u0E49\u0E32\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01 \u0E15\u0E31\u0E49\u0E07 PIN \u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 4 \u0E2B\u0E25\u0E31\u0E01\u0E17\u0E35\u0E48\u0E08\u0E33\u0E44\u0E14\u0E49":"";let j=Z&&/^\d{4}$/.test(it("pin").value);it("b1").disabled=!j,it("b1").textContent=it("rm").value?Z?j?"\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E43\u0E2A\u0E48 PIN 4 \u0E2B\u0E25\u0E31\u0E01":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D\u0E01\u0E48\u0E2D\u0E19":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19"};it("rm").onchange=async()=>{D=[];let Z=it("rm").value;if(Z){let j=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u2026",()=>li("roster",Z));if(!j)return;D=j}it("nm").innerHTML='<option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D</option>'+D.map(j=>'<option value="'+j.no+'">'+j.no+". "+Rt(j.name)+"</option>").join(""),it("nm").disabled=!D.length,B()},it("nm").onchange=B,it("pin").oninput=B,it("b1").onclick=async()=>{let Z=D.find(xt=>xt.no==it("nm").value);if(!Z||!Z.hasPin&&!await T("\u0E15\u0E31\u0E49\u0E07 PIN "+it("pin").value+" \u0E43\u0E2B\u0E49 "+Z.name+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E08\u0E33\u0E44\u0E27\u0E49\u0E43\u0E0A\u0E49\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21","\u0E43\u0E0A\u0E48 \u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E41\u0E01\u0E49\u0E01\u0E48\u0E2D\u0E19"))return;let j=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u2026",()=>li("login",it("rm").value,Z.no,it("pin").value));j&&(Ki(j.token),pt())},it("bt").onclick=()=>{et(),Gn&&(it("pin").value=window.DEMO_PIN)}}function et(){p('<div id="sc"><h1>\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E04\u0E23\u0E39</h1>'+G+'<label class="f">PIN \u0E04\u0E23\u0E39<input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></label><p class="sm">\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07\u0E44\u0E27\u0E49\u0E43\u0E19\u0E0A\u0E35\u0E15 \u0E41\u0E17\u0E47\u0E1A \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32 \u0E0A\u0E48\u0E2D\u0E07 PIN \u0E04\u0E23\u0E39</p></div><button class="go" id="b1">\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E04\u0E23\u0E39</button><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A</button><button class="go alt" id="b2">\u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19\u0E40\u0E2D\u0E07</button></div>'),it("bx").onclick=J,it("b2").onclick=()=>$(it("pin").value.trim()),it("b1").onclick=async()=>{let R=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E04\u0E23\u0E39",()=>li("tLogin",it("pin").value.trim()));R&&ot.start(R.tt)}}async function $(R){let I=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E42\u0E2B\u0E21\u0E14\u0E04\u0E23\u0E39\u2026",async()=>{let D=await li("tLogin",R);return D.ok?li("trialLogin",D.tt):D});I&&(Ki(I.token),pt())}let ot=au({call:li,act:A,yes:T,say:x,esc:Rt,nl:ui,watch:Zl,onExit:()=>J()}),Y=R=>R.split(" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08: "),ct=R=>R?R.done?R.fate==="remed"&&!R.remedDone?"\u0E44\u0E14\u0E49 "+R.mc+"/"+R.of+" \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23":R.fate==="bonus"&&!R.bonusTried?"\u0E44\u0E14\u0E49 "+R.mc+"/"+R.of+" \u0E21\u0E35\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E23\u0E2D\u0E2D\u0E22\u0E39\u0E48":"\u0E44\u0E14\u0E49 "+R.mc+"/"+R.of+(R.bonus?" \u0E42\u0E1A\u0E19\u0E31\u0E2A "+R.bonus:""):R.i>=30?"\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19":"\u0E17\u0E33\u0E16\u0E36\u0E07\u0E02\u0E49\u0E2D "+R.i:"";function yt(){let R=t.u[e],I=[],D=n.wsd||{};for(let j of R.order){let xt=R.ws[j],[ht,$t]=Y(xt.title),ie=D[e+":"+j];I.push({b:ht,t:ht+" "+$t,s:xt.status==="ok"?"\u0E44\u0E14\u0E49 "+xt.score+" \u0E40\u0E15\u0E47\u0E21 10":xt.status==="redo"?"\u0E04\u0E23\u0E39\u0E43\u0E2B\u0E49\u0E41\u0E01\u0E49\u0E41\u0E25\u0E49\u0E27\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48":xt.tries?"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08":xt.open?ie&&Object.keys(ie.ans||{}).length?"\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49":"\u0E17\u0E33\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14",on:xt.open||xt.tries>0,done:xt.tries>0&&xt.status!=="redo",go:()=>ce(j)})}let B=R.ex,Z=B&&B.done&&!(B.fate==="remed"&&!B.remedDone)&&!(B.fate==="bonus"&&!B.bonusTried);return I.push({t:"\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22 30 \u0E02\u0E49\u0E2D",s:B?ct(B):R.exam?"\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E2A\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14",on:R.exam||!!B,done:!!Z,go:()=>B&&B.done?me():Ut()}),I.push({t:"\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01",s:R.prac?"\u0E16\u0E39\u0E01\u0E41\u0E25\u0E49\u0E27 "+R.pr+"/30":"\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E2D\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08",on:R.prac,done:R.pr>=30,go:E}),I.push({t:"\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32 A-Level",s:"\u0E16\u0E39\u0E01\u0E41\u0E25\u0E49\u0E27 "+R.al.ok+"/"+R.al.n,on:R.open,done:R.al.ok>=R.al.n,go:At}),I}async function pt(R){s++,a=!1,clearInterval(r),m();let I=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07\u2026",()=>Ae("home"));if(!I){!t&&ks?(p('<div id="sc"><h1>\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</h1></div><div class="two"><button class="go alt" id="bx">\u0E40\u0E02\u0E49\u0E32\u0E43\u0E2B\u0E21\u0E48</button><button class="go" id="b1">\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button></div>'),it("bx").onclick=()=>{Ki(null),J()},it("b1").onclick=()=>pt()):t&&Ft();return}let D=!t||t.id!==I.id;if(t=I,D){let B=null;if(!Gn)try{B=JSON.parse(Mn.get("civic-d:"+I.id))}catch{}let Z=I.state||{};n=B&&(B.at||0)>(Z.at||0)?{...Z,...B}:Z,uu(n.look),await i.dress(Ne);let j=Mn.get("civic-unit");if(e=t.u[j]&&t.u[j].open?j:Object.keys(t.u).find(xt=>t.u[xt].open)||"1",!I.trial&&!Z.created)return H(!0),Q(!0)}Ft()}function Ft(){s++,a=!1,clearInterval(r),i.home(),Mn.set("civic-unit",e);let R=t.u[e],I=yt(),D=I.find(j=>j.on&&!j.done),B=t.exp/$l|0,Z=Object.values(t.u).reduce((j,xt)=>j+xt.z.length,0);u("\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e,R.t),v(),p('<div class="me"><b>'+Rt(t.name)+"</b><span>\u0E40\u0E25\u0E40\u0E27\u0E25 "+(B+1)+" \xB7 "+t.exp+' EXP</span><i><u style="width:'+t.exp%$l/$l*100+'%"></u></i></div>'+(t.ann?'<p class="ann">'+Rt(t.ann)+"</p>":"")+'<div class="un" role="group" aria-label="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22">'+Object.keys(t.u).map(j=>'<button data-u="'+j+'" class="'+(t.u[j].open?"":"off")+'" aria-label="\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+j+" "+Rt(t.u[j].t)+'" aria-pressed="'+(j===e)+'">'+j+"</button>").join("")+'</div><div id="sc" class="st">'+I.map((j,xt)=>'<button data-i="'+xt+'" class="'+(j.done?"done":j===D?"nx":"")+'" '+(j.on?"":"disabled")+"><b>"+Rt(j.t)+"</b><span>"+Rt(j.s)+"</span></button>").join("")+"</div>"+(D?'<button class="go" id="b1">'+(D.s==="\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49"||/ถึงข้อ|เหลือ/.test(D.s)?"\u0E17\u0E33\u0E15\u0E48\u0E2D: ":"\u0E40\u0E23\u0E34\u0E48\u0E21: ")+Rt(D.b||D.t)+"</button>":"")+'<div class="tri"><button id="bd">\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27</button><button id="bc">\u0E01\u0E32\u0E23\u0E4C\u0E14 '+Z+'/35</button><button id="bo">'+(t.trial?"\u0E25\u0E49\u0E32\u0E07\u0E1C\u0E25\u0E17\u0E14\u0E25\u0E2D\u0E07":"\u0E2D\u0E2D\u0E01")+"</button></div>","home"),h.querySelectorAll("[data-u]").forEach(j=>j.onclick=()=>{e=j.dataset.u,Ft()}),h.querySelectorAll("[data-i]").forEach(j=>j.onclick=()=>I[j.dataset.i].go()),D&&(it("b1").onclick=D.go),it("bd").onclick=()=>Q(),it("bc").onclick=()=>lt(),it("bo").onclick=async()=>{if(t.trial)if(await T("\u0E25\u0E49\u0E32\u0E07\u0E1C\u0E25\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e+" \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19","\u0E25\u0E49\u0E32\u0E07","\u0E44\u0E21\u0E48\u0E25\u0E49\u0E32\u0E07")){for(let j in n.wsd||{})j.startsWith(e+":")&&delete n.wsd[j];await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E25\u0E49\u0E32\u0E07\u2026",()=>Ae("trialReset",+e,!1)),pt(!0)}else await T("\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E2B\u0E19\u0E49\u0E32\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u0E02\u0E2D\u0E07\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E44\u0E2B\u0E21","\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B","\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D")&&(Ki(null),J());else await T("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E01\u0E21\u0E1A\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E17\u0E33\u0E44\u0E27\u0E49\u0E44\u0E21\u0E48\u0E2B\u0E32\u0E22","\u0E2D\u0E2D\u0E01","\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D")&&(await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u2026",()=>Ae("save",{...n,created:!0,house:n.house||{},exp:t.exp})),Ki(null),J())}}let qt;function Q(R){i.room(),u("\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23"),v();let I=Ne.h[0],D=Z=>'aria-pressed="'+Z+'"';p('<div id="sc"><div class="row"><button data-g="b" '+D(I==="b")+'>\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E0A\u0E32\u0E22</button><button data-g="g" '+D(I==="g")+'>\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E2B\u0E0D\u0E34\u0E07</button></div><h2>\u0E17\u0E23\u0E07\u0E1C\u0E21</h2><div class="row">'+sv[I].map(Z=>'<button class="hr" data-h="'+Z[0]+'" aria-label="'+Z[1]+'" '+D(Ne.h===Z[0])+' style="background-image:url(img/th_'+Z[0]+'.webp)"></button>').join("")+'</div><div class="two"><div><h2>\u0E2A\u0E35\u0E1C\u0E34\u0E27</h2><div class="row">'+cu.map((Z,j)=>'<button class="sw" data-s="'+j+'" aria-label="\u0E2A\u0E35\u0E1C\u0E34\u0E27\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 '+(j+1)+'" '+D(Ne.s===j)+' style="background-color:'+Z+'"></button>').join("")+'</div></div><div><h2>\u0E2A\u0E35\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E40\u0E1B\u0E49</h2><div class="row">'+hu.map((Z,j)=>'<button class="sw" data-b="'+j+'" aria-label="\u0E2A\u0E35\u0E40\u0E1B\u0E49\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 '+(j+1)+'" '+D(Ne.b===j)+' style="background-color:'+Z+'"></button>').join("")+'</div></div></div></div><button class="go" id="b1">'+(R?"\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E19\u0E35\u0E49")+"</button>"),it("b1").onclick=()=>{Mn.set("civic-look",JSON.stringify(Ne)),H(!0),i.face("calm"),Ft()};let B=(Z,j)=>h.querySelectorAll("["+Z+"]").forEach(xt=>xt.onclick=async()=>{j(xt.getAttribute(Z)),await i.dress({...Ne}),Q(R),i.face("happy"),i.jump(.5),clearTimeout(qt),qt=setTimeout(()=>it("prog").textContent==="\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23"&&i.face("calm"),1200)});B("data-g",Z=>{Ne.h[0]!==Z&&(Ne.h=Z+Ne.h[1])}),B("data-h",Z=>Ne.h=Z),B("data-s",Z=>Ne.s=+Z),B("data-b",Z=>Ne.b=+Z)}function lt(){u("\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E30\u0E2A\u0E21","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e);let R=Dn.U[e].F,I=t.u[e].z;p('<div class="un">'+Object.keys(t.u).map(D=>'<button data-u="'+D+'" aria-pressed="'+(D===e)+'">'+D+"</button>").join("")+'</div><div id="sc"><p class="sm">'+(I.length<5?"\u0E1C\u0E48\u0E32\u0E19\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E43\u0E19\u0E2A\u0E2D\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01 \u0E44\u0E14\u0E49\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E43\u0E1A\u0E19\u0E31\u0E49\u0E19 \u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E2A\u0E23\u0E38\u0E1B\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07":"\u0E04\u0E23\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E41\u0E25\u0E49\u0E27 \u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E2A\u0E23\u0E38\u0E1B\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07")+'</p><div class="cd">'+R.map((D,B)=>I.includes(B)?'<button data-c="'+B+'" style="--c:'+D.c[0]+'"><i style="background-image:url(img/'+D.k+'_idle.webp)"></i><b>'+Rt(D.n)+"</b></button>":'<div class="no"><i style="background-image:url(img/'+D.k+'_idle.webp)"></i><b>'+ji[B]+"</b></div>").join("")+'</div></div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>',"tall"),it("b1").onclick=Ft,h.querySelectorAll("[data-u]").forEach(D=>D.onclick=()=>{e=D.dataset.u,lt()}),h.querySelectorAll("[data-c]").forEach(D=>D.onclick=()=>Dt(+D.dataset.c,lt))}function Dt(R,I){let D=Dn.U[e].F[R];p('<div id="sc" class="cb" style="--c:'+D.c[0]+'"><div class="cf"><i style="background-image:url(img/'+D.k+'_idle.webp)"></i><div><h1>'+Rt(D.n)+'</h1><p class="sm">'+Rt(D.d)+"</p></div></div>"+D.s.map(B=>Dn.K[B]).filter(Boolean).map(B=>'<div class="ex"><strong>'+Rt(B[0])+"</strong><p>"+ui(B[2])+'</p><p class="sm">'+Rt(B[1])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A</button>',"tall"),it("b1").onclick=I}let ut=[],_t=0,X="",z=-1,st=[],mt=[],Et=0,P=()=>X==="exam",le=()=>Dn.U[e].F,Pt=R=>R%ze>=ci,Tt=()=>u((P()?"\u0E2A\u0E2D\u0E1A ":"\u0E1D\u0E36\u0E01 ")+"\u0E02\u0E49\u0E2D "+(_t+1)+"/"+ut.length,ji[_t/ze|0],_t%ze),Bt=()=>F("\u0E1E\u0E31\u0E01",async()=>{await T(P()?"\u0E1E\u0E31\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E2D\u0E1A\u0E44\u0E27\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49 \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E17\u0E33\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49":"\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E04\u0E23\u0E1A\u0E22\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49","\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01","\u0E17\u0E33\u0E15\u0E48\u0E2D")&&(s++,clearInterval(r),P()&&(b("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u2026"),await Jl(),b()),pt())});function se(R,I,D){X=R,ut=I,_t=D,st=[],mt=[],Et=0,s++;let B=s;a=R==="exam",o=!1,i.set(Ji[e].map((Z,j)=>({key:Z,stop:j*ze+2})),le()),i.from((_t/ci|0)*ci+(_t?2:0)),Bt(),g(),x(ji[_t/ze|0],1800),_(B)}async function Ut(){let R=t.u[e],I="";if(!R.ex&&(p('<div id="sc"><h1>\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+e+'</h1><div class="ex"><p>30 \u0E02\u0E49\u0E2D \u0E41\u0E25\u0E49\u0E27\u0E15\u0E48\u0E2D\u0E14\u0E49\u0E27\u0E22\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 2 \u0E02\u0E49\u0E2D \u0E2A\u0E2D\u0E1A\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27</p><p>\u0E41\u0E15\u0E48\u0E25\u0E30\u0E02\u0E49\u0E2D\u0E08\u0E31\u0E1A\u0E40\u0E27\u0E25\u0E32 \u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E41\u0E01\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E44\u0E21\u0E48\u0E1A\u0E2D\u0E01\u0E16\u0E39\u0E01\u0E1C\u0E34\u0E14\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32\u0E08\u0E30\u0E08\u0E1A</p><p>\u0E16\u0E49\u0E32\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A \u0E04\u0E23\u0E39\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07</p></div>'+(t.needCode&&!t.trial?'<label class="f">\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E2D\u0E1A\u0E08\u0E32\u0E01\u0E04\u0E23\u0E39<input id="cd" autocomplete="off"></label>':"")+'</div><div class="two"><button class="go alt" id="bx">\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19</button><button class="go" id="b1">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2A\u0E2D\u0E1A</button></div>'),it("bx").onclick=Ft,!await new Promise(Z=>it("b1").onclick=()=>{I=it("cd")?it("cd").value:"",Z(1)})))return;let D=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u2026",()=>Ae("examStart",+e,I));if(!D)return R.ex||!t?0:Ut();if(It=D.w,Gt=D.wset,D.i>=D.items.length)return X="exam",a=!0,s++,i.set(),i.hall(!0),Bt(),te(0);se("exam",D.items,D.i)}async function E(){let R=le();u("\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),p('<div id="sc"><h1>\u0E1D\u0E36\u0E01\u0E22\u0E48\u0E32\u0E19\u0E44\u0E2B\u0E19\u0E01\u0E48\u0E2D\u0E19</h1><p class="sm">\u0E23\u0E39\u0E49\u0E1C\u0E25\u0E17\u0E31\u0E19\u0E17\u0E35\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E16\u0E39\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E44\u0E14\u0E49\u0E02\u0E49\u0E2D\u0E25\u0E30 2 EXP</p><div class="go2">'+R.map((D,B)=>'<button data-f="'+B+'"><i style="background-image:url(img/'+D.k+'_idle.webp)"></i>'+ji[B].replace("\u0E22\u0E48\u0E32\u0E19","").replace("\u0E25\u0E32\u0E19","")+"</button>").join("")+'</div></div><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A</button><button class="go" id="b1">\u0E1D\u0E36\u0E01\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22</button></div>');let I=async D=>{let B=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01\u2026",()=>Ae("pracStart",+e));B&&se("prac",B.items,D*ze)};it("bx").onclick=Ft,it("b1").onclick=()=>I(0),h.querySelectorAll("[data-f]").forEach(D=>D.onclick=()=>I(+D.dataset.f))}async function _(R){let I=_t/ze|0;if(Tt(),g(),Pt(_t)){if(await L(i.toFoe(I),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32",R),!C(R))return;let D=le()[I];if(x(D.n+" \u0E02\u0E27\u0E32\u0E07\u0E17\u0E32\u0E07\u0E2D\u0E22\u0E39\u0E48",0),await bn(hi?200:900),!C(R))return;let B=ze-_t%ze;p('<div id="sc"><h1>'+Rt(D.n)+'</h1><p class="sm">'+Rt(D.d)+'</p></div><button class="go" id="b1">\u0E23\u0E31\u0E1A\u0E21\u0E37\u0E2D '+B+" \u0E02\u0E49\u0E2D</button>"),it("b1").onclick=()=>{m(),Ct(D.n)}}else{if(await L(i.toNpc(I),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",R),!C(R))return;i.talk(I,_t%ci),await bn(hi?50:350),C(R)&&Ct(Hn[Ji[e][I]])}}let W=()=>{let R=_t/ze|0;Tt(),Pt(_t)?(i.shake(R,1),Ct(le()[R].n)):(i.talk(R,_t%ci),Ct(Hn[Ji[e][R]]))},nt=(R,I)=>'<div class="ops'+(I?" one":"")+'">'+R.map((D,B)=>'<button data-k="'+B+'" aria-pressed="false"><b>'+(I===2?B+1:Ra[B])+"</b><span>"+Rt(D)+"</span></button>").join("")+"</div>",at=(R,I)=>{let D=[...h.querySelectorAll(".ops button")];return D.forEach(B=>B.onclick=()=>{z=+B.dataset.k,D.forEach(Z=>{Z.classList.toggle("sel",Z===B),Z.setAttribute("aria-pressed",Z===B)}),it("ok").disabled=!1,it("ok").textContent=R(z),i.face("sure"),I&&I()}),D},tt=(R,I,D)=>{R.forEach(B=>B.disabled=!0),R[I].classList.add("right"),D>=0&&D!==I&&R[D].classList.add("wrong")},kt=R=>R.replace(/ ((?:[กขคง] (?:และ )?)+ผิด)/g," / $1").split(" / "),Mt=(R,I,D)=>{let B=document.createElement("div");B.className="ex",B.innerHTML='<strong style="color:var(--'+(R?"ok":"no")+')">'+I+"</strong>"+kt(D).map(j=>"<p>"+Rt(j)+"</p>").join("");let Z=it("sc");Z.append(B),Z.scrollTo({top:B.offsetTop-Z.offsetTop-6,behavior:hi?"auto":"smooth"})};function Ct(R){let I=ut[_t],D=I.secs;z=-1;let B=!1;i.face("calm"),p('<div class="who"><b>'+Rt(R)+" <em>\u0E16\u0E32\u0E21\u0E02\u0E49\u0E2D "+(_t%ci+1)+" \u0E08\u0E32\u0E01 "+ci+'</em></b><span id="ts"></span></div><div id="tm"><i></i></div><div id="sc"><div>'+(I.img?w(I.img):"")+'<h1 class="qq">'+Rt(I.q)+"</h1></div>"+nt(I.o)+'</div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>');let Z=at(Se=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A "+Ra[Se]),j=s,xt=async()=>{if(B||!C(j))return;B=!0,it("big").classList.remove("on"),clearInterval(r);let Se=_t/ze|0;if(Z.forEach(xe=>xe.disabled=!0),it("ok").disabled=!0,it("ok").textContent=z<0?"\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27",u(it("prog").textContent,ji[Se],_t%ze+1),st.push([_t,z]),P())return Aa("examAnswer",+e,_t,z<0?null:z,z<0),i.face("sure"),Pt(_t)&&i.shake(Se,.8),await bn(hi?120:600),ne(j);let ge=z===I.a;mt.push([I.qi,z<0?-1:I.p[z]]),tt(Z,I.a,z),i.face(ge?"happy":"sad"),ge?Pt(_t)?i.cheer(Se):i.cheer():Pt(_t)&&i.shake(Se,.5),Mt(ge,ge?"\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07":(z<0?"\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48")+" \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E04\u0E37\u0E2D "+Ra[I.a],I.e),it("ok").disabled=!1,it("ok").textContent="\u0E44\u0E1B\u0E15\u0E48\u0E2D",it("ok").onclick=()=>{it("ok").onclick=null,ne(j)}};it("ok").onclick=xt;let ht=performance.now();clearInterval(r);let $t=!1,ie=!1;r=setInterval(()=>{let Se=(performance.now()-ht)/1e3,ge=Math.max(0,D-Se);it("tm").firstElementChild.style.width=ge/D*100+"%",it("ts").textContent=(ge/60|0)+":"+String(Math.floor(ge%60)).padStart(2,"0"),Se>8&&!ie&&z<0&&(ie=!0,i.face("think")),ge<12&&!$t&&($t=!0,i.face("shock")),ge<=0&&xt()},200)}async function ne(R){if(!C(R))return;let I=_t%ze,D=_t/ze|0;if(_t++,_t%ci)return W();if(g(),I<ci)return i.hush(D),_(R);if(i.sad(D),i.face("happy"),i.jump(),await bn(900),!C(R))return;i.gone(D);let B=le()[D],Z=!t.u[e].z.includes(D);if(Z&&t.u[e].z.push(D),x(B.w,2600),await bn(1900),!!C(R)){if(Z&&(x("\u0E44\u0E14\u0E49\u0E01\u0E32\u0E23\u0E4C\u0E14 "+B.n,1900),await bn(900)),!P()){let j=mt;mt=[];let xt=st.slice(-ze).filter(ht=>ut[ht[0]].a===ht[1]).length;if(Ae("pracSave",+e,j,D).then(ht=>{Et+=ht.add||0,ht.add&&x(ji[D]+" \u0E16\u0E39\u0E01 "+xt+" \u0E08\u0E32\u0E01 "+j.length+" \u0E44\u0E14\u0E49 "+ht.add+" EXP",2400)}).catch(ht=>x(ht.message,3e3)),await bn(300),!C(R))return}if(D<4)return _(R);u("\u0E16\u0E36\u0E07\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07",ji[4],ze),i.face("calm"),await i.hall(),C(R)&&(P()?te(0):ft())}}async function ft(){let R=st,I=R.filter(B=>ut[B[0]].a===B[1]).length;i.face(I>=R.length*.6?"happy":"calm"),i.jump(),await bn(200),u("\u0E08\u0E1A\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e);let D=R.filter(B=>ut[B[0]].a!==B[1]);p('<div id="sc"><h1>\u0E1D\u0E36\u0E01\u0E16\u0E39\u0E01 '+I+" \u0E08\u0E32\u0E01 "+R.length+' \u0E02\u0E49\u0E2D</h1><p class="sm">'+(Et?"\u0E44\u0E14\u0E49\u0E40\u0E1E\u0E34\u0E48\u0E21 "+Et+" EXP ":"")+(D.length?"\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E17\u0E1A\u0E17\u0E27\u0E19":"\u0E16\u0E39\u0E01\u0E04\u0E23\u0E1A\u0E17\u0E38\u0E01\u0E02\u0E49\u0E2D")+"</p>"+D.map(([B])=>'<div class="ex"><p><b>'+Rt(ut[B].q)+"</b></p><p>\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+Rt(ut[B].o[ut[B].a])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("b1").onclick=()=>pt()}let It=[],Gt="",Ht=()=>"civic-w:"+t.id+":"+e,wt=null;function te(R){m();let I=It[R],D=s;(!wt||wt.k!==Ht())&&(wt={k:Ht(),a:{},...JSON.parse(!Gn&&Mn.get(Ht())||"null")||{}}),u("\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 "+(R+1)+"/"+It.length,"\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),i.face("think");let B=R+1===It.length;p('<div id="sc"><div class="ex"><p>'+ui(I.scen)+"</p></div>"+I.subs.map((Z,j)=>'<label class="fq">'+Rt(Z.q)+" <em>"+Z.max+' \u0E04\u0E30\u0E41\u0E19\u0E19</em></label><textarea rows="4" data-w="'+R+"_"+j+'" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E04\u0E33\u0E15\u0E2D\u0E1A">'+Rt(wt.a[R+"_"+j])+"</textarea>").join("")+'</div><div class="two">'+(R?'<button class="go alt" id="bx">\u0E02\u0E49\u0E2D\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32</button>':'<span class="sm mid">\u0E40\u0E01\u0E47\u0E1A\u0E23\u0E48\u0E32\u0E07\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</span>')+'<button class="go" id="b1">'+(B?"\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A":"\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B")+"</button></div>","tall"),h.querySelectorAll("[data-w]").forEach(Z=>Z.oninput=()=>{wt.a[Z.dataset.w]=Z.value,Gn||Mn.set(Ht(),JSON.stringify({a:wt.a}))}),R&&(it("bx").onclick=()=>te(R-1)),it("b1").onclick=async()=>{if(!B)return te(R+1);let Z=[];if(It.forEach((xt,ht)=>xt.subs.forEach(($t,ie)=>{String(wt.a[ht+"_"+ie]||"").trim()||Z.push(ht+1+"."+(ie+1))})),!await T(Z.length?"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E15\u0E2D\u0E1A\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E02\u0E49\u0E2D "+Z.join(", ")+" \u0E2A\u0E48\u0E07\u0E40\u0E25\u0E22\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E33\u0E15\u0E48\u0E2D":"\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E01\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A","\u0E17\u0E33\u0E15\u0E48\u0E2D"))return;let j=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u2026",async()=>(await Jl(),Ae("examFinish",+e,wt.a)));!j||!C(D)||(a=!1,Mn.set(Ht(),null),wt=null,t.u[e].ex=j.view.exam,t.u[e].prac=!0,me(!0))}}let Zt=R=>R.keys.map((I,D)=>'<div class="ln"><b style="color:var(--'+(I.ok?"ok":"no")+')">\u0E02\u0E49\u0E2D '+(D+1)+(I.ok?" \u0E16\u0E39\u0E01":" \u0E1C\u0E34\u0E14")+"</b> "+Rt(I.q)+"<br>"+(I.ok?"":"\u0E15\u0E2D\u0E1A: "+Rt(I.yours==null?"\u0E44\u0E21\u0E48\u0E17\u0E31\u0E19":I.yours)+"<br>")+"\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+Rt(I.right)+"<br>"+kt(I.why).map(Rt).join("<br>")+"</div>").join("");function me(R){m();let I=t.u[e].ex,D=I.fate==="remed"&&!I.remedDone,B=I.fate==="bonus"&&!I.bonusTried;R||i.home(),F(""),i.face(D?"calm":"happy"),R&&!D&&i.cheer(),u("\u0E1C\u0E25\u0E2A\u0E2D\u0E1A","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),p('<div id="sc"><h1>\u0E44\u0E14\u0E49 '+I.mc+" \u0E08\u0E32\u0E01 "+I.of+' \u0E02\u0E49\u0E2D</h1><p class="sm">'+(R?"\u0E44\u0E14\u0E49 "+I.mc*10+" EXP ":"")+(I.wscore==null?"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08":"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E44\u0E14\u0E49 "+I.wscore+" \u0E40\u0E15\u0E47\u0E21 10")+(I.bonus?" \u0E42\u0E1A\u0E19\u0E31\u0E2A "+I.bonus+" \u0E04\u0E30\u0E41\u0E19\u0E19":"")+"</p>"+(I.wfb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49</strong><p>'+Rt(I.wfb)+"</p></div>":"")+(D?'<div class="ex"><strong>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 60</strong><p>\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23 \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E1E\u0E25\u0E32\u0E14\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 3 \u0E02\u0E49\u0E2D\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25 \u0E1C\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E04\u0E30\u0E41\u0E19\u0E19\u0E1B\u0E23\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 60</p></div>':"")+(B?'<div class="ex"><strong>\u0E44\u0E14\u0E49\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 80 \u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B</strong><p>\u0E21\u0E35\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A 3 \u0E02\u0E49\u0E2D \u0E02\u0E49\u0E2D\u0E25\u0E30 1 \u0E04\u0E30\u0E41\u0E19\u0E19 \u0E15\u0E2D\u0E1A\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27</p></div>':"")+((I.weak||[]).length?'<div class="ex"><strong>\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E17\u0E1A\u0E17\u0E27\u0E19</strong>'+I.weak.slice(0,4).map(j=>'<div class="ln">'+Rt(j.name)+" \u0E1C\u0E34\u0E14 "+j.wrong+" \u0E02\u0E49\u0E2D</div>").join("")+"</div>":"")+(I.keys||t.u[e].key?'<details class="ex" id="ky"><summary>\u0E14\u0E39\u0E40\u0E09\u0E25\u0E22\u0E17\u0E38\u0E01\u0E02\u0E49\u0E2D</summary><div>'+(I.keys?Zt(I):"")+"</div></details>":"")+'</div><div class="'+(D||B?"two":"")+'"><button class="go'+(D||B?" alt":"")+'" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'+(D?'<button class="go" id="b1">\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23</button>':B?'<button class="go" id="b1">\u0E17\u0E33\u0E42\u0E1A\u0E19\u0E31\u0E2A</button>':"")+"</div>");let Z=it("ky");Z&&!I.keys&&(Z.ontoggle=async()=>{if(!Z.open||I.keys)return;let j=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E09\u0E25\u0E22\u2026",()=>Ae("status",+e));j&&j.exam&&j.exam.keys&&(I.keys=j.exam.keys,Z.lastElementChild.innerHTML=Zt(I))}),it("bx").onclick=()=>pt(),D&&(it("b1").onclick=N),B&&(it("b1").onclick=rt)}async function N(){let R=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23\u2026",()=>Ae("remedStart",+e));if(!R)return;let I=R.items,D=Ji[e].slice(0,I.length),B=I.findIndex(ht=>!ht.ok);if(B<0)return pt();s++;let Z=s;i.set(D.map((ht,$t)=>({key:ht,stop:2+$t*3}))),i.from(B?2+B*3:0),F("\u0E1E\u0E31\u0E01",()=>{s++,pt()});let j=async()=>{u("\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(B+1)+"/"+I.length,B,I.length),g(),await L(i.toNpc(B),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",Z),C(Z)&&(i.talk(B,B),await bn(hi?50:350),C(Z)&&xt())},xt=()=>{let ht=I[B],$t=Dn.U[e].F.find(ge=>ge.s.includes(ht.card)),ie=($t?$t.s:[ht.card]).map(ge=>Dn.K[ge]).filter(Boolean);z=-1,i.face("calm"),p('<div class="who"><b>'+Rt(Hn[D[B]])+" <em>\u0E16\u0E32\u0E21\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(B+1)+" \u0E08\u0E32\u0E01 "+I.length+'</em></b></div><div id="sc"><p class="sm">'+Rt(ht.topic)+"</p>"+(ie.length?'<details class="ex"><summary>\u0E17\u0E1A\u0E17\u0E27\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E15\u0E2D\u0E1A</summary>'+ie.map(ge=>"<p><b>"+Rt(ge[0])+"</b> "+ui(ge[2])+"</p>").join("")+"</details>":"")+"<div>"+(ht.img?w(ht.img):"")+'<h1 class="qq">'+Rt(ht.q)+"</h1></div>"+nt(ht.o)+'<label class="fq">\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2D\u0E30\u0E44\u0E23\u0E08\u0E36\u0E07\u0E15\u0E2D\u0E1A\u0E02\u0E49\u0E2D\u0E19\u0E35\u0E49 <em>\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 20 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23</em></label><textarea id="rs" rows="3" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07"></textarea></div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>',"tall");let Se=at(()=>"\u0E40\u0E2A\u0E19\u0E2D\u0E04\u0E33\u0E15\u0E2D\u0E1A");it("ok").onclick=async()=>{if(it("rs").value.replace(/\s/g,"").length<20){x("\u0E40\u0E02\u0E35\u0E22\u0E19\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 20 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23",2600),it("rs").focus();return}let ge=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u2026",()=>Ae("remedAnswer",+e,B,z,it("rs").value));if(!(!ge||!C(Z))){if(!ge.right){i.face("sad"),x("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 \u0E17\u0E1A\u0E17\u0E27\u0E19\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48",3e3);return}m(),I[B].ok=!0,Se.forEach(xe=>xe.disabled=!0),it("rs").disabled=!0,Se[z].classList.add("right"),i.face("happy"),i.cheer(),u("\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(B+1)+"/"+I.length,B+1,I.length),Mt(!0,"\u0E1C\u0E48\u0E32\u0E19\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27",ge.why||""),it("ok").textContent=ge.left?"\u0E44\u0E1B\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E16\u0E31\u0E14\u0E44\u0E1B":"\u0E1C\u0E48\u0E32\u0E19\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27 \u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01",it("ok").onclick=()=>{if(!ge.left||(i.hush(B),B=I.findIndex((xe,Ee)=>Ee>B&&!xe.ok),B<0))return pt();j()}}}};j()}function bt(R,I,D,B){let Z=Ji[e].slice(0,R);s++;let j=s,xt=0;i.set(Z.map(($t,ie)=>({key:$t,stop:2+ie*3}))),i.from(0),F("\u0E1E\u0E31\u0E01",()=>{s++,pt()});let ht=async()=>{u(I,"\u0E02\u0E49\u0E2D "+(xt+1)+"/"+R,xt,R),g(),await L(i.toNpc(xt),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",j),C(j)&&(i.talk(xt,xt),await bn(hi?50:350),C(j)&&(z=-1,i.face("calm"),D(xt,Hn[Z[xt]],()=>{C(j)&&(i.hush(xt),xt++,xt<R?ht():B())})))};ht()}let K=(R,I)=>'<div class="who"><b>'+Rt(R)+" <em>"+Rt(I)+"</em></b></div>";async function rt(){let R=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A\u2026",()=>Ae("bonusGet",+e));if(!R)return;let I=R.items.map(B=>({q:B.q.replace(/^โบนัส \d+: ?/,""),p:B.o.map((Z,j)=>j).sort(()=>Math.random()-.5),o:B.o})),D=[];bt(I.length,"\u0E42\u0E1A\u0E19\u0E31\u0E2A",(B,Z,j)=>{let xt=I[B];p(K(Z,"\u0E16\u0E32\u0E21\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E02\u0E49\u0E2D "+(B+1)+" \u0E08\u0E32\u0E01 "+I.length)+'<div id="sc"><h1 class="qq">'+Rt(xt.q)+"</h1>"+nt(xt.p.map(ht=>xt.o[ht]))+'</div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>'),at(ht=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A "+Ra[ht]),it("ok").onclick=()=>{it("ok").onclick=null,D[B]=xt.p[z],j()}},async()=>{let B=async()=>{let Z=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E42\u0E1A\u0E19\u0E31\u0E2A\u2026",()=>Ae("bonusAnswer",+e,D));if(!Z){p('<div id="sc"><h1>\u0E22\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</h1></div><button class="go" id="b1">\u0E2A\u0E48\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button>'),it("b1").onclick=B;return}F(""),i.face("happy"),Z.got&&i.cheer(),p('<div id="sc"><h1>\u0E44\u0E14\u0E49\u0E42\u0E1A\u0E19\u0E31\u0E2A '+Z.got+" \u0E08\u0E32\u0E01 3 \u0E04\u0E30\u0E41\u0E19\u0E19</h1>"+I.map((j,xt)=>'<div class="ex"><strong style="color:var(--'+(D[xt]===Z.right[xt]?"ok":"no")+')">'+(D[xt]===Z.right[xt]?"\u0E16\u0E39\u0E01":"\u0E1C\u0E34\u0E14")+"</strong><p>"+Rt(j.q)+"</p><p>\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+Rt(j.o[Z.right[xt]])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("b1").onclick=()=>pt()};B()})}async function At(){let R=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32\u2026",()=>Ae("alGet",+e));if(!R)return;let I=R.items,D=0;bt(I.length,"\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32 A-Level",(B,Z,j)=>{let xt=I[B];p(K(Z,"\u0E16\u0E32\u0E21 A-Level \u0E1B\u0E35 "+xt.y+" \u0E02\u0E49\u0E2D "+xt.no+" \u0E44\u0E21\u0E48\u0E19\u0E31\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19")+'<div id="sc"><div>'+xt.s.map($t=>'<h1 class="qq">'+Rt($t)+"</h1>").join("")+"</div>"+nt(xt.o,2)+'<p class="sm">\u0E17\u0E35\u0E48\u0E21\u0E32: '+Rt(xt.src)+'</p></div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>');let ht=at($t=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E02\u0E49\u0E2D "+($t+1));it("ok").onclick=()=>{let $t=z===xt.k;tt(ht,xt.k,z),i.face($t?"happy":"sad"),$t&&(D++,i.cheer()),Mt($t,$t?"\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E04\u0E37\u0E2D\u0E02\u0E49\u0E2D "+(xt.k+1),xt.w),Ae("alSave",+e,B,z).then(ie=>{ie.add&&x("\u0E44\u0E14\u0E49 "+ie.add+" EXP")}).catch(ie=>x(ie.message,3e3)),it("ok").textContent=B+1<I.length?"\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B":"\u0E16\u0E39\u0E01 "+D+" \u0E08\u0E32\u0E01 "+I.length+" \u0E08\u0E1A",it("ok").onclick=()=>{it("ok").onclick=null,j()}}},()=>pt())}let gt=(R,I,D)=>"m"+R+"_"+I.id+(D==null?"":"_"+D);function Xt(R,I){let D=[];return R.parts.forEach(B=>{B.opt||((B.t==="text"||B.t==="line")&&D.push(gt(I,B)),B.t==="table"&&B.rows.forEach((Z,j)=>B.cols.forEach((xt,ht)=>D.push(gt(I,B,j+"_"+ht)))),(B.t==="tree"||B.t==="letter")&&B.fields.forEach(Z=>D.push(gt(I,B,Z[0]))),B.t==="chat"&&D.push(gt(I,B,"type"),gt(I,B,"reply")))}),D}function Me(R,I,D){let B=ht=>Rt(D[ht]),Z=(ht,$t=3,ie="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E04\u0E33\u0E15\u0E2D\u0E1A")=>'<textarea data-f="'+ht+'" rows="'+$t+'" placeholder="'+Rt(ie)+'">'+B(ht)+"</textarea>",j=(ht,$t="")=>'<input type="text" data-f="'+ht+'" placeholder="'+Rt($t)+'" value="'+B(ht)+'">',xt=(ht,$t)=>'<select data-f="'+ht+'"><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01</option>'+$t.map(ie=>"<option"+(D[ht]===ie?" selected":"")+">"+Rt(ie)+"</option>").join("")+"</select>";return I.t==="text"?'<label class="fq">'+Rt(I.q)+"</label>"+Z(gt(R,I)):I.t==="line"?'<label class="fq">'+Rt(I.q)+"</label>"+j(gt(R,I),I.ph):I.t==="table"?I.rows.map((ht,$t)=>'<div class="tr"><b>'+Rt(isNaN(+ht)?ht:"\u0E02\u0E49\u0E2D "+ht)+"</b>"+I.cols.map((ie,Se)=>'<label class="f">'+Rt(ie[0])+(ie[1]==="sel"?xt(gt(R,I,$t+"_"+Se),ie[2]):Z(gt(R,I,$t+"_"+Se),1,""))+"</label>").join("")+"</div>").join(""):I.t==="tree"?'<div class="tr">'+I.fields.map(ht=>'<label class="f">'+Rt(ht[1])+Z(gt(R,I,ht[0]),1,"")+"</label>").join("")+"</div>":I.t==="letter"?'<div class="tr"><b>\u0E40\u0E23\u0E35\u0E22\u0E19 \u0E1C\u0E39\u0E49\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E01\u0E32\u0E23\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19</b>'+I.fields.map(ht=>'<label class="f">'+Rt(ht[1])+Z(gt(R,I,ht[0]),2,"")+"</label>").join("")+"</div>":I.t==="chat"?'<div class="tr"><div class="bub"><b>'+Rt(rv[I.from]||"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")+"</b>"+(I.img?w(I.img):"")+"<p>"+Rt(I.msg)+'</p></div><label class="f">\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E2A\u0E31\u0E07\u0E04\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E43\u0E14'+xt(gt(R,I,"type"),av)+'</label><label class="f">\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E04\u0E27\u0E23\u0E17\u0E33\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E44\u0E23 \u0E43\u0E04\u0E23\u0E04\u0E27\u0E23\u0E23\u0E48\u0E27\u0E21\u0E41\u0E01\u0E49'+Z(gt(R,I,"reply"),3,"")+"</label></div>":""}let Re=(R,I,D)=>(R.lead?'<p class="lead">'+ui(R.lead)+"</p>":"")+(R.ex?'<p class="sm">'+ui(R.ex)+"</p>":"")+([R.img,...R.imgs||[]].some(Boolean)?'<div class="pics">'+[R.img,...R.imgs||[]].filter(Boolean).map(B=>"<figure>"+w(B,"pw")+"<figcaption>"+Rt((Dn.C[B]||[""])[0])+"</figcaption></figure>").join("")+"</div>":"")+(R.say?'<div class="bub"><b>'+Rt(R.who||"")+"</b><p>"+ui(R.say)+"</p></div>":"")+R.parts.map(B=>Me(I,B,D)).join("");async function ce(R){let I=e,D=await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E1A\u0E07\u0E32\u0E19\u2026",()=>Ae("wsGet",+I,R));if(!D)return;let B=I+":"+R,Z=n.wsd=n.wsd||{},[j,xt]=Y(D.title);if(D.w&&!D.w.can)return nn(D,j,xt);let ht=Z[B];(!ht||!ht.set)&&(ht=Z[B]=D.w?{set:D.w.set,ans:{...D.w.ans},mi:0}:{set:null,ans:{},mi:0});let $t=Object.keys(D.sets),ie=$t.length<2?[]:D.sets[$t[0]].map((xe,Ee)=>$t.some(Le=>JSON.stringify(D.sets[Le][Ee])!==JSON.stringify(xe))?Ee:-1).filter(xe=>xe>=0),Se=()=>{u(j,"\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+I);let xe=Ee=>ie.map(Le=>{let M=D.sets[Ee][Le];return M.hint||(M.who?"\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07"+M.who:M.img?Dn.C[M.img][0]:M.imgs?M.imgs.map(U=>Dn.C[U][0]).slice(0,2).join(" "):M.parts[0].msg?"\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E0A\u0E15\u0E08\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E04\u0E19\u0E25\u0E30\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07":M.h.replace(/^ภารกิจที่ \d+ /,""))}).filter(Boolean).slice(0,3).join(" / ");p('<div id="sc"><h1>'+Rt(xt)+'</h1><div class="bub"><b>'+Rt(D.who)+"</b><p>"+ui(D.pick||D.intro)+"</p></div>"+(D.w&&D.w.fb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49\u0E08\u0E32\u0E01\u0E23\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</strong><p>'+Rt(D.w.fb)+"</p></div>":"")+'<h2>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E38\u0E14\u0E42\u0E08\u0E17\u0E22\u0E4C \u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21 10 \u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19\u0E17\u0E38\u0E01\u0E0A\u0E38\u0E14</h2><div class="ops one">'+$t.map((Ee,Le)=>'<button data-k="'+Le+'" class="'+(ht.set===Ee?"sel":"")+'"><b>'+Ee+"</b><span>"+Rt(xe(Ee)||"\u0E0A\u0E38\u0E14 "+Ee)+(ht.set===Ee?" (\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49)":"")+"</span></button>").join("")+'</div></div><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("bx").onclick=()=>pt(),h.querySelectorAll("[data-k]").forEach(Ee=>Ee.onclick=async()=>{let Le=$t[Ee.dataset.k];if(ht.set&&ht.set!==Le){if(Object.keys(ht.ans).some(U=>ie.includes(+U.slice(1).split("_")[0]))&&!await T("\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E38\u0E14 "+Le+" \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E02\u0E2D\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E15\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19\u0E08\u0E30\u0E2B\u0E32\u0E22","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14","\u0E43\u0E0A\u0E49\u0E0A\u0E38\u0E14\u0E40\u0E14\u0E34\u0E21"))return;for(let U in ht.ans)ie.includes(+U.slice(1).split("_")[0])&&delete ht.ans[U];ht.mi=0}ht.set=Le,H(),ge()})},ge=()=>{let xe=D.sets[ht.set],Ee=Object.keys(Hn),Le=[],M=[Ee.find(vt=>Hn[vt]===D.who),...Ji[I]].filter(Boolean);xe.forEach((vt,Lt)=>{let Nt=vt.who&&Ee.find(Ot=>Hn[Ot]===vt.who&&!Le.includes(Ot));Nt=Nt||M.find(Ot=>!Le.includes(Ot)&&!xe.some((Wt,zt)=>zt>Lt&&Hn[Ot]===Wt.who))||M[0],Le.push(Nt)}),s++;let U=s,k=Math.min(ht.mi||0,xe.length-1);i.set(Le.map((vt,Lt)=>({key:vt,stop:2+Lt*3}))),i.from(k?2+k*3:0),F("\u0E1E\u0E31\u0E01",async()=>{H(!0),s++,pt()});let q=async()=>{g(),ht.mi=k,H(!0),u(j+" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08 "+(k+1)+"/"+xe.length,"",k,xe.length),await L(i.toNpc(k),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",U),C(U)&&(i.talk(k,k),await bn(hi?50:350),C(U)&&O())},O=()=>{let vt=xe[k],Lt=k+1===xe.length,Nt=D.intros&&D.intros[ht.set]||D.intro;p('<div class="who"><b>'+Rt(Hn[Le[k]])+" <em>\u0E40\u0E25\u0E48\u0E32\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48 "+(k+1)+"</em></b><span>"+vt.pts+' \u0E04\u0E30\u0E41\u0E19\u0E19</span></div><div id="sc"><h1>'+Rt(vt.h.replace(/^ภารกิจที่ \d+ /,""))+"</h1>"+(Nt?'<details class="ex"'+(D.intros&&!k?" open":"")+"><summary>\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19\u0E19\u0E35\u0E49</summary><p>"+ui(Nt)+"</p></details>":"")+Re(vt,k,ht.ans)+'</div><div class="two"><button class="go alt" id="bx">'+(k?"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32":"\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14")+'</button><button class="go" id="b1">'+(Lt?"\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19":"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E16\u0E31\u0E14\u0E44\u0E1B")+"</button></div>","tall ws"),h.querySelectorAll("[data-f]").forEach(Ot=>{let Wt=()=>{Ot.tagName==="TEXTAREA"&&(Ot.style.height="auto",Ot.style.height=Ot.scrollHeight+4+"px")};Wt(),Ot.addEventListener(Ot.tagName==="SELECT"?"change":"input",()=>{ht.ans[Ot.dataset.f]=Ot.value,Ot.classList.remove("bad"),Wt(),H()})}),it("bx").onclick=()=>{if(!k)return Se();k--,dt()},it("b1").onclick=async()=>{let Ot=Xt(vt,k).filter(Jt=>!String(ht.ans[Jt]||"").trim());if(h.querySelectorAll("[data-f]").forEach(Jt=>Jt.classList.toggle("bad",Ot.includes(Jt.dataset.f))),Ot.length){x("\u0E22\u0E31\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E2D\u0E35\u0E01 "+Ot.length+" \u0E0A\u0E48\u0E2D\u0E07",2200);let Jt=h.querySelector(".bad");Jt&&(Jt.scrollIntoView({block:"center",behavior:hi?"auto":"smooth"}),Jt.focus({preventScroll:!0}));return}if(!Lt){i.cheer(),i.face("happy"),i.hush(k),k++,g(),await bn(hi?50:500),C(U)&&q();return}let Wt=xe.findIndex((Jt,oe)=>Xt(Jt,oe).some(Ce=>!String(ht.ans[Ce]||"").trim()));if(Wt>=0)return x("\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48 "+(Wt+1)+" \u0E22\u0E31\u0E07\u0E15\u0E2D\u0E1A\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A",3e3),k=Wt,dt();if(!await T("\u0E2A\u0E48\u0E07"+j+" \u0E0A\u0E38\u0E14 "+ht.set+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 "+(D.w?"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E04\u0E23\u0E31\u0E49\u0E07\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22":"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E01\u0E49\u0E44\u0E02\u0E41\u0E25\u0E30\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 1 \u0E04\u0E23\u0E31\u0E49\u0E07"),"\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E2D\u0E35\u0E01\u0E23\u0E2D\u0E1A"))return;let zt={};xe.forEach((Jt,oe)=>Xt(Jt,oe).forEach(Ce=>zt[Ce]=ht.ans[Ce])),await A("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19\u2026",async()=>{try{return await Ae("wsSubmit",+I,R,ht.set,zt)}catch(Jt){if(Jt.srv)throw Jt;let oe=await Ae("wsGet",+I,R);if(oe.w&&oe.w.tries>(D.w?D.w.tries:0))return{ok:!0};throw Jt}})&&(delete Z[B],H(!0),i.cheer(),i.face("happy"),F(""),u(j,"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27",xe.length,xe.length),p('<div id="sc"><h1>\u0E2A\u0E48\u0E07'+j+'\u0E41\u0E25\u0E49\u0E27</h1><p class="sm">'+(D.w?"":"\u0E44\u0E14\u0E49 50 EXP ")+'\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08\u0E41\u0E25\u0E49\u0E27\u0E04\u0E30\u0E41\u0E19\u0E19\u0E08\u0E30\u0E02\u0E36\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</p></div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("b1").onclick=()=>pt())}},dt=()=>{i.set(Le.map((vt,Lt)=>({key:vt,stop:2+Lt*3}))),i.from(2+k*3),q()};q()};ht.set&&!D.w&&(ht.mi||Object.keys(ht.ans).length)?ge():Se()}function nn(R,I,D){let B=R.sets[R.w.set];u(I,"\u0E0A\u0E38\u0E14 "+R.w.set),p('<div id="sc"><h1>'+Rt(D)+'</h1><p class="sm">'+(R.w.status==="ok"?"\u0E44\u0E14\u0E49 "+R.w.score+" \u0E40\u0E15\u0E47\u0E21 10":"\u0E2A\u0E48\u0E07\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08")+"</p>"+(R.w.fb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49</strong><p>'+Rt(R.w.fb)+"</p></div>":"")+B.map((Z,j)=>"<h2>"+Rt(Z.h)+"</h2>"+Re(Z,j,R.w.ans||{})).join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>',"tall ws"),h.querySelectorAll("[data-f]").forEach(Z=>{Z.disabled=!0,Z.tagName==="TEXTAREA"&&(Z.style.height=Z.scrollHeight+4+"px")}),it("b1").onclick=()=>pt()}(async()=>{await i.load(R=>{it("pc").textContent=R,it("lb").style.width=R+"%"}),await i.dress({...Ne}),it("load").remove(),ks?await pt():await J(),window.READY=1})().catch(R=>{console.error(R),it("load")&&(it("lt").textContent="\u0E42\u0E2B\u0E25\u0E14\u0E09\u0E32\u0E01\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E25\u0E2D\u0E07\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49")}),window.UI={get H(){return t},get ST(){return n},get Q(){return ut},get i(){return _t}}}var ov=i=>document.getElementById(i),pi=V,pr=matchMedia("(prefers-reduced-motion:reduce)").matches,Su=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}},Hs={h:"b1",s:1,b:0},Pi=[],Ws=[];var di=Su("civic-view")==="low",lv=ov("cv"),Un=new sa({canvas:lv,antialias:!di,powerPreference:"high-performance"});Un.toneMapping=Pl;Un.toneMappingExposure=1.08;Un.shadowMap.enabled=!di;Un.shadowMap.type=Il;var Ia=1,ke=new Is;ke.fog=new ra("#e6eef0",26,62);ke.environment=new Cs(Un).fromScene(new xa,.04).texture;ke.environmentIntensity=.52;var mn=new Ge(54,1,.1,320),cv=new da("#dcecff","#d8c6a4",1.25),qn=new cr("#fff0d2",2.35),Pa=new cr("#ffd9a8",.9);ke.add(cv,qn,qn.target,Pa,Pa.target);qn.castShadow=!0;qn.shadow.mapSize.set(1536,1536);Object.assign(qn.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});qn.shadow.normalBias=.035;qn.shadow.bias=-4e-4;var Gs=1,Li=1,sc=0,Kl=0,Ua=()=>{Gs=innerWidth,Li=innerHeight,Un.setPixelRatio(Math.min(di?1:1.75,devicePixelRatio||1)*Ia),Un.setSize(Gs,Li,!1),mn.aspect=Gs/Li,mn.fov=Gs<Li?54:40,mn.updateProjectionMatrix()};addEventListener("resize",Ua);Ua();var rc,_e,Sn=0,ts=0,La=null,Da=1,du=0,wu="calm",mr=0,qe="title",pn=null,Wn=0,hv={},pu=Bs(),Fe=new pi,mu=new pi(0,1.4,4),gu=new pi(0,1,0),fi=new pi,Ii=new pi,en=new Map,Ye={},uv={},fv={},ac=!0,lc=(i,t,e)=>i[t]||(i[t]=ya(e)),vu=0;async function dv(){let i=++vu,t=Hs.h[0],e=await lc(hv,t,"m/player_"+t+".bin");if(i===vu){if(!_e||_e.sx!==t){let n=_e?_e.root.rotation.y:0;_e&&ke.remove(_e.root),_e=new dr(e,Object.keys(e.g),pu),_e.sx=t,_e.root.rotation.y=n,ke.add(_e.root)}for(let n in _e.meshes)n.startsWith("hair_")&&(_e.meshes[n].visible=n==="hair_"+Hs.h);Yl(pu,Hs.s,Hs.b),Vs(wu)}}function Vs(i){if(wu=i,!!_e){for(let t in _e.meshes)t.startsWith("face_")&&(_e.meshes[t].visible=t==="face_"+i);Object.assign(_e.T,Vn[i])}}var pv=[Vn.ask,{...Vn.ask,aL:.8,eL:1.15,aR:.05,eR:.5,hz:-.07},{...Vn.ask,aL:.62,eL:1.35,aR:.62,eR:1.35,bL:.42,bR:.42,hz:.02,ln:.05}],_u=i=>yn(i*6+5)+1.9;function mv(){for(let i of en.values())i.key&&(ke.remove(i.root),i.sk.dispose());en.clear();for(let i in Ye){let t=Ye[i];t.g&&ke.remove(t.g,t.after),delete Ye[i]}}var xu=async i=>{if(!Pi[i]||en.has(i))return;let t=Pi,e=Pi[i].key,n={root:new on};en.set(i,n);let s=await lc(uv,e,"m/n_"+e+".bin");if(Pi!==t||en.get(i)!==n)return;let r=Bs();Yl(r,nu[e],(i*2+1)%5);let o=new dr(s,["all"],r),a=dn(yn(Pi[i].stop)+.72,-.5);o.key=e,o.root.position.copy(a.p),o.yaw0=Ci(a.d)+Math.PI,o.root.rotation.y=o.yaw0,Object.assign(o.T,Vn.calm),o.ease(1),o.ph=i*1.7,en.set(i,o),ke.add(o.root)},jl=async i=>{if(!Ws[i]||Ye[i])return;let t=Ye[i]={},e=await lc(fv,Ws[i].k,"m/f_"+Ws[i].k+".bin");if(Ye[i]!==t)return;let n=Bs({side:Qe}),s=new on;for(let a of["idle","sad"])t[a]=new ee(e.g[a],n),s.add(t[a]);t.sad.visible=!1;let r=dn(_u(i),0);s.position.copy(r.p),s.rotation.y=Ci(r.d)+Math.PI,s.scale.setScalar(1.2);let o=dn(_u(i)+.2,-3.1);t.after=new ee(e.g.after,n),t.after.position.copy(o.p),t.after.rotation.y=Ci(o.r),t.after.visible=!1,s.traverse(a=>a.castShadow=a.receiveShadow=!0),t.after.castShadow=t.after.receiveShadow=!0,Object.assign(t,{g:s,sh:0,gone:0,dead:!1,b0:r}),ke.add(s,t.after)},gv=i=>{for(let[t,e]of en)t<i&&e.key&&(ke.remove(e.root),e.sk.dispose(),en.delete(t))},Xn=new Ps(new Cn(1,1,1),new Xe({roughness:.6}),90);Xn.frustumCulled=!1;Xn.count=0;ke.add(Xn);var Qi=[],Ql=(i,t,e=26)=>{if(pr)return;let n=new Yt;for(let s=0;s<e&&Qi.length<90;s++)Qi.push({p:i.clone().add(new pi((Math.random()-.5)*.8,Math.random()*.7,(Math.random()-.5)*.8)),v:new pi((Math.random()-.5)*3.4,2+Math.random()*2.6,(Math.random()-.5)*3.4),r:Math.random()*6,s:.04+Math.random()*.06,l:1+Math.random()*.5,c:n.set(t[s%t.length]).clone()})},oc=0,tc=0,ec=0,nc=(i,t,e)=>{let n=(t-i.rotation.y+Math.PI)%(2*Math.PI);n<0&&(n+=2*Math.PI),i.rotation.y+=(n-Math.PI)*e},yu=new Qt,Mu=new Je;function Eu(i){let t=(i-oc)/1e3;if(oc=i,!document.hidden&&t<.5&&(ec+=t,++tc>=60)){let e=tc/ec;tc=ec=0,e<26&&Ia>.6&&(Ia*=.85,Ua())}Tu(Math.min(.05,t)),window.NOR||Un.render(ke,mn),requestAnimationFrame(Eu)}function Tu(i){Wn+=i;let t=1-Math.exp(-i*9),e=0;if(ts>Sn&&(e=Math.min(ts-Sn,2.75*Da*i),Sn+=e,du+=e,Sn>=ts-1e-6)){Sn=ts;let a=La;La=null,Da=1,a&&a()}let n=dn(Sn,0);Fe.copy(n.p),_e&&(_e.root.position.copy(Fe),e>0?(_e.walk(du/1.25*2*Math.PI,1),nc(_e.root,Ci(n.d),t)):(_e.ease(t),pn&&nc(_e.root,Ci(fi.copy(pn).sub(Fe))+(qe==="talk"||qe==="foe"?-.55:0),t*.8)),mr=Math.max(0,mr-i*1.8),_e.root.position.y=pr?0:Math.abs(Math.sin(mr*Math.PI*2))*.16,!e&&!pr&&_e.B[1].scale.setScalar(1+Math.sin(Wn*2.2)*.004));for(let a of en.values()){if(!a.key)continue;let l=a.root.position.distanceTo(Fe);a.root.visible=l<34,l<34&&(a.T.hy=Math.sin(Wn*.6+a.ph)*.12*(l>2?1:.3),a.T.ln=(a.talk?a.A.ln:0)+Math.sin(Wn*1.8+a.ph)*.012,a.talk&&(a.T.aR=a.A.aR+Math.sin(Wn*2.4)*.12,a.T.eR=a.A.eR+Math.sin(Wn*2.4+1)*.14,a.T.aL=a.A.aL+Math.sin(Wn*2.1+2)*.1),a.hop=Math.max(0,(a.hop||0)-i*1.8),a.root.position.y=pr?0:Math.abs(Math.sin(a.hop*Math.PI*2))*.14,a.ease(t*.7),nc(a.root,l<5?Ci(fi.copy(Fe).sub(a.root.position))+(a.talk?.45:0):a.yaw0,t*.5))}for(let a in Ye){let l=Ye[a];if(!l.g)continue;l.sh*=Math.pow(.03,i),l.gone+=((l.dead?1:0)-l.gone)*Math.min(1,i*4.5);let c=1-l.gone,h=pr?0:Math.sin(Wn*2.5+ +a);l.g.visible=c>.02,l.g.scale.set(1.2*(1+h*.01)*(.4+.6*c),1.2*(1-h*.016)*Math.max(.02,c),1.2*(.4+.6*c)),l.g.position.copy(l.b0.p).addScaledVector(l.b0.r,Math.sin(Wn*55)*l.sh*.09),l.after.visible=l.gone>.03;let f=l.gone<.99?l.gone*(1+Math.sin(l.gone*Math.PI)*.25):1;l.after.scale.setScalar(1.15*Math.max(.01,f))}(Qi.length||Xn.count)&&(Qi=Qi.filter(a=>(a.l-=i)>0),Qi.forEach((a,l)=>{a.v.y-=7*i,a.p.addScaledVector(a.v,i),a.p.y<.04&&(a.p.y=.04,a.v.set(a.v.x*.6,Math.abs(a.v.y)*.3,a.v.z*.6)),a.r+=i*5,Mu.setFromAxisAngle(Ii.set(.5,.7,.5),a.r),yu.compose(a.p,Mu,fi.setScalar(a.s*Math.min(1,a.l*2))),Xn.setMatrixAt(l,yu),Xn.setColorAt(l,a.c)}),Xn.count=Qi.length,Xn.instanceMatrix.needsUpdate=!0,Xn.instanceColor&&(Xn.instanceColor.needsUpdate=!0));let s=Math.max(.2,(Li-sc)/Li),r=2*Math.tan(mn.fov*Math.PI/360);if(Kl+=(sc*.5-Kl)*t*.8,qe==="walk"){let a=dn(Sn-3.5,.35),l=dn(Sn+3.6,0);fi.set(a.x,2.35,a.z),Ii.set(l.x,.75,l.z)}else if(qe==="title"||qe==="room"){let a=qe==="room"?Math.max(1.9/(r*s),1.15/(r*mn.aspect)):Math.min(6.4,Math.max(2.3/(r*s),1.5/(r*mn.aspect)));fi.copy(Fe).addScaledVector(n.d,a*.93).addScaledVector(n.r,a*.36),fi.y=1.15,Ii.copy(Fe),Ii.y=.86}else if(pn){let a=qe==="foe",l=new pi().copy(pn).sub(Fe).setY(0),c=l.length();l.normalize();let h=new pi(-l.z,0,l.x),f=a?3.9:2.1,d=Math.min(a?7:8.5,Math.max(f/(r*mn.aspect),(a?2.7:2.3)/(r*s))),p=a?.72:.16;Ii.copy(Fe).addScaledVector(l,c*(a?.56:.5)),fi.copy(Ii).addScaledVector(h,d*Math.cos(p)).addScaledVector(l,-d*Math.sin(p)),fi.y=a?1.75:1.3,Ii.y=a?.92:.84}let o=ac?1:1-Math.exp(-i*(qe==="walk"?3.6:4.2));ac=!1,mu.lerp(fi,o),gu.lerp(Ii,o),mn.position.copy(mu),mn.lookAt(gu),mn.setViewOffset(Gs,Li,0,Kl,Gs,Li),qn.position.set(Fe.x+5,13,Fe.z+6.5),qn.target.position.set(Fe.x,0,Fe.z-1.5),Pa.position.set(Fe.x-6,6,Fe.z-9),Pa.target.position.copy(Fe),rc&&rc.tick(Wn,Fe,i)}var Ca=i=>{Sn=ts=i,La=null,Da=1,ac=!0,_e&&(_e.root.rotation.y=Ci(dn(i).d))},ic=i=>new Promise(t=>{if(i<=Sn+.01)return t();qe="walk",pn=null,ts=i,La=t}),bu=["#ff8fb9","#ffffff","#ffd24a","#7fc0ff"],Au={kind:3,load(i){let t=0,e=()=>i(Math.min(99,Math.round(++t/24*100)));return Promise.all([eu(ke,di,e).then(n=>rc=n),this.dress(Hs).then(e)]).then(()=>{Ca(1.2),requestAnimationFrame(n=>{oc=n,Eu(n)})})},dress(i){return Hs=i,dv()},face:Vs,jump(i=1){mr=i},walking:()=>ts>Sn,fast(){Da=2.1},sheet(i){sc=i},low(i){if(i===void 0)return di;di=i,Su("civic-view",di?"low":"hi"),Un.shadowMap.enabled=!di,qn.castShadow=!di,ke.traverse(t=>{t.material&&[].concat(t.material).forEach(e=>e.needsUpdate=!0)}),Ia=1,Ua()},set(i,t){mv(),Pi=i||[],Ws=t||[],qe="title",pn=null},home(){this.set(),Ca(1.2),Vs("calm"),qe="title"},room(){qe="room",pn=null},title(){qe="title",pn=null,_e&&(pn=null)},from(i){Ca(i?yn(i)-3.4:1.2)},async toNpc(i){Vs("calm");let t=xu(i);xu(i+1),gv(i-1),Ws.length&&jl(Pi[i].stop/6|0),await Promise.all([t,ic(yn(Pi[i].stop)-.55)]);let e=en.get(i);!e||!e.key||(pn=e.root.position.clone(),qe="talk")},talk(i,t=0){let e=en.get(i);!e||!e.key||(e.A=pv[t%3],e.talk=!0,Object.assign(e.T,e.A))},hush(i){let t=en.get(i);!t||!t.key||(t.talk=!1,Object.assign(t.T,Vn.calm))},async toFoe(i){Vs("calm"),await Promise.all([jl(i),ic(yn(i*6+5)-.45)]);let t=Ye[i];!t||!t.g||(pn=t.b0.p.clone(),qe="foe",Vs("shock"),t.sh=1,jl(i+1))},shake(i,t){Ye[i]&&(Ye[i].sh=t)},sad(i){let t=Ye[i];t.idle.visible=!1,t.sad.visible=!0},gone(i){let t=Ye[i];t.dead=!0,Ql(t.b0.p.clone().setY(.8),bu,40)},cheer(i){if(mr=1,i!==void 0&&Ye[i])Ye[i].sh=1.8,Ql(pn.clone().setY(1),Ws[i].c);else{for(let t of en.values())t.talk&&(t.hop=1);Ql(Fe.clone().setY(1.7),bu,14)}},async hall(i){let t=yn(ba-1)+Ri+1.5;i?Ca(t):await ic(t),qe="title",pn=null}};fu(Au);window.DBG={ff:i=>{for(let t=0;t<i*30;t++)Tu(1/30)},R:Un,S:ke,C:mn,people:en,foes:Ye,sc:Au,draw:()=>Un.render(ke,mn),get s(){return Sn}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
