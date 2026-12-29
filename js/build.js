(()=>{var Fs=300;var ls=1e3,Dn=1001,cs=1002,hs=1003;var yr=1006;var br=1008;var vr=1009;var Mr=1014,Sr=1015;var wr=1020;var Ar=1023;var mi=1026,fs=1027;var $n=2300,Ti=2301,gi=2302,us=2400,ds=2401,ps=2402;var Os="",oe="srgb",Zi="srgb-linear",Er="display-p3",Bs="display-p3-linear",Ci="linear",ms="srgb",gs="rec709",_s="p3";var Tr=515;var xs=35044;var Nn=2e3,ys=2001,pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bc=Math.PI/180,vc=180/Math.PI;function qn(){let l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mt[l&255]+mt[l>>8&255]+mt[l>>16&255]+mt[l>>24&255]+"-"+mt[t&255]+mt[t>>8&255]+"-"+mt[t>>16&15|64]+mt[t>>24&255]+"-"+mt[e&63|128]+mt[e>>8&255]+"-"+mt[e>>16&255]+mt[e>>24&255]+mt[n&255]+mt[n>>8&255]+mt[n>>16&255]+mt[n>>24&255]).toLowerCase()}function Ct(l,t,e){return Math.max(t,Math.min(e,l))}function Cr(l,t){return(l%t+t)%t}function _i(l,t,e){return(1-e)*l+e*t}function cn(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function Et(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}var _t=class l{constructor(t=0,e=0){l.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ct(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z=class l{constructor(t,e,n,i,s,r,a,c,u){l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,u)}set(t,e,n,i,s,r,a,c,u){let o=this.elements;return o[0]=t,o[1]=i,o[2]=a,o[3]=e,o[4]=s,o[5]=c,o[6]=n,o[7]=r,o[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],u=n[1],o=n[4],d=n[7],p=n[2],h=n[5],f=n[8],m=i[0],g=i[3],_=i[6],M=i[1],b=i[4],S=i[7],E=i[2],v=i[5],w=i[8];return s[0]=r*m+a*M+c*E,s[3]=r*g+a*b+c*v,s[6]=r*_+a*S+c*w,s[1]=u*m+o*M+d*E,s[4]=u*g+o*b+d*v,s[7]=u*_+o*S+d*w,s[2]=p*m+h*M+f*E,s[5]=p*g+h*b+f*v,s[8]=p*_+h*S+f*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],u=t[7],o=t[8];return e*r*o-e*a*u-n*s*o+n*a*c+i*s*u-i*r*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],u=t[7],o=t[8],d=o*r-a*u,p=a*c-o*s,h=u*s-r*c,f=e*d+n*p+i*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=d*m,t[1]=(i*u-o*n)*m,t[2]=(a*n-i*r)*m,t[3]=p*m,t[4]=(o*e-i*c)*m,t[5]=(i*s-a*e)*m,t[6]=h*m,t[7]=(n*c-u*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*r+u*a)+r+t,-i*u,i*c,-i*(-u*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xi.makeScale(t,e)),this}rotate(t){return this.premultiply(xi.makeRotation(-t)),this}translate(t,e){return this.premultiply(xi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xi=new z;function Rr(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function bs(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}var vs={};function Pr(l){l in vs||(vs[l]=!0,console.warn(l))}var Ms=new z().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ss=new z().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fn={[Zi]:{transfer:Ci,primaries:gs,toReference:l=>l,fromReference:l=>l},[oe]:{transfer:ms,primaries:gs,toReference:l=>l.convertSRGBToLinear(),fromReference:l=>l.convertLinearToSRGB()},[Bs]:{transfer:Ci,primaries:_s,toReference:l=>l.applyMatrix3(Ss),fromReference:l=>l.applyMatrix3(Ms)},[Er]:{transfer:ms,primaries:_s,toReference:l=>l.convertSRGBToLinear().applyMatrix3(Ss),fromReference:l=>l.applyMatrix3(Ms).convertLinearToSRGB()}},Ir=new Set([Zi,Bs]),Ht={enabled:!0,_workingColorSpace:Zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(l){if(!Ir.has(l))throw new Error(`Unsupported working color space, "${l}".`);this._workingColorSpace=l},convert:function(l,t,e){if(this.enabled===!1||t===e||!t||!e)return l;let n=Fn[t].toReference,i=Fn[e].fromReference;return i(n(l))},fromWorkingColorSpace:function(l,t){return this.convert(l,this._workingColorSpace,t)},toWorkingColorSpace:function(l,t){return this.convert(l,t,this._workingColorSpace)},getPrimaries:function(l){return Fn[l].primaries},getTransfer:function(l){return l===Os?Ci:Fn[l].transfer}};function Je(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function yi(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var ze,Ri=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ze===void 0&&(ze=bs("canvas")),ze.width=t.width,ze.height=t.height;let n=ze.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ze}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Je(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Je(e[n]/255)*255):e[n]=Je(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lr=0,Pi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(bi(i[r].image)):s.push(bi(i[r]))}else s=bi(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function bi(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Ri.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ur=0,qe=class l extends pn{constructor(t=l.DEFAULT_IMAGE,e=l.DEFAULT_MAPPING,n=Dn,i=Dn,s=yr,r=br,a=Ar,c=vr,u=l.DEFAULT_ANISOTROPY,o=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ur++}),this.uuid=qn(),this.name="",this.source=new Pi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case cs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case cs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Fs;qe.DEFAULT_ANISOTROPY=1;var Zt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],u=n[i+1],o=n[i+2],d=n[i+3],p=s[r+0],h=s[r+1],f=s[r+2],m=s[r+3];if(a===0){t[e+0]=c,t[e+1]=u,t[e+2]=o,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=f,t[e+3]=m;return}if(d!==m||c!==p||u!==h||o!==f){let g=1-a,_=c*p+u*h+o*f+d*m,M=_>=0?1:-1,b=1-_*_;if(b>Number.EPSILON){let E=Math.sqrt(b),v=Math.atan2(E,_*M);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E}let S=a*M;if(c=c*g+p*S,u=u*g+h*S,o=o*g+f*S,d=d*g+m*S,g===1-a){let E=1/Math.sqrt(c*c+u*u+o*o+d*d);c*=E,u*=E,o*=E,d*=E}}t[e]=c,t[e+1]=u,t[e+2]=o,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],c=n[i+1],u=n[i+2],o=n[i+3],d=s[r],p=s[r+1],h=s[r+2],f=s[r+3];return t[e]=a*f+o*d+c*h-u*p,t[e+1]=c*f+o*p+u*d-a*h,t[e+2]=u*f+o*h+a*p-c*d,t[e+3]=o*f-a*d-c*p-u*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,u=a(n/2),o=a(i/2),d=a(s/2),p=c(n/2),h=c(i/2),f=c(s/2);switch(r){case"XYZ":this._x=p*o*d+u*h*f,this._y=u*h*d-p*o*f,this._z=u*o*f+p*h*d,this._w=u*o*d-p*h*f;break;case"YXZ":this._x=p*o*d+u*h*f,this._y=u*h*d-p*o*f,this._z=u*o*f-p*h*d,this._w=u*o*d+p*h*f;break;case"ZXY":this._x=p*o*d-u*h*f,this._y=u*h*d+p*o*f,this._z=u*o*f+p*h*d,this._w=u*o*d-p*h*f;break;case"ZYX":this._x=p*o*d-u*h*f,this._y=u*h*d+p*o*f,this._z=u*o*f-p*h*d,this._w=u*o*d+p*h*f;break;case"YZX":this._x=p*o*d+u*h*f,this._y=u*h*d+p*o*f,this._z=u*o*f-p*h*d,this._w=u*o*d-p*h*f;break;case"XZY":this._x=p*o*d-u*h*f,this._y=u*h*d-p*o*f,this._z=u*o*f+p*h*d,this._w=u*o*d+p*h*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],u=e[2],o=e[6],d=e[10],p=n+a+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(o-c)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(o-c)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(c+o)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(c+o)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ct(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,u=e._z,o=e._w;return this._x=n*o+r*a+i*u-s*c,this._y=i*o+r*c+s*a-n*u,this._z=s*o+r*u+n*c-i*a,this._w=r*o-n*a-i*c-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let u=Math.sqrt(c),o=Math.atan2(u,a),d=Math.sin((1-e)*o)/u,p=Math.sin(e*o)/u;return this._w=r*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class l{constructor(t=0,e=0,n=0){l.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ws.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ws.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,u=2*(r*i-a*n),o=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+c*u+r*d-a*o,this.y=n+c*o+a*u-s*d,this.z=i+c*d+s*o-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vi.copy(this).projectOnVector(t),this.sub(vi)}reflect(t){return this.sub(vi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ct(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vi=new P,ws=new Zt,Ae=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Gt):Gt.fromBufferAttribute(s,r),Gt.applyMatrix4(t.matrixWorld),this.expandByPoint(Gt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),On.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),On.copy(n.boundingBox)),On.applyMatrix4(t.matrixWorld),this.union(On)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Gt),Gt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hn),Bn.subVectors(this.max,hn),ke.subVectors(t.a,hn),Ve.subVectors(t.b,hn),He.subVectors(t.c,hn),ie.subVectors(Ve,ke),se.subVectors(He,Ve),Me.subVectors(ke,He);let e=[0,-ie.z,ie.y,0,-se.z,se.y,0,-Me.z,Me.y,ie.z,0,-ie.x,se.z,0,-se.x,Me.z,0,-Me.x,-ie.y,ie.x,0,-se.y,se.x,0,-Me.y,Me.x,0];return!Mi(e,ke,Ve,He,Bn)||(e=[1,0,0,0,1,0,0,0,1],!Mi(e,ke,Ve,He,Bn))?!1:(zn.crossVectors(ie,se),e=[zn.x,zn.y,zn.z],Mi(e,ke,Ve,He,Bn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qt=[new P,new P,new P,new P,new P,new P,new P,new P],Gt=new P,On=new Ae,ke=new P,Ve=new P,He=new P,ie=new P,se=new P,Me=new P,hn=new P,Bn=new P,zn=new P,Se=new P;function Mi(l,t,e,n,i){for(let s=0,r=l.length-3;s<=r;s+=3){Se.fromArray(l,s);let a=i.x*Math.abs(Se.x)+i.y*Math.abs(Se.y)+i.z*Math.abs(Se.z),c=t.dot(Se),u=e.dot(Se),o=n.dot(Se);if(Math.max(-Math.max(c,u,o),Math.min(c,u,o))>a)return!1}return!0}var Dr=new Ae,fn=new P,Si=new P,mn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dr.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fn.subVectors(t,this.center);let e=fn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Si.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fn.copy(t.center).add(Si)),this.expandByPoint(fn.copy(t.center).sub(Si))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};var Nt=class l{constructor(t,e,n,i,s,r,a,c,u,o,d,p,h,f,m,g){l.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,u,o,d,p,h,f,m,g)}set(t,e,n,i,s,r,a,c,u,o,d,p,h,f,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=c,_[2]=u,_[6]=o,_[10]=d,_[14]=p,_[3]=h,_[7]=f,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ge.setFromMatrixColumn(t,0).length(),s=1/Ge.setFromMatrixColumn(t,1).length(),r=1/Ge.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),u=Math.sin(i),o=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let p=r*o,h=r*d,f=a*o,m=a*d;e[0]=c*o,e[4]=-c*d,e[8]=u,e[1]=h+f*u,e[5]=p-m*u,e[9]=-a*c,e[2]=m-p*u,e[6]=f+h*u,e[10]=r*c}else if(t.order==="YXZ"){let p=c*o,h=c*d,f=u*o,m=u*d;e[0]=p+m*a,e[4]=f*a-h,e[8]=r*u,e[1]=r*d,e[5]=r*o,e[9]=-a,e[2]=h*a-f,e[6]=m+p*a,e[10]=r*c}else if(t.order==="ZXY"){let p=c*o,h=c*d,f=u*o,m=u*d;e[0]=p-m*a,e[4]=-r*d,e[8]=f+h*a,e[1]=h+f*a,e[5]=r*o,e[9]=m-p*a,e[2]=-r*u,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){let p=r*o,h=r*d,f=a*o,m=a*d;e[0]=c*o,e[4]=f*u-h,e[8]=p*u+m,e[1]=c*d,e[5]=m*u+p,e[9]=h*u-f,e[2]=-u,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){let p=r*c,h=r*u,f=a*c,m=a*u;e[0]=c*o,e[4]=m-p*d,e[8]=f*d+h,e[1]=d,e[5]=r*o,e[9]=-a*o,e[2]=-u*o,e[6]=h*d+f,e[10]=p-m*d}else if(t.order==="XZY"){let p=r*c,h=r*u,f=a*c,m=a*u;e[0]=c*o,e[4]=-d,e[8]=u*o,e[1]=p*d+m,e[5]=r*o,e[9]=h*d-f,e[2]=f*d-h,e[6]=a*o,e[10]=m*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nr,t,Fr)}lookAt(t,e,n){let i=this.elements;return Ut.subVectors(t,e),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),re.crossVectors(n,Ut),re.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),re.crossVectors(n,Ut)),re.normalize(),kn.crossVectors(Ut,re),i[0]=re.x,i[4]=kn.x,i[8]=Ut.x,i[1]=re.y,i[5]=kn.y,i[9]=Ut.y,i[2]=re.z,i[6]=kn.z,i[10]=Ut.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],u=n[12],o=n[1],d=n[5],p=n[9],h=n[13],f=n[2],m=n[6],g=n[10],_=n[14],M=n[3],b=n[7],S=n[11],E=n[15],v=i[0],w=i[4],T=i[8],x=i[12],y=i[1],A=i[5],R=i[9],C=i[13],L=i[2],U=i[6],D=i[10],N=i[14],G=i[3],j=i[7],At=i[11],vt=i[15];return s[0]=r*v+a*y+c*L+u*G,s[4]=r*w+a*A+c*U+u*j,s[8]=r*T+a*R+c*D+u*At,s[12]=r*x+a*C+c*N+u*vt,s[1]=o*v+d*y+p*L+h*G,s[5]=o*w+d*A+p*U+h*j,s[9]=o*T+d*R+p*D+h*At,s[13]=o*x+d*C+p*N+h*vt,s[2]=f*v+m*y+g*L+_*G,s[6]=f*w+m*A+g*U+_*j,s[10]=f*T+m*R+g*D+_*At,s[14]=f*x+m*C+g*N+_*vt,s[3]=M*v+b*y+S*L+E*G,s[7]=M*w+b*A+S*U+E*j,s[11]=M*T+b*R+S*D+E*At,s[15]=M*x+b*C+S*N+E*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],u=t[13],o=t[2],d=t[6],p=t[10],h=t[14],f=t[3],m=t[7],g=t[11],_=t[15];return f*(+s*c*d-i*u*d-s*a*p+n*u*p+i*a*h-n*c*h)+m*(+e*c*h-e*u*p+s*r*p-i*r*h+i*u*o-s*c*o)+g*(+e*u*d-e*a*h-s*r*d+n*r*h+s*a*o-n*u*o)+_*(-i*a*o-e*c*d+e*a*p+i*r*d-n*r*p+n*c*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],u=t[7],o=t[8],d=t[9],p=t[10],h=t[11],f=t[12],m=t[13],g=t[14],_=t[15],M=d*g*u-m*p*u+m*c*h-a*g*h-d*c*_+a*p*_,b=f*p*u-o*g*u-f*c*h+r*g*h+o*c*_-r*p*_,S=o*m*u-f*d*u+f*a*h-r*m*h-o*a*_+r*d*_,E=f*d*c-o*m*c-f*a*p+r*m*p+o*a*g-r*d*g,v=e*M+n*b+i*S+s*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=M*w,t[1]=(m*p*s-d*g*s-m*i*h+n*g*h+d*i*_-n*p*_)*w,t[2]=(a*g*s-m*c*s+m*i*u-n*g*u-a*i*_+n*c*_)*w,t[3]=(d*c*s-a*p*s-d*i*u+n*p*u+a*i*h-n*c*h)*w,t[4]=b*w,t[5]=(o*g*s-f*p*s+f*i*h-e*g*h-o*i*_+e*p*_)*w,t[6]=(f*c*s-r*g*s-f*i*u+e*g*u+r*i*_-e*c*_)*w,t[7]=(r*p*s-o*c*s+o*i*u-e*p*u-r*i*h+e*c*h)*w,t[8]=S*w,t[9]=(f*d*s-o*m*s-f*n*h+e*m*h+o*n*_-e*d*_)*w,t[10]=(r*m*s-f*a*s+f*n*u-e*m*u-r*n*_+e*a*_)*w,t[11]=(o*a*s-r*d*s-o*n*u+e*d*u+r*n*h-e*a*h)*w,t[12]=E*w,t[13]=(o*m*i-f*d*i+f*n*p-e*m*p-o*n*g+e*d*g)*w,t[14]=(f*a*i-r*m*i-f*n*c+e*m*c+r*n*g-e*a*g)*w,t[15]=(r*d*i-o*a*i+o*n*c-e*d*c-r*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,u=s*r,o=s*a;return this.set(u*r+n,u*a-i*c,u*c+i*a,0,u*a+i*c,o*a+n,o*c-i*r,0,u*c-i*a,o*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,u=s+s,o=r+r,d=a+a,p=s*u,h=s*o,f=s*d,m=r*o,g=r*d,_=a*d,M=c*u,b=c*o,S=c*d,E=n.x,v=n.y,w=n.z;return i[0]=(1-(m+_))*E,i[1]=(h+S)*E,i[2]=(f-b)*E,i[3]=0,i[4]=(h-S)*v,i[5]=(1-(p+_))*v,i[6]=(g+M)*v,i[7]=0,i[8]=(f+b)*w,i[9]=(g-M)*w,i[10]=(1-(p+m))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ge.set(i[0],i[1],i[2]).length(),r=Ge.set(i[4],i[5],i[6]).length(),a=Ge.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Wt.copy(this);let u=1/s,o=1/r,d=1/a;return Wt.elements[0]*=u,Wt.elements[1]*=u,Wt.elements[2]*=u,Wt.elements[4]*=o,Wt.elements[5]*=o,Wt.elements[6]*=o,Wt.elements[8]*=d,Wt.elements[9]*=d,Wt.elements[10]*=d,e.setFromRotationMatrix(Wt),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Nn){let c=this.elements,u=2*s/(e-t),o=2*s/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),h,f;if(a===Nn)h=-(r+s)/(r-s),f=-2*r*s/(r-s);else if(a===ys)h=-r/(r-s),f=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=o,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Nn){let c=this.elements,u=1/(e-t),o=1/(n-i),d=1/(r-s),p=(e+t)*u,h=(n+i)*o,f,m;if(a===Nn)f=(r+s)*d,m=-2*d;else if(a===ys)f=s*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*o,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=m,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ge=new P,Wt=new Nt,Nr=new P(0,0,0),Fr=new P(1,1,1),re=new P,kn=new P,Ut=new P,As=new Nt,Es=new Zt,Ke=class l{constructor(t=0,e=0,n=0,i=l.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],u=i[5],o=i[9],d=i[2],p=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-o,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-o,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-o,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return As.makeRotationFromQuaternion(t),this.setFromRotationMatrix(As,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Es.setFromEuler(this),this.setFromQuaternion(Es,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Ii=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Or=0,Ts=new P,We=new Zt,jt=new Nt,Vn=new P,un=new P,Br=new P,zr=new Zt,Cs=new P(1,0,0),Rs=new P(0,1,0),Ps=new P(0,0,1),Is={type:"added"},kr={type:"removed"},Xe={type:"childadded",child:null},wi={type:"childremoved",child:null},Qe=class l extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let t=new P,e=new Ke,n=new Zt,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new z}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ii,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return We.setFromAxisAngle(t,e),this.quaternion.multiply(We),this}rotateOnWorldAxis(t,e){return We.setFromAxisAngle(t,e),this.quaternion.premultiply(We),this}rotateX(t){return this.rotateOnAxis(Cs,t)}rotateY(t){return this.rotateOnAxis(Rs,t)}rotateZ(t){return this.rotateOnAxis(Ps,t)}translateOnAxis(t,e){return Ts.copy(t).applyQuaternion(this.quaternion),this.position.add(Ts.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cs,t)}translateY(t){return this.translateOnAxis(Rs,t)}translateZ(t){return this.translateOnAxis(Ps,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vn.copy(t):Vn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jt.lookAt(un,Vn,this.up):jt.lookAt(Vn,un,this.up),this.quaternion.setFromRotationMatrix(jt),i&&(jt.extractRotation(i.matrixWorld),We.setFromRotationMatrix(jt),this.quaternion.premultiply(We.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Is),Xe.child=t,this.dispatchEvent(Xe),Xe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kr),wi.child=t,this.dispatchEvent(wi),wi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jt.multiply(t.parent.matrixWorld)),t.applyMatrix4(jt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Is),Xe.child=t,this.dispatchEvent(Xe),Xe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,t,Br),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,zr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,o=c.length;u<o;u++){let d=c[u];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=r(t.geometries),c=r(t.materials),u=r(t.textures),o=r(t.images),d=r(t.shapes),p=r(t.skeletons),h=r(t.animations),f=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),o.length>0&&(n.images=o),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),f.length>0&&(n.nodes=f)}return n.object=i,n;function r(a){let c=[];for(let u in a){let o=a[u];delete o.metadata,c.push(o)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Qe.DEFAULT_UP=new P(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ae={h:0,s:0,l:0},Hn={h:0,s:0,l:0};function Ai(l,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?l+(t-l)*6*e:e<1/2?t:e<2/3?l+(t-l)*6*(2/3-e):l}var it=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ht.workingColorSpace){if(t=Cr(t,1),e=Ct(e,0,1),n=Ct(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ai(r,s,t+1/3),this.g=Ai(r,s,t),this.b=Ai(r,s,t-1/3)}return Ht.toWorkingColorSpace(this,i),this}setStyle(t,e=oe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oe){let n=zs[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Je(t.r),this.g=Je(t.g),this.b=Je(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oe){return Ht.fromWorkingColorSpace(gt.copy(this),t),Math.round(Ct(gt.r*255,0,255))*65536+Math.round(Ct(gt.g*255,0,255))*256+Math.round(Ct(gt.b*255,0,255))}getHexString(t=oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(gt.copy(this),e);let n=gt.r,i=gt.g,s=gt.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,u,o=(a+r)/2;if(a===r)c=0,u=0;else{let d=r-a;switch(u=o<=.5?d/(r+a):d/(2-r-a),r){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=o,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(gt.copy(this),e),t.r=gt.r,t.g=gt.g,t.b=gt.b,t}getStyle(t=oe){Ht.fromWorkingColorSpace(gt.copy(this),t);let e=gt.r,n=gt.g,i=gt.b;return t!==oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ae),this.setHSL(ae.h+t,ae.s+e,ae.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ae),t.getHSL(Hn);let n=_i(ae.h,Hn.h,e),i=_i(ae.s,Hn.s,e),s=_i(ae.l,Hn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gt=new it;it.NAMES=zs;var rt=new P,Gn=new _t,xt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Sr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Pr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXY(e,Gn.x,Gn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rt.fromBufferAttribute(this,e),rt.applyMatrix3(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rt.fromBufferAttribute(this,e),rt.applyMatrix4(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rt.fromBufferAttribute(this,e),rt.applyNormalMatrix(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rt.fromBufferAttribute(this,e),rt.transformDirection(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Et(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xs&&(t.usage=this.usage),t}};var Li=class extends xt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ui=class extends xt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Di=class extends xt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vr=0,Bt=new Nt,Ei=new Qe,Ye=new P,Dt=new Ae,dn=new Ae,ut=new P,Zn=class l extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vr++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rr(t)?Ui:Li)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new z().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bt.makeRotationFromQuaternion(t),this.applyMatrix4(Bt),this}rotateX(t){return Bt.makeRotationX(t),this.applyMatrix4(Bt),this}rotateY(t){return Bt.makeRotationY(t),this.applyMatrix4(Bt),this}rotateZ(t){return Bt.makeRotationZ(t),this.applyMatrix4(Bt),this}translate(t,e,n){return Bt.makeTranslation(t,e,n),this.applyMatrix4(Bt),this}scale(t,e,n){return Bt.makeScale(t,e,n),this.applyMatrix4(Bt),this}lookAt(t){return Ei.lookAt(t),Ei.updateMatrix(),this.applyMatrix4(Ei.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ye).negate(),this.translate(Ye.x,Ye.y,Ye.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Di(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Dt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(ut.addVectors(Dt.min,dn.min),Dt.expandByPoint(ut),ut.addVectors(Dt.max,dn.max),Dt.expandByPoint(ut)):(Dt.expandByPoint(dn.min),Dt.expandByPoint(dn.max))}Dt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)ut.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ut));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],c=this.morphTargetsRelative;for(let u=0,o=a.count;u<o;u++)ut.fromBufferAttribute(a,u),c&&(Ye.fromBufferAttribute(t,u),ut.add(Ye)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new P,c[T]=new P;let u=new P,o=new P,d=new P,p=new _t,h=new _t,f=new _t,m=new P,g=new P;function _(T,x,y){u.fromBufferAttribute(n,T),o.fromBufferAttribute(n,x),d.fromBufferAttribute(n,y),p.fromBufferAttribute(s,T),h.fromBufferAttribute(s,x),f.fromBufferAttribute(s,y),o.sub(u),d.sub(u),h.sub(p),f.sub(p);let A=1/(h.x*f.y-f.x*h.y);isFinite(A)&&(m.copy(o).multiplyScalar(f.y).addScaledVector(d,-h.y).multiplyScalar(A),g.copy(d).multiplyScalar(h.x).addScaledVector(o,-f.x).multiplyScalar(A),a[T].add(m),a[x].add(m),a[y].add(m),c[T].add(g),c[x].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,x=M.length;T<x;++T){let y=M[T],A=y.start,R=y.count;for(let C=A,L=A+R;C<L;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new P,S=new P,E=new P,v=new P;function w(T){E.fromBufferAttribute(i,T),v.copy(E);let x=a[T];b.copy(x),b.sub(E.multiplyScalar(E.dot(x))).normalize(),S.crossVectors(v,x);let A=S.dot(c[T])<0?-1:1;r.setXYZW(T,b.x,b.y,b.z,A)}for(let T=0,x=M.length;T<x;++T){let y=M[T],A=y.start,R=y.count;for(let C=A,L=A+R;C<L;C+=3)w(t.getX(C+0)),w(t.getX(C+1)),w(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let i=new P,s=new P,r=new P,a=new P,c=new P,u=new P,o=new P,d=new P;if(t)for(let p=0,h=t.count;p<h;p+=3){let f=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.subVectors(r,s),d.subVectors(i,s),o.cross(d),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),a.add(o),c.add(o),u.add(o),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let p=0,h=e.count;p<h;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),o.subVectors(r,s),d.subVectors(i,s),o.cross(d),n.setXYZ(p+0,o.x,o.y,o.z),n.setXYZ(p+1,o.x,o.y,o.z),n.setXYZ(p+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ut.fromBufferAttribute(t,e),ut.normalize(),t.setXYZ(e,ut.x,ut.y,ut.z)}toNonIndexed(){function t(a,c){let u=a.array,o=a.itemSize,d=a.normalized,p=new u.constructor(c.length*o),h=0,f=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?h=c[m]*a.data.stride+a.offset:h=c[m]*o;for(let _=0;_<o;_++)p[f++]=u[h++]}return new xt(p,o,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new l,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],u=t(c,n);e.setAttribute(a,u)}let s=this.morphAttributes;for(let a in s){let c=[],u=s[a];for(let o=0,d=u.length;o<d;o++){let p=u[o],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],o=[];for(let d=0,p=u.length;d<p;d++){let h=u[d];o.push(h.toJSON(t.data))}o.length>0&&(i[c]=o,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let u in i){let o=i[u];this.setAttribute(u,o.clone(e))}let s=t.morphAttributes;for(let u in s){let o=[],d=s[u];for(let p=0,h=d.length;p<h;p++)o.push(d[p].clone(e));this.morphAttributes[u]=o}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let u=0,o=r.length;u<o;u++){let d=r[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};function Hr(l){let t={};for(let e in l){t[e]={};for(let n in l[e]){let i=l[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tt(l){let t={};for(let e=0;e<l.length;e++){let n=Hr(l[e]);for(let i in n)t[i]=n[i]}return t}var Gr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wr=`#ifdef USE_ALPHAHASH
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
#endif`,Xr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$r=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jr=`#ifdef USE_AOMAP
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
#endif`,qr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kr=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Qr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,jr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ta=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ea=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,na=`#ifdef USE_IRIDESCENCE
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
#endif`,ia=`#ifdef USE_BUMPMAP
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
#endif`,sa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ra=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,la=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ca=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ha=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fa=`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
#endif`,ua=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,da=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pa=`vec3 transformedNormal = objectNormal;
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
#endif`,ma=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ga=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_a=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xa=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ya="gl_FragColor = linearToOutputTexel( gl_FragColor );",ba=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,va=`#ifdef USE_ENVMAP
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
#endif`,Ma=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sa=`#ifdef USE_ENVMAP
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
#endif`,wa=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Aa=`#ifdef USE_ENVMAP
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
#endif`,Ea=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ta=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ca=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ra=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pa=`#ifdef USE_GRADIENTMAP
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
}`,Ia=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,La=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ua=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Da=`uniform bool receiveShadow;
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
#endif`,Na=`#ifdef USE_ENVMAP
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
#endif`,Fa=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ba=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,za=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ka=`PhysicalMaterial material;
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
#endif`,Va=`struct PhysicalMaterial {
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
}`,Ha=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Ga=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xa=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ya=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$a=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Za=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ja=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qa=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ka=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qa=`#if defined( USE_POINTS_UV )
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
#endif`,ja=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,to=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eo=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,no=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,io=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,so=`#ifdef USE_MORPHTARGETS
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
#endif`,ro=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ao=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oo=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,co=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ho=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fo=`#ifdef USE_NORMALMAP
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
#endif`,uo=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,po=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mo=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,go=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_o=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xo=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,yo=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bo=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vo=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mo=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,So=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ao=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,Eo=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,To=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Co=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ro=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Po=`#ifdef USE_SKINNING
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
#endif`,Io=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lo=`#ifdef USE_SKINNING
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
#endif`,Uo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Do=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,No=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fo=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oo=`#ifdef USE_TRANSMISSION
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
#endif`,Bo=`#ifdef USE_TRANSMISSION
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
#endif`,zo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ko=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ho=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Go=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wo=`uniform sampler2D t2D;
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
}`,Xo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$o=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jo=`#include <common>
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
}`,qo=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Ko=`#define DISTANCE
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
}`,Qo=`#define DISTANCE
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
}`,jo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,el=`uniform float scale;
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
}`,nl=`uniform vec3 diffuse;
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
}`,il=`#include <common>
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
}`,sl=`uniform vec3 diffuse;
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
}`,rl=`#define LAMBERT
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
}`,al=`#define LAMBERT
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
}`,ol=`#define MATCAP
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
}`,ll=`#define MATCAP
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
}`,cl=`#define NORMAL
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
}`,hl=`#define NORMAL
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
}`,fl=`#define PHONG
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
}`,ul=`#define PHONG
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
}`,dl=`#define STANDARD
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
}`,pl=`#define STANDARD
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
}`,ml=`#define TOON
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
}`,gl=`#define TOON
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
}`,_l=`uniform float size;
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
}`,xl=`uniform vec3 diffuse;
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
}`,yl=`#include <common>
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
}`,bl=`uniform vec3 color;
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
}`,vl=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ml=`uniform vec3 diffuse;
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
}`,k={alphahash_fragment:Gr,alphahash_pars_fragment:Wr,alphamap_fragment:Xr,alphamap_pars_fragment:Yr,alphatest_fragment:$r,alphatest_pars_fragment:Zr,aomap_fragment:Jr,aomap_pars_fragment:qr,batching_pars_vertex:Kr,batching_vertex:Qr,begin_vertex:jr,beginnormal_vertex:ta,bsdfs:ea,iridescence_fragment:na,bumpmap_pars_fragment:ia,clipping_planes_fragment:sa,clipping_planes_pars_fragment:ra,clipping_planes_pars_vertex:aa,clipping_planes_vertex:oa,color_fragment:la,color_pars_fragment:ca,color_pars_vertex:ha,color_vertex:fa,common:ua,cube_uv_reflection_fragment:da,defaultnormal_vertex:pa,displacementmap_pars_vertex:ma,displacementmap_vertex:ga,emissivemap_fragment:_a,emissivemap_pars_fragment:xa,colorspace_fragment:ya,colorspace_pars_fragment:ba,envmap_fragment:va,envmap_common_pars_fragment:Ma,envmap_pars_fragment:Sa,envmap_pars_vertex:wa,envmap_physical_pars_fragment:Na,envmap_vertex:Aa,fog_vertex:Ea,fog_pars_vertex:Ta,fog_fragment:Ca,fog_pars_fragment:Ra,gradientmap_pars_fragment:Pa,lightmap_pars_fragment:Ia,lights_lambert_fragment:La,lights_lambert_pars_fragment:Ua,lights_pars_begin:Da,lights_toon_fragment:Fa,lights_toon_pars_fragment:Oa,lights_phong_fragment:Ba,lights_phong_pars_fragment:za,lights_physical_fragment:ka,lights_physical_pars_fragment:Va,lights_fragment_begin:Ha,lights_fragment_maps:Ga,lights_fragment_end:Wa,logdepthbuf_fragment:Xa,logdepthbuf_pars_fragment:Ya,logdepthbuf_pars_vertex:$a,logdepthbuf_vertex:Za,map_fragment:Ja,map_pars_fragment:qa,map_particle_fragment:Ka,map_particle_pars_fragment:Qa,metalnessmap_fragment:ja,metalnessmap_pars_fragment:to,morphinstance_vertex:eo,morphcolor_vertex:no,morphnormal_vertex:io,morphtarget_pars_vertex:so,morphtarget_vertex:ro,normal_fragment_begin:ao,normal_fragment_maps:oo,normal_pars_fragment:lo,normal_pars_vertex:co,normal_vertex:ho,normalmap_pars_fragment:fo,clearcoat_normal_fragment_begin:uo,clearcoat_normal_fragment_maps:po,clearcoat_pars_fragment:mo,iridescence_pars_fragment:go,opaque_fragment:_o,packing:xo,premultiplied_alpha_fragment:yo,project_vertex:bo,dithering_fragment:vo,dithering_pars_fragment:Mo,roughnessmap_fragment:So,roughnessmap_pars_fragment:wo,shadowmap_pars_fragment:Ao,shadowmap_pars_vertex:Eo,shadowmap_vertex:To,shadowmask_pars_fragment:Co,skinbase_vertex:Ro,skinning_pars_vertex:Po,skinning_vertex:Io,skinnormal_vertex:Lo,specularmap_fragment:Uo,specularmap_pars_fragment:Do,tonemapping_fragment:No,tonemapping_pars_fragment:Fo,transmission_fragment:Oo,transmission_pars_fragment:Bo,uv_pars_fragment:zo,uv_pars_vertex:ko,uv_vertex:Vo,worldpos_vertex:Ho,background_vert:Go,background_frag:Wo,backgroundCube_vert:Xo,backgroundCube_frag:Yo,cube_vert:$o,cube_frag:Zo,depth_vert:Jo,depth_frag:qo,distanceRGBA_vert:Ko,distanceRGBA_frag:Qo,equirect_vert:jo,equirect_frag:tl,linedashed_vert:el,linedashed_frag:nl,meshbasic_vert:il,meshbasic_frag:sl,meshlambert_vert:rl,meshlambert_frag:al,meshmatcap_vert:ol,meshmatcap_frag:ll,meshnormal_vert:cl,meshnormal_frag:hl,meshphong_vert:fl,meshphong_frag:ul,meshphysical_vert:dl,meshphysical_frag:pl,meshtoon_vert:ml,meshtoon_frag:gl,points_vert:_l,points_frag:xl,shadow_vert:yl,shadow_frag:bl,sprite_vert:vl,sprite_frag:Ml},I={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},Ls={basic:{uniforms:Tt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:k.meshbasic_vert,fragmentShader:k.meshbasic_frag},lambert:{uniforms:Tt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new it(0)}}]),vertexShader:k.meshlambert_vert,fragmentShader:k.meshlambert_frag},phong:{uniforms:Tt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:k.meshphong_vert,fragmentShader:k.meshphong_frag},standard:{uniforms:Tt([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:k.meshphysical_vert,fragmentShader:k.meshphysical_frag},toon:{uniforms:Tt([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new it(0)}}]),vertexShader:k.meshtoon_vert,fragmentShader:k.meshtoon_frag},matcap:{uniforms:Tt([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:k.meshmatcap_vert,fragmentShader:k.meshmatcap_frag},points:{uniforms:Tt([I.points,I.fog]),vertexShader:k.points_vert,fragmentShader:k.points_frag},dashed:{uniforms:Tt([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:k.linedashed_vert,fragmentShader:k.linedashed_frag},depth:{uniforms:Tt([I.common,I.displacementmap]),vertexShader:k.depth_vert,fragmentShader:k.depth_frag},normal:{uniforms:Tt([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:k.meshnormal_vert,fragmentShader:k.meshnormal_frag},sprite:{uniforms:Tt([I.sprite,I.fog]),vertexShader:k.sprite_vert,fragmentShader:k.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:k.background_vert,fragmentShader:k.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:k.backgroundCube_vert,fragmentShader:k.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:k.cube_vert,fragmentShader:k.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:k.equirect_vert,fragmentShader:k.equirect_frag},distanceRGBA:{uniforms:Tt([I.common,I.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:k.distanceRGBA_vert,fragmentShader:k.distanceRGBA_frag},shadow:{uniforms:Tt([I.lights,I.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:k.shadow_vert,fragmentShader:k.shadow_frag}};Ls.physical={uniforms:Tt([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:k.meshphysical_vert,fragmentShader:k.meshphysical_frag};var we=(1+Math.sqrt(5))/2,$e=1/we,Mc=[new P(-we,$e,0),new P(we,$e,0),new P(-$e,0,we),new P($e,0,we),new P(0,we,-$e),new P(0,we,$e),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];var Ni=class extends qe{constructor(t,e,n,i,s,r,a,c,u,o=mi){if(o!==mi&&o!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&o===mi&&(n=Mr),n===void 0&&o===fs&&(n=wr),super(null,i,s,r,a,c,o,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hs,this.minFilter=c!==void 0?c:hs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Sl=new Ni(1,1);Sl.compareFunction=Tr;var Sc=new Float32Array(16),wc=new Float32Array(9),Ac=new Float32Array(4);var wl={triangulate:function(l,t,e=2){let n=t&&t.length,i=n?t[0]*e:l.length,s=ks(l,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,c,u,o,d,p,h;if(n&&(s=Rl(l,t,s,e)),l.length>80*e){a=u=l[0],c=o=l[1];for(let f=e;f<i;f+=e)d=l[f],p=l[f+1],d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>o&&(o=p);h=Math.max(u-a,o-c),h=h!==0?32767/h:0}return gn(s,r,e,a,c,h,0),r}};function ks(l,t,e,n,i){let s,r;if(i===kl(l,t,e,n)>0)for(s=t;s<e;s+=n)r=Us(s,l[s],l[s+1],r);else for(s=e-n;s>=t;s-=n)r=Us(s,l[s],l[s+1],r);return r&&Kn(r,r.next)&&(xn(r),r=r.next),r}function Ee(l,t){if(!l)return l;t||(t=l);let e=l,n;do if(n=!1,!e.steiner&&(Kn(e,e.next)||tt(e.prev,e,e.next)===0)){if(xn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gn(l,t,e,n,i,s,r){if(!l)return;!r&&s&&Dl(l,n,i,s);let a=l,c,u;for(;l.prev!==l.next;){if(c=l.prev,u=l.next,s?El(l,n,i,s):Al(l)){t.push(c.i/e|0),t.push(l.i/e|0),t.push(u.i/e|0),xn(l),l=u.next,a=u.next;continue}if(l=u,l===a){r?r===1?(l=Tl(Ee(l),t,e),gn(l,t,e,n,i,s,2)):r===2&&Cl(l,t,e,n,i,s):gn(Ee(l),t,e,n,i,s,1);break}}}function Al(l){let t=l.prev,e=l,n=l.next;if(tt(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,c=e.y,u=n.y,o=i<s?i<r?i:r:s<r?s:r,d=a<c?a<u?a:u:c<u?c:u,p=i>s?i>r?i:r:s>r?s:r,h=a>c?a>u?a:u:c>u?c:u,f=n.next;for(;f!==t;){if(f.x>=o&&f.x<=p&&f.y>=d&&f.y<=h&&Ze(i,a,s,c,r,u,f.x,f.y)&&tt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function El(l,t,e,n){let i=l.prev,s=l,r=l.next;if(tt(i,s,r)>=0)return!1;let a=i.x,c=s.x,u=r.x,o=i.y,d=s.y,p=r.y,h=a<c?a<u?a:u:c<u?c:u,f=o<d?o<p?o:p:d<p?d:p,m=a>c?a>u?a:u:c>u?c:u,g=o>d?o>p?o:p:d>p?d:p,_=Fi(h,f,t,e,n),M=Fi(m,g,t,e,n),b=l.prevZ,S=l.nextZ;for(;b&&b.z>=_&&S&&S.z<=M;){if(b.x>=h&&b.x<=m&&b.y>=f&&b.y<=g&&b!==i&&b!==r&&Ze(a,o,c,d,u,p,b.x,b.y)&&tt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=h&&S.x<=m&&S.y>=f&&S.y<=g&&S!==i&&S!==r&&Ze(a,o,c,d,u,p,S.x,S.y)&&tt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=_;){if(b.x>=h&&b.x<=m&&b.y>=f&&b.y<=g&&b!==i&&b!==r&&Ze(a,o,c,d,u,p,b.x,b.y)&&tt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=M;){if(S.x>=h&&S.x<=m&&S.y>=f&&S.y<=g&&S!==i&&S!==r&&Ze(a,o,c,d,u,p,S.x,S.y)&&tt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Tl(l,t,e){let n=l;do{let i=n.prev,s=n.next.next;!Kn(i,s)&&Vs(i,n,n.next,s)&&_n(i,s)&&_n(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),xn(n),xn(n.next),n=l=s),n=n.next}while(n!==l);return Ee(n)}function Cl(l,t,e,n,i,s){let r=l;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ol(r,a)){let c=Hs(r,a);r=Ee(r,r.next),c=Ee(c,c.next),gn(r,t,e,n,i,s,0),gn(c,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==l)}function Rl(l,t,e,n){let i=[],s,r,a,c,u;for(s=0,r=t.length;s<r;s++)a=t[s]*n,c=s<r-1?t[s+1]*n:l.length,u=ks(l,a,c,n,!1),u===u.next&&(u.steiner=!0),i.push(Fl(u));for(i.sort(Pl),s=0;s<i.length;s++)e=Il(i[s],e);return e}function Pl(l,t){return l.x-t.x}function Il(l,t){let e=Ll(l,t);if(!e)return t;let n=Hs(e,l);return Ee(n,n.next),Ee(e,e.next)}function Ll(l,t){let e=t,n=-1/0,i,s=l.x,r=l.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=s&&p>n&&(n=p,i=e.x<e.next.x?e:e.next,p===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,u=i.y,o=1/0,d;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&Ze(r<u?s:n,r,c,u,r<u?n:s,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(s-e.x),_n(e,l)&&(d<o||d===o&&(e.x>i.x||e.x===i.x&&Ul(i,e)))&&(i=e,o=d)),e=e.next;while(e!==a);return i}function Ul(l,t){return tt(l.prev,l,t.prev)<0&&tt(t.next,l,l.next)<0}function Dl(l,t,e,n){let i=l;do i.z===0&&(i.z=Fi(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==l);i.prevZ.nextZ=null,i.prevZ=null,Nl(i)}function Nl(l){let t,e,n,i,s,r,a,c,u=1;do{for(e=l,l=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(c=u;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:l=i,i.prevZ=s,s=i;e=n}s.nextZ=null,u*=2}while(r>1);return l}function Fi(l,t,e,n,i){return l=(l-e)*i|0,t=(t-n)*i|0,l=(l|l<<8)&16711935,l=(l|l<<4)&252645135,l=(l|l<<2)&858993459,l=(l|l<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,l|t<<1}function Fl(l){let t=l,e=l;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==l);return e}function Ze(l,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(l-r)*(s-a)&&(l-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Ol(l,t){return l.next.i!==t.i&&l.prev.i!==t.i&&!Bl(l,t)&&(_n(l,t)&&_n(t,l)&&zl(l,t)&&(tt(l.prev,l,t.prev)||tt(l,t.prev,t))||Kn(l,t)&&tt(l.prev,l,l.next)>0&&tt(t.prev,t,t.next)>0)}function tt(l,t,e){return(t.y-l.y)*(e.x-t.x)-(t.x-l.x)*(e.y-t.y)}function Kn(l,t){return l.x===t.x&&l.y===t.y}function Vs(l,t,e,n){let i=Xn(tt(l,t,e)),s=Xn(tt(l,t,n)),r=Xn(tt(e,n,l)),a=Xn(tt(e,n,t));return!!(i!==s&&r!==a||i===0&&Wn(l,e,t)||s===0&&Wn(l,n,t)||r===0&&Wn(e,l,n)||a===0&&Wn(e,t,n))}function Wn(l,t,e){return t.x<=Math.max(l.x,e.x)&&t.x>=Math.min(l.x,e.x)&&t.y<=Math.max(l.y,e.y)&&t.y>=Math.min(l.y,e.y)}function Xn(l){return l>0?1:l<0?-1:0}function Bl(l,t){let e=l;do{if(e.i!==l.i&&e.next.i!==l.i&&e.i!==t.i&&e.next.i!==t.i&&Vs(e,e.next,l,t))return!0;e=e.next}while(e!==l);return!1}function _n(l,t){return tt(l.prev,l,l.next)<0?tt(l,t,l.next)>=0&&tt(l,l.prev,t)>=0:tt(l,t,l.prev)<0||tt(l,l.next,t)<0}function zl(l,t){let e=l,n=!1,i=(l.x+t.x)/2,s=(l.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==l);return n}function Hs(l,t){let e=new Oi(l.i,l.x,l.y),n=new Oi(t.i,t.x,t.y),i=l.next,s=t.prev;return l.next=t,t.prev=l,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Us(l,t,e,n){let i=new Oi(l,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xn(l){l.next.prev=l.prev,l.prev.next=l.next,l.prevZ&&(l.prevZ.nextZ=l.nextZ),l.nextZ&&(l.nextZ.prevZ=l.prevZ)}function Oi(l,t,e){this.i=l,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kl(l,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(l[r]-l[s])*(l[s+1]+l[r+1]),r=s;return i}var yn=class l{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return l.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Ds(t),Ns(n,t);let r=t.length;e.forEach(Ds);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,Ns(n,e[c]);let a=wl.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Ds(l){let t=l.length;t>2&&l[t-1].equals(l[0])&&l.pop()}function Ns(l,t){for(let e=0;e<t.length;e++)l.push(t[e].x),l.push(t[e].y)}function Yn(l,t,e){return!l||!e&&l.constructor===t?l:typeof t.BYTES_PER_ELEMENT=="number"?new t(l):Array.prototype.slice.call(l)}function Vl(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}var je=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bi=class extends je{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:us,endingEnd:us}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ds:s=t,a=2*e-n;break;case ps:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ds:r=t,c=2*n-e;break;case ps:r=1,c=n+i[1]-i[0];break;default:r=t-1,c=e}let u=(n-e)*.5,o=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(c-n),this._offsetPrev=s*o,this._offsetNext=r*o}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,o=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,f=(n-e)/(i-e),m=f*f,g=m*f,_=-p*g+2*p*m-p*f,M=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*f+1,b=(-1-h)*g+(1.5+h)*m+.5*f,S=h*g-h*m;for(let E=0;E!==a;++E)s[E]=_*r[o+E]+M*r[u+E]+b*r[c+E]+S*r[d+E];return s}},zi=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,o=(n-e)/(i-e),d=1-o;for(let p=0;p!==a;++p)s[p]=r[u+p]*d+r[c+p]*o;return s}},ki=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Xt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yn(e,this.TimeBufferType),this.values=Yn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yn(t.times,Array),values:Yn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ki(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $n:e=this.InterpolantFactoryMethodDiscrete;break;case Ti:e=this.InterpolantFactoryMethodLinear;break;case gi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $n;case this.InterpolantFactoryMethodLinear:return Ti;case this.InterpolantFactoryMethodSmooth:return gi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(i!==void 0&&Vl(i))for(let a=0,c=i.length;a!==c;++a){let u=i[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gi,s=t.length-1,r=1;for(let a=1;a<s;++a){let c=!1,u=t[a],o=t[a+1];if(u!==o&&(a!==1||u!==t[0]))if(i)c=!0;else{let d=a*n,p=d-n,h=d+n;for(let f=0;f!==n;++f){let m=e[d+f];if(m!==e[p+f]||m!==e[h+f]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];let d=a*n,p=r*n;for(let h=0;h!==n;++h)e[p+h]=e[d+h]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,c=r*n,u=0;u!==n;++u)e[c+u]=e[a+u];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=Ti;var Te=class extends Xt{constructor(t,e,n){super(t,e,n)}};Te.prototype.ValueTypeName="bool";Te.prototype.ValueBufferType=Array;Te.prototype.DefaultInterpolation=$n;Te.prototype.InterpolantFactoryMethodLinear=void 0;Te.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Xt{};Vi.prototype.ValueTypeName="color";var Hi=class extends Xt{};Hi.prototype.ValueTypeName="number";var Gi=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),u=t*a;for(let o=u+a;u!==o;u+=4)Zt.slerpFlat(s,0,r,u-a,r,u,c);return s}},Jn=class extends Xt{InterpolantFactoryMethodLinear(t){return new Gi(this.times,this.values,this.getValueSize(),t)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ce=class extends Xt{constructor(t,e,n){super(t,e,n)}};Ce.prototype.ValueTypeName="string";Ce.prototype.ValueBufferType=Array;Ce.prototype.DefaultInterpolation=$n;Ce.prototype.InterpolantFactoryMethodLinear=void 0;Ce.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Xt{};Wi.prototype.ValueTypeName="vector";var Xi=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(o){a++,s===!1&&i.onStart!==void 0&&i.onStart(o,r,a),s=!0},this.itemEnd=function(o){r++,i.onProgress!==void 0&&i.onProgress(o,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(o){i.onError!==void 0&&i.onError(o)},this.resolveURL=function(o){return c?c(o):o},this.setURLModifier=function(o){return c=o,this},this.addHandler=function(o,d){return u.push(o,d),this},this.removeHandler=function(o){let d=u.indexOf(o);return d!==-1&&u.splice(d,2),this},this.getHandler=function(o){for(let d=0,p=u.length;d<p;d+=2){let h=u[d],f=u[d+1];if(h.global&&(h.lastIndex=0),h.test(o))return f}return null}}},Hl=new Xi,Yi=class{constructor(t){this.manager=t!==void 0?t:Hl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji="\\[\\]\\.:\\/",Gl=new RegExp("["+Ji+"]","g"),qi="[^"+Ji+"]",Wl="[^"+Ji.replace("\\.","")+"]",Xl=/((?:WC+[\/:])*)/.source.replace("WC",qi),Yl=/(WCOD+)?/.source.replace("WCOD",Wl),$l=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qi),Zl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qi),Jl=new RegExp("^"+Xl+Yl+$l+Zl+"$"),ql=["material","materials","bones","map"],$i=class{constructor(t,e,n){let i=n||K.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},K=class l{constructor(t,e,n){this.path=e,this.parsedPath=n||l.parseTrackName(e),this.node=l.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new l.Composite(t,e,n):new l(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gl,"")}static parseTrackName(t){let e=Jl.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ql.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=l.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===u){u=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let r=t[i];if(r===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};K.Composite=$i;K.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};K.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};K.prototype.GetterByBindingType=[K.prototype._getValue_direct,K.prototype._getValue_array,K.prototype._getValue_arrayElement,K.prototype._getValue_toArray];K.prototype.SetterByBindingTypeAndVersioning=[[K.prototype._setValue_direct,K.prototype._setValue_direct_setNeedsUpdate,K.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[K.prototype._setValue_array,K.prototype._setValue_array_setNeedsUpdate,K.prototype._setValue_array_setMatrixWorldNeedsUpdate],[K.prototype._setValue_arrayElement,K.prototype._setValue_arrayElement_setNeedsUpdate,K.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[K.prototype._setValue_fromArray,K.prototype._setValue_fromArray_setNeedsUpdate,K.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ec=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"165"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="165");var ct=l=>()=>{l|=0,l=l+1831565813|0;let t=Math.imul(l^l>>>15,1|l);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},zt=(l,t=0,e=1)=>Math.min(e,Math.max(t,l)),en=(l,t,e)=>(e=zt((e-l)/(t-l)),e*e*(3-2*e)),F=(l,t,e)=>l+(t-l)*e;var ce=Math.PI,he=ce*2,te=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.V=[],this.I=[],this.J=[],this.ch=[]}chart(t,e){return this.ch.push(t,e),this.ch.length/2-1}v(t,e,n,i,s,r,a,c,u,o=1){return this.P.push(t,e,n),this.N.push(i,s,r),this.U.push(a,c),this.C.push(u),this.V.push(o),this.C.length-1}q(t,e,n,i){this.I.push(t,e,n,t,n,i)}done(){let t=1e9,e=-1e9;for(let n=1;n<this.P.length;n+=3)t=Math.min(t,this.P[n]),e=Math.max(e,this.P[n]);return this.lo=t,this.hi=e-t||1,this}},Gs=new Map,Re=(l,t)=>{let e=Gs.get(l);return e||Gs.set(l,e=t()),e},Kl=[[0,1,2,1],[0,1,2,-1],[2,1,0,-1],[2,1,0,1],[0,2,1,-1],[0,2,1,1]];function Ws(l,t,e,n,i){return Re(`b${l}|${t}|${e}|${n}|${i}`,()=>{let s=new te,r=[l/2,t/2,e/2],a="fbrlud";return Kl.forEach(([c,u,o],d)=>{if(i.includes(a[d]))return;let p=[1,-1,1,-1,1,-1][d],h=s.chart(r[c]*2,r[u]*2),f=n?4:2,m=s.C.length,g=[1,-1,-1,1,1,1][d],_=[1,1,1,1,-1,1][d];for(let M=0;M<f;M++)for(let b=0;b<f;b++){let S=(x,y)=>n?[-y,-y+n,y-n,y][x]:x?y:-y,E=[0,0,0],v=[0,0,0],w=S(b,r[c]),T=S(M,r[u]);if(E[c]=w*g,E[u]=T*_,E[o]=r[o]*p,v[o]=p,n){let x=0;for(let y=0;y<3;y++){let A=zt(E[y],-r[y]+n,r[y]-n);v[y]=E[y]-A,x+=v[y]*v[y],E[y]=A}x=Math.sqrt(x);for(let y=0;y<3;y++)v[y]/=x,E[y]+=v[y]*n}s.v(...E,...v,w/r[c]/2+.5,T/r[u]/2+.5,h)}for(let M=0;M<f-1;M++)for(let b=0;b<f-1;b++){let S=m+M*f+b;s.q(S,S+1,S+f+1,S+f)}}),s.done()})}function Qn(l,t,e,n=he,i=0){return Re(`l${l}|${e}|${n}|${i}`,()=>{let s=new te,r=[],a=[0],c=0;for(let p=0;p<t.length-1;p++){let h=t[p+1][0]-t[p][0],f=t[p+1][1]-t[p][1],m=Math.hypot(h,f)||1e-6;r.push([f/m,-h/m]),a.push(a[p]+m)}let u=a.at(-1);t.forEach(p=>c=Math.max(c,p[0]));let o=s.chart(n*c*.85,u),d=[];t.forEach((p,h)=>{let f=r[h-1],m=r[h];if(f&&m&&f[0]*m[0]+f[1]*m[1]<.62)d.push([p,f,a[h]/u,0],[p,m,a[h]/u,1]);else{let g=f&&m?[f[0]+m[0],f[1]+m[1]]:f||m,_=Math.hypot(...g)||1;d.push([p,[g[0]/_,g[1]/_],a[h]/u,h>0?1:0])}});for(let[p,h,f]of d)for(let m=0;m<=e;m++){let g=i+m/e*n,_=Math.sin(g),M=Math.cos(g);s.v(_*p[0],p[1],M*p[0],_*h[0],h[1],M*h[0],m/e,f,o)}for(let p=0;p<d.length-1;p++)if(d[p][0]!==d[p+1][0])for(let h=0;h<e;h++){let f=p*(e+1)+h,m=f+e+1;d[p][0][0]>1e-5&&s.I.push(f,f+1,m+1),d[p+1][0][0]>1e-5&&s.I.push(f,m+1,m)}return s.done()})}function Ql(l,t,e,n,i,s,r,a=.02,c){return Re(`s${l}`,()=>{let u=new te,o=.001,d=(p,h)=>{let f=n(Math.min(1,p+o),h),m=n(Math.max(0,p-o),h),g=n(p,Math.min(1,h+o)),_=n(p,Math.max(0,h-o)),M=[f[0]-m[0],f[1]-m[1],f[2]-m[2]],b=[g[0]-_[0],g[1]-_[1],g[2]-_[2]],S=[M[1]*b[2]-M[2]*b[1],M[2]*b[0]-M[0]*b[2],M[0]*b[1]-M[1]*b[0]],E=Math.hypot(...S)||1;return S.map(v=>v/E)};for(let p of r?[1,-1]:[1]){let h=u.chart(i,s),f=u.C.length;for(let m=0;m<=e;m++)for(let g=0;g<=t;g++){let _=g/t,M=m/e,b=n(_,M),S=d(_,M),E=p<0?-a:0;u.v(b[0]+S[0]*E,b[1]+S[1]*E,b[2]+S[2]*E,S[0]*p,S[1]*p,S[2]*p,_,M,h,c?c(_,M):1)}for(let m=0;m<e;m++)for(let g=0;g<t;g++){let _=f+m*(t+1)+g,M=t+1;p>0?u.q(_,_+1,_+M+1,_+M):u.q(_,_+M,_+M+1,_+1)}}return u.done()})}function jl(l,t,e,n){return Re(`p${l}|${e}`,()=>{let i=new te,s=t.map(m=>new _t(...m));yn.area(s)<0&&s.reverse();let r=1e9,a=-1e9,c=1e9,u=-1e9;s.forEach(m=>{r=Math.min(r,m.x),a=Math.max(a,m.x),c=Math.min(c,m.y),u=Math.max(u,m.y)});let o=yn.triangulateShape(s,[]);for(let m of n?[1,-1]:[1]){let g=i.chart(a-r,u-c),_=i.C.length;s.forEach(M=>i.v(M.x,M.y,m*e/2,0,0,m,(M.x-r)/(a-r),(M.y-c)/(u-c),g)),o.forEach(([M,b,S])=>m>0?i.I.push(_+M,_+b,_+S):i.I.push(_+M,_+S,_+b))}let d=0,p=s.map((m,g)=>{let _=s[(g+1)%s.length],M=m.distanceTo(_);return d+=M,M}),h=i.chart(d,e),f=0;return s.forEach((m,g)=>{let _=s[(g+1)%s.length],M=(_.y-m.y)/p[g],b=-(_.x-m.x)/p[g],S=f/d,E=(f+=p[g])/d,v=i.v(m.x,m.y,-e/2,M,b,0,S,0,h),w=i.v(_.x,_.y,-e/2,M,b,0,E,0,h),T=i.v(_.x,_.y,e/2,M,b,0,E,1,h),x=i.v(m.x,m.y,e/2,M,b,0,S,1,h);i.q(v,w,T,x)}),i.done()})}function tc(l,t,e,n,i){return Re(`t${l}|${t}|${e}|${n}|${i}`,()=>{let s=new te,r=s.chart(i*l,he*t);for(let a=0;a<=n;a++)for(let c=0;c<=e;c++){let u=c/e*i,o=a/n*he,d=Math.cos(o),p=Math.sin(o);s.v((l+t*d)*Math.cos(u),(l+t*d)*Math.sin(u),t*p,d*Math.cos(u),d*Math.sin(u),p,c/e,a/n,r)}for(let a=0;a<n;a++)for(let c=0;c<e;c++){let u=a*(e+1)+c;s.q(u,u+1,u+e+2,u+e+1)}return s.done()})}var ec=(l,t,e,n)=>{let i=Math.imul(l|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,2147483647)+Math.imul(n|0,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function B(l,t,e,n=0){let i=Math.floor(l),s=Math.floor(t),r=Math.floor(e),a=p=>p*p*(3-2*p),c=a(l-i),u=a(t-s),o=a(e-r),d=0;for(let p=0;p<8;p++){let h=p&1,f=p>>1&1,m=p>>2;d+=ec(i+h,s+f,r+m,n)*(h?c:1-c)*(f?u:1-u)*(m?o:1-o)}return d*2-1}function nc(l,t,e,n,i,s,r){return Re(`o${l}|${t}|${e}|${n}|${i}|${s}|${r}`,()=>{let a=(h,f)=>{let m=h*he,g=f*ce,_=-Math.cos(g),M=Math.sin(g),b=Math.sin(m)*M,S=Math.cos(m)*M,E=1+l*B(b*t+9,_*t+9,S*t+9,e);return[b*E,_*E,S*E]},c=new te,u=c.chart(he*.85,ce),o=.01,d=(h,f)=>{let m=a(h+o,f),g=a(h-o,f),_=a(h,Math.min(1,f+o)),M=a(h,Math.max(0,f-o)),b=[m[0]-g[0],m[1]-g[1],m[2]-g[2]],S=[_[0]-M[0],_[1]-M[1],_[2]-M[2]],E=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],v=Math.hypot(...E);return v<1e-9?[0,f<.5?-1:1,0]:E.map(w=>w/v)};for(let h=0;h<=i;h++)for(let f=0;f<=n;f++){let m=f/n,g=h/i;c.v(...a(m,g),...d(m,g),m,g,u,1)}for(let h=0;h<i;h++)for(let f=0;f<n;f++){let m=h*(n+1)+f,g=n+1;h&&c.I.push(m,m+1,m+g+1),h<i-1&&c.I.push(m,m+g+1,m+g)}let p=ct(e*77+5);for(let h=0;h<s;h++){let f=p(),m=Math.acos(1-2*(.08+p()*.92))/ce,g=a(f,m),_=d(f,m),M=r*(.6+p()*.8),b=.82+p()*.42,S=[p()-.5,p()-.5,p()-.5],E=S[0]*_[0]+S[1]*_[1]+S[2]*_[2],v=S.map((y,A)=>y-_[A]*E+_[A]*.35),w=Math.hypot(...v);v=v.map(y=>y/w);let T=[_[1]*v[2]-_[2]*v[1],_[2]*v[0]-_[0]*v[2],_[0]*v[1]-_[1]*v[0]],x=[[0,0,.02],[.5,.38,.3],[1,0,.5],[.5,-.38,.3]].map(([y,A,R])=>c.v(...[0,1,2].map(C=>g[C]+v[C]*y*M+T[C]*A*M+_[C]*R*M*.5),..._,f,m,u,b));c.J.push(x[0],x[1],x[2],x[0],x[2],x[3],x[0],x[2],x[1],x[0],x[3],x[2])}return c.done()})}var ic={matte:6,clay:26,satin:58,shiny:104,wet:124,brass:190,gold:226,chrome:244,glow:255},tn=new Nt,bn=new Zt,Ki=new Ke,vn=new P,jn=new P,Xs=new z,le=new it,sc=new it,X=class{constructor(t,e={}){this.stage=t,this.opt=e,this.parts=[],this.stack=[new Nt],this.piece=null,t?.kits.push(this),this.tint=null}at(t,e,n,i){let s=Array.isArray(e)?e:[0,e||0,0],r=new Nt().compose(vn.set(...t),bn.setFromEuler(Ki.set(...s)),jn.setScalar(n??1));return this.stack.push(this.stack.at(-1).clone().multiply(r)),i(this),this.stack.pop(),this}add(t,e,n,i={}){let s=i.s??1,r=Array.isArray(s)?jn.set(...s):jn.set(s,s,s);tn.compose(vn.set(...n||[0,0,0]),i.r?bn.setFromEuler(Ki.set(...i.r)):bn.identity(),r).premultiply(this.stack.at(-1)),le.set(e);let a=i.c2?sc.set(i.c2):le,c=ic[i.m||"clay"],u=tn.elements,o=Math.max(Math.hypot(u[0],u[1],u[2]),Math.hypot(u[4],u[5],u[6]),Math.hypot(u[8],u[9],u[10]));return i.m==="glow"&&(i.e??4)>=4&&this.stage&&this.stage.halos.push({kit:this,v:[u[12],u[13]+(t.lo+t.hi/2)*Math.hypot(u[4],u[5],u[6]),u[14],le.r,le.g,le.b,Math.min(o,.3)]}),this.parts.push({t,m:tn.toArray(),c:[le.r,le.g,le.b],c2:[a.r,a.g,a.b],k:c,e:i.e??4,z:c===255?0:o*(i.d??1)*(this.opt.d??1),pc:this.piece}),this}box(t,e,n,i,s,r={}){let a=r.b===0?0:Math.min(r.b??Math.min(t,e,n)*.16,Math.min(t,e,n)*.499);return this.add(Ws(t,e,n,a,r.no||""),i,s,r)}slab(t,e,n,i,s,r={}){return this.box(t,e,n,i,[s[0],s[1]+e/2,s[2]],{no:"d",...r})}plate(t,e,n,i,s={}){return this.add(Ws(t,e,.02,0,"brlud"),n,i,s)}cyl(t,e,n,i,s,r={}){let a=Math.min(r.b??Math.min(t||9,e||9,n)*.12,n*.45),c=[];return r.nb||c.push([0,-n/2]),e?c.push([Math.max(0,e-a),-n/2],[e,-n/2+a]):c.push([0,-n/2]),t>.001?c.push([t,n/2-a],[Math.max(0,t-a),n/2],[0,n/2]):c.push([0,n/2]),this.add(Qn(`c${t}|${e}|${n}|${a}|${!!r.nb}`,c,r.n||24),i,s,r)}lathe(t,e,n,i,s={}){return this.add(Qn(t,e,s.n||32,s.arc,s.st),n,i,s)}ball(t,e,n,i={}){let s=i.v||14,r=i.half?.5:1,a=[];for(let u=0;u<=s;u++){let o=ce*(1-r)+u/s*ce*r;a.push([Math.max(0,Math.sin(o)),-Math.cos(o)])}i.half&&a.unshift([0,0]),a.at(-1)[0]=0;let c=i.s||[1,1,1];return this.add(Qn(`s${s}${i.half}`,a,i.n||22),e,n,{...i,s:c.map(u=>u*t)})}cap(t,e,n,i,s={}){let r=[];for(let c=0;c<=6;c++){let u=c/6*ce/2;r.push([Math.sin(u)*t,-e/2-Math.cos(u)*t])}for(let c=6;c>=0;c--){let u=c/6*ce/2;r.push([Math.sin(u)*t,e/2+Math.cos(u)*t])}return this.add(Qn(`k${t}|${e}`,r,s.n||16),n,i,s)}tor(t,e,n,i,s={}){return this.add(tc(t,e,s.n||36,s.k||10,s.arc||he),n,i,s)}blob(t,e,n,i={}){let s=i.s||[1,1,1];return this.add(nc(i.amp??.22,i.f??1.7,i.sd??1,i.n||16,i.v||11,i.leaf||0,i.ls||.3),e,n,{...i,s:s.map(r=>r*t)})}poly(t,e,n,i,s,r={}){return this.add(jl(t,e,n,r.both),i,s,r)}surf(t,e,n,i,s,r,a,c,u={}){if(u.flip){let o=i,d=u.val;i=(p,h)=>o(1-p,h),d&&(u={...u,val:(p,h)=>d(1-p,h)})}return this.add(Ql(t,e,n,i,s,r,u.two,u.th,u.val),a,c,u)}tube(t,e,n,i,s,r={}){let a=0,c=e.map(o=>new P(...o));for(let o=1;o<c.length;o++)a+=c[o].distanceTo(c[o-1]);let u=Re(`u${t}|${n}`,()=>{let o=new te,d=o.chart(a,he*n),p=r.n||8,h=new P(0,1,.013),f=new P,m=new P,g=new P;c.forEach((_,M)=>{f.subVectors(c[Math.min(c.length-1,M+1)],c[Math.max(0,M-1)]).normalize(),m.crossVectors(f,Math.abs(f.y)>.95?new P(1,0,0):h).normalize(),g.crossVectors(m,f);for(let b=0;b<=p;b++){let S=b/p*he,E=Math.sin(S),v=Math.cos(S),w=r.rr?n*r.rr(M/(c.length-1)):n,T=m.x*v+g.x*E,x=m.y*v+g.y*E,y=m.z*v+g.z*E;o.v(_.x+T*w,_.y+x*w,_.z+y*w,T,x,y,M/(c.length-1),b/p,d)}});for(let _=0;_<c.length-1;_++)for(let M=0;M<p;M++){let b=_*(p+1)+M;o.q(b,b+p+1,b+p+2,b+1)}return o.done()});return this.add(u,i,s,r)}sign(t,e,n,i,s,r={}){return tn.compose(vn.set(...i),s?bn.setFromEuler(Ki.set(...s)):bn.identity(),jn.set(1,1,1)).premultiply(this.stack.at(-1)),this.stage?.signs.push({id:t,w:e,h:n,m:tn.toArray(),kit:this,...r}),this}lamp(t,e,n,i=.1){return vn.set(...t).applyMatrix4(this.stack.at(-1)),this.stage?.lamps.push({p:vn.toArray(),c:new it(e).toArray(),w:n,r:i,kit:this}),this}},dt=class{constructor(t,e,n){this.name=t,this.size=e,this.density=n,this.kits=[],this.lamps=[],this.signs=[],this.halos=[]}pack(t=this.density){let e=this.size,n=2,i=[],s=0;for(let p of this.kits)for(let h of p.parts){h.b=s;let f=h.t.ch;if(h.z)for(let m=0;m<f.length;m+=2){let g=Math.max(2,Math.floor(f[m]*h.z*t+.37123)),_=Math.max(2,Math.floor(f[m+1]*h.z*t+.37123)),M=_>g;i.push([s++,M?_:g,M?g:_,M])}}i.sort((p,h)=>h[2]-p[2]||h[1]-p[1]||p[0]-h[0]);let r=new Uint16Array(s*4),a=new Uint8Array(s),c=n,u=n,o=0,d=2166136261;for(let[p,h,f,m]of i){if(c+h+n>e&&(c=n,u+=o+n*2,o=0),o||(o=f),u+f+n>e||h+n*2>e)return null;r[p*4]=c,r[p*4+1]=u,r[p*4+2]=h,r[p*4+3]=f,a[p]=m?1:0,c+=h+n*2,d=Math.imul(d^c*4099+u,16777619)}return this.R=r,this.F=a,this.sum=d>>>0,this.used=(u+o)/e,this}fit(){let t=.5,e=400;for(let n=0;n<22;n++){let i=(t+e)/2;this.pack(i)?t=i:e=i}return this.density=Math.floor(t*100)/100,this.pack()}arrays(t){let e=0,n=0,i=0;for(let b of t.parts)e+=b.t.C.length,n+=b.t.I.length,i+=b.t.J.length;let s=new Float32Array(e*3),r=new Int8Array(e*4),a=new Uint8Array(e*4),c=new Uint16Array(e*2),u=e>65535?new Uint32Array(n+i):new Uint16Array(n+i),o=t.opt.fly,d=o&&new Float32Array(e*3),p=o&&new Float32Array(e*4),h=this.size,f=0,m=0,g=b=>Math.sqrt(zt(b))*255+.5|0,_=[];for(let b of t.parts){let S=b.t,E=b.m,v=S.C.length,w=S.P,T=S.N,x=S.U,y=b.c,A=b.c2;Xs.getNormalMatrix(tn.fromArray(E));let R=Xs.elements;for(let C=0;C<v;C++){let L=w[C*3],U=w[C*3+1],D=w[C*3+2],N=f+C;s[N*3]=E[0]*L+E[4]*U+E[8]*D+E[12],s[N*3+1]=E[1]*L+E[5]*U+E[9]*D+E[13],s[N*3+2]=E[2]*L+E[6]*U+E[10]*D+E[14];let G=T[C*3],j=T[C*3+1],At=T[C*3+2],vt=R[0]*G+R[3]*j+R[6]*At,ui=R[1]*G+R[4]*j+R[7]*At,di=R[2]*G+R[5]*j+R[8]*At,pi=127/(Math.sqrt(vt*vt+ui*ui+di*di)||1);r[N*4]=vt*pi,r[N*4+1]=ui*pi,r[N*4+2]=di*pi;let _r=y===A?0:(U-S.lo)/S.hi,xr=S.V[C];for(let Mt=0;Mt<3;Mt++)a[N*4+Mt]=g((y[Mt]+(A[Mt]-y[Mt])*_r)*xr);if(a[N*4+3]=b.k,b.z){let Mt=(b.b+S.C[C])*4,os=this.F[Mt/4],Un=this.R;c[N*2]=(Un[Mt]+(os?x[C*2+1]:x[C*2])*Un[Mt+2])/h*65535+.5,c[N*2+1]=(Un[Mt+1]+(os?x[C*2]:x[C*2+1])*Un[Mt+3])/h*65535+.5}if(o){let Mt=b.pc;d.set(Mt.c,N*3),p.set(Mt.o,N*4)}}for(let C=0;C<S.I.length;C++)u[m++]=S.I[C]+f;S.J.length&&_.push([S.J,f]),f+=v}let M=m;for(let[b,S]of _)for(let E=0;E<b.length;E++)u[m++]=b[E]+S;return{P:s,N:r,C:a,U:c,I:u,FC:d,FO:p,main:M}}geometry(t){let e=this.arrays(t),n=new Zn;return n.setAttribute("position",new xt(e.P,3)),n.setAttribute("normal",new xt(e.N,4,!0)),n.setAttribute("tone",new xt(e.C,4,!0)),n.setAttribute("lm",new xt(e.U,2,!0)),n.setIndex(new xt(e.I,1)),e.FC&&(n.setAttribute("flyC",new xt(e.FC,3)),n.setAttribute("flyO",new xt(e.FO,4))),n.computeBoundingSphere(),e.FC&&(n.boundingSphere=new mn(new P,1e4)),t.parts=null,n}};var rc=[2.2,2.2*844/390],ac=[4.2,4.2*800/1280];function*Ys(){let l=new dt("w0",512,14),t={},e=(i,s)=>{let r=t[i]=new X(l,{name:i,solo:i,d:1});s(r)},n=(i,s,r,a,c,u,o,d,p,h=.05)=>{let m=(_,M)=>{let b=r/2-u,S=a/2-u,E=[2*b,Math.PI*u/2,2*S,Math.PI*u/2,2*b,Math.PI*u/2,2*S,Math.PI*u/2],v=E.reduce((D,N)=>D+N),w=_*72%72,T=Math.floor(w/18),x=w-T*18,y=E[0]+E[1],A=E[2]+E[3],R=(T>>1)*(y+A)+(T&1)*y+(x<4?x/4*E[T*2%8]:E[T*2%8]+(x-4)/14*E[1]),C=-b,L=-a/2,U=0;for(let D=0;D<8;D++){let N=Math.min(R,E[D]);if(D%2===0)C+=Math.cos(U)*N,L+=Math.sin(U)*N;else{let G=N/u;C+=(Math.sin(U+G)-Math.sin(U))*u,L+=(Math.cos(U)-Math.cos(U+G))*u,U+=G}if(R-=N,R<=0)break}return[C*(1-M*2/r),L*(1-M*2/a)]},g=[[1,c/2],[h*.3,c/2-.005],[0,c/2-h],[0,-c/2+h],[h*.3,-c/2+.005],[1,-c/2]];i.surf(s+"s",72,15,(_,M)=>{let b=M*3,S=Math.min(2,b|0),E=b-S,v=[[h,c/2],[0,c/2-h],[0,-c/2+h],[h,-c/2]],w=v[S],T=v[S+1],x,y;if(S===1)x=0,y=w[1]+(T[1]-w[1])*E;else{let C=S===0?E:1-E;x=h*(1-Math.sin(C*Math.PI/2)),y=(S===0?1:-1)*(c/2-h*(1-Math.cos(C*Math.PI/2)))}let[A,R]=m(1-_,x);return[A,R,y]},2*(r+a),c+.1,o,d,{m:p});for(let _ of[1,-1])i.surf(s+"f"+_,72,1,(M,b)=>{let[S,E]=m(_>0?M:1-M,h);return[S*b,E*b,_*c/2]},r,a,_>0?"#08090d":o,d,{m:_>0?"wet":"satin"})};return e("phone",i=>{let[s,r]=rc;n(i,"ph",s+.15,r+.15,.24,.36,"#2b2f3d",[0,0,0],"chrome"),i.box(.03,.4,.08,"#3a3f50",[s/2+.085,.7,0],{b:.012,m:"chrome"}).box(.03,.26,.08,"#3a3f50",[-s/2-.085,1,0],{b:.012,m:"chrome"}).box(.03,.26,.08,"#3a3f50",[-s/2-.085,.62,0],{b:.012,m:"chrome"}).box(.8,.8,.07,"#2b2f3d",[.62,r/2-.55,-.14],{b:.03,m:"shiny"});for(let[a,c]of[[.42,.18],[.42,-.18],[.8,0]])i.cyl(.15,.15,.06,"#0b0d14",[a+.02,r/2-.55+c,-.18],{r:[Math.PI/2,0,0],n:28,m:"wet"})}),e("tab",i=>{let[s,r]=ac;n(i,"tb",s+.26,r+.26,.2,.26,"#fff4dc",[0,0,0],"shiny")}),{stage:l,kits:t,light:{sun:[5,8,9],sunC:"#fff4e4",sunW:2.3,ang:.3,top:"#ffffff",low:"#e8e2f0",skyW:.7},looks:{}}}var pt=Math.PI,kt=pt*2,{sin:W,cos:Q}=Math,Pe=(l,t)=>Array.from({length:l+1},(e,n)=>t(n/l));var $s=[[0,0],...Array.from({length:6},(l,t)=>[.66,t/6*kt]),...Array.from({length:12},(l,t)=>[1.19,t/12*kt])].map(([l,t])=>[W(l)*W(t),Q(l),W(l)*Q(t)]);function ti(l){let t=[1.03,.9,1.2],e=.47,n=(i,s)=>[i[0]*t[0]*(1+s),e+i[1]*t[1]*(1+s),i[2]*t[2]*(1+s)];l.ball(1,"#6e4426",[0,e,0],{half:1,s:t,n:40,v:14,m:"satin"}),$s.forEach((i,s)=>{let r=Math.hypot(i[0],i[2])||1,a=Math.hypot(i[0],i[2])<.001?[1,0,0]:[i[2]/r,0,-i[0]/r],c=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],u=o=>{let d=[0,1,2].map(f=>a[f]*W(o)+c[f]*Q(o)),p=0,h=f=>{f>0&&(p+=Math.pow(f,-11))};return $s.forEach((f,m)=>{if(m===s)return;let g=[0,1,2].map(b=>i[b]-f[b]),_=g[0]*i[0]+g[1]*i[1]+g[2]*i[2],M=g[0]*d[0]+g[1]*d[1]+g[2]*d[2];M<-1e-4&&h(-_/M)}),d[1]<-1e-4&&h((.02-i[1])/d[1]),Math.pow(p,-1/11)-.026};l.surf("plate"+s,42,13,(o,d)=>{let p=-o*kt,h=u(p)*d,f=[0,1,2].map(g=>i[g]+(a[g]*W(p)+c[g]*Q(p))*h),m=Math.hypot(...f);return n(f.map(g=>g/m),.012+.05*Math.pow(1-Math.pow(d,5),.55)+.016*en(.7,.54,d)+.013*en(.4,.22,d))},1.2,.55,s?["#b98048","#c78d52"][s%2]:"#c78d52",null,{m:"satin",flip:1,val:(o,d)=>.8+.24*en(1,.72,d)+.12*en(.62,.5,d)+.12*en(.34,.2,d)})}),l.surf("rim",132,12,(i,s)=>{let r=i*kt,a=s*kt,c=Math.pow(Math.abs(W(r*11)),.45),u=.098*(.74+.26*c),o=u*1.25*Q(a);return[W(r)*(1.045+o),e-.01-W(a)*u*1.05-Q(a)*.035,Q(r)*(1.225+o)]},7,.62,"#f6dca2",null,{m:"satin",flip:1,val:i=>.76+.3*Math.pow(Math.abs(W(i*kt*11)),.5)}),l.ball(.98,"#f4e3b8",[0,e-.03,0],{s:[1,.3,1.18],n:40,m:"clay"}),l.ball(.34,"#86c765",[0,.43,.92],{s:[1.05,.72,.8],n:24}),l.tube("tail",Pe(10,i=>[0,.4-i*.16+W(i*pt)*.05,-1.02-i*.36]),.13,"#8fcf6c",null,{rr:i=>Math.sqrt(Math.max(0,1-Math.pow(i,2.4)))*(1-i*.35),n:14}),l.at([0,1.335,-.42],[-.24,0,0],1,i=>{let s="#fff1d3",r="#9a5a2c",a="#0fa36b";i.box(.62,.5,.4,s,[0,.24,0],{b:.13,m:"matte"}).box(.645,.2,.43,"#f7ddab",[0,.43,.005],{b:.09,m:"matte"}).box(.4,.22,.1,"#f7ddab",[0,.16,.2],{b:.045,m:"matte"});for(let c of[-1,1])i.box(.06,.36,.022,r,[c*.17,.36,.222],{b:.01,m:"satin"}).box(.092,.062,.03,"#f4c04a",[c*.17,.29,.236],{m:"gold",b:.012}).box(.13,.27,.26,"#f7ddab",[c*.335,.17,0],{b:.055,m:"matte"});i.cap(.125,.5,a,[0,.655,0],{r:[0,0,pt/2],m:"matte",n:24});for(let c of[-1,1])i.tor(.131,.02,r,[c*.17,.655,0],{r:[0,pt/2,0],n:28,k:7,m:"satin"}).tor(.066,.012,"#7fd9ae",[c*.37,.655,0],{r:[0,pt/2,0],n:20,k:6,m:"matte"});i.cyl(.017,.017,1.02,"#fffaf0",[-.36,.62,-.12],{b:.004,n:10,m:"satin"}).ball(.036,"#f4c04a",[-.36,1.145,-.12],{m:"gold",n:14}),i.surf("flag",12,5,(c,u)=>{let o=1-c*.82;return[-.345+c*.46,.98+(u-.5)*.3*o+W(c*3)*.012,-.12+W(c*5.2)*.045*c]},.5,.3,"#ffb52e",null,{two:1,th:.014,m:"matte"})});for(let i of[-1,1])l.tube("strap"+i,Pe(22,s=>{let r=i*(.2+.45*s),a=-.26+1.175*s,c=Math.sqrt(Math.max(0,1-(r/t[0])**2-(a/t[2])**2));return[r*1.08,e+c*t[1]*1.085+.008,a*1.08]}),.036,"#8a4f28",null,{n:9,m:"satin"})}function ei(l){l.tube("neck",Pe(16,s=>[0,-.02+s*.5-W(s*pt)*.03,-.14+s*.62]),.235,"#86c765",null,{n:22,c2:"#a6dc80",rr:s=>1.08-s*.14}),l.at([0,.17,.15],[-.66,0,0],1,s=>s.tor(.252,.062,"#ff5a4a",[0,0,0],{n:40,k:12,m:"matte",s:[1,1,1.3]}).tor(.262,.042,"#ff7a63",[0,0,.085],{n:40,k:8,m:"matte"})),l.at([.2,.02,.345],[.1,.5,.1],1,s=>{s.ball(.068,"#ff5a4a",[0,0,0],{s:[1.1,1,.9],m:"matte"});for(let[r,a]of[[-.38,.2],[.34,.16]])s.at([0,-.02,0],[0,0,r],1,c=>c.surf("knot"+r,8,8,(u,o)=>{let d=.035+o*.06;return[(u-.5)*2*d,-.02-o*a-(1-Math.abs(u-.5)*2)*.02*o,.015+W(o*3)*.03+Q((u-.5)*pt)*.018]},.16,.2,"#ff5a4a",null,{two:1,th:.016,m:"matte"}))});let n=(s,r)=>{let a=-Q(r),c=W(r),u=W(s)*c,o=Q(s)*c,d=Math.max(0,o)**2*Math.exp(-(((a+.3)/.42)**2)),p=Math.exp(-(((a+.28)/.5)**2));return[u*.45*(1+p*.07),.56+a*.42+(a>0?a*a*.02:0),.6+o*.42+d*.1]};l.surf("skull",48,32,(s,r)=>n(s*kt,r*pt),2.9,1.4,"#8fd06d",null,{c2:"#b9ea90"});let i=(s,r,a=0)=>{let c=0,u=pt/2;for(let d=0;d<24;d++){let p=n(c,u);c+=(s-p[0])*1.6,u+=(r-p[1])*1.9}let o=n(c,u);return[o[0]+W(c)*a,o[1],o[2]+Q(c)*a]};for(let s of[-1,1]){let r=i(s*.2,.64,-.034);l.at(r,[-.08,s*.4,0],1,u=>u.ball(.128,"#1b1512",[0,0,0],{s:[1,1.2,.45],m:"wet",n:28,v:18}).ball(.1,"#7a4a20",[0,-.04,.013],{s:[1,.84,.48],m:"wet",n:24}).ball(.076,"#1b1512",[0,0,.024],{s:[1,1.15,.46],m:"wet",n:20}).ball(.041,"#ffffff",[-.034,.066,.042],{m:"glow",e:1,n:14,v:9,s:[1,1,.36]}).ball(.02,"#ffffff",[.044,-.058,.053],{m:"glow",e:1,n:10,v:7,s:[1,1,.4]}));let a=i(s*.325,.45,-.012);l.ball(.082,"#ff9d92",a,{s:[1,.66,.32],r:[.12,s*.8,0],m:"matte",n:20});let c=i(s*.05,.525,-.004);l.ball(.016,"#3f7a35",c,{s:[1,.8,.6],n:10,v:7}),l.tube("brow"+s,Pe(8,u=>i(s*(.145+u*.125),.835+W(u*pt)*.022-u*.02,.004)),.015,"#5fa04a",null,{n:7,m:"matte",rr:u=>.35+W(u*pt)*.75})}l.tube("tsmile",Pe(22,s=>{let r=(s-.5)*2;return i(r*.19,.372+r*r*.07,.002)}),.0135,"#3c6b2c",null,{n:8,rr:s=>.55+W(s*pt)*.5});for(let[s,r,a]of[[0,.46,.08],[-.145,.37,.055],[.145,.37,.055],[0,.28,.056]]){let c=s/.45,u=(r-.6)/.42,o=Math.sqrt(Math.max(0,1-c*c-u*u));l.ball(a,"#74b957",[s,.56+o*.42+o*o*.02-.004,r],{s:[1,.22,1.1],r:[u*.9,0,-c*.9],m:"clay",n:18,v:8})}}function ni(l,t=1,e=1){l.lathe("tleg",[[0,.03],[.1,.02],[.17,-.02],[.21,-.08],[.224,-.15],[.226,-.24],[.236,-.32],[.262,-.375],[.262,-.405],[.225,-.43],[0,-.43]].reverse(),"#7fc25f",[0,0,0],{n:28,c2:"#a6dc80",s:[1,1,1.1]});for(let n=-1;n<=1;n++)l.ball(.058,"#fff0cc",[n*.12,-.385,.25-Math.abs(n)*.035],{s:[.9,.72,.95],m:"satin",n:14,v:9});for(let[n,i,s]of[[1.1,-.13,.05],[1.75,-.21,.044],[.55,-.23,.036],[2.35,-.15,.038]])l.ball(s,"#68ad4c",[Math.sign(t)*W(n)*.222,i,Q(n)*.244],{s:[1,1.05,.24],r:[0,Math.sign(t)*n,0],m:"clay",n:14,v:8})}function Mn(l,t,e=0){let n=e===2?3.4:1.95,i=e===2?1.05:.4,s=.92;if(l.box(s,i,n,t,[0,.22+i/2,0],{b:.15,m:"shiny"}),e===2){l.box(s-.03,.1,n-.1,"#ffffff",[0,.55,0],{b:.03,m:"shiny"});for(let r of[-1,1])for(let a=0;a<5;a++)l.box(.02,.36,.5,"#12203f",[r*.46,.92,-1.25+a*.62],{b:.008,m:"wet"});l.box(.78,.42,.02,"#12203f",[0,.92,n/2],{b:.008,m:"wet"}).box(.5,.13,.02,"#ffdf7a",[0,1.2,n/2+.005],{m:"glow",b:.005}).box(.6,.1,.9,"#e8edf8",[0,1.3,-.3],{b:.04})}else{l.surf("cab",20,8,(r,a)=>{let c=r*kt,u=Math.sign(Q(c))*Math.pow(Math.abs(Q(c)),.38),o=Math.sign(W(c))*Math.pow(Math.abs(W(c)),.38),d=a>.97?0:a>.82?.92:1;return[o*F(.42,.33,a)*d,.58+Math.min(a,.97)*.36,u*F(.68,.42,a)*d-.08]},3,.6,"#101a33",null,{m:"wet"}).box(.68,.045,.88,t,[0,.945,-.08],{b:.02,m:"shiny"});for(let r of[-1,1])l.box(.03,.3,.06,t,[r*.385,.76,-.1],{r:[0,0,r*.22],b:.01}).box(.1,.07,.07,t,[r*.5,.64,.42],{b:.025,m:"shiny"});e===1&&l.box(.3,.11,.15,"#ffe27a",[0,1.02,-.05],{m:"glow",b:.03})}for(let r of[-1,1]){for(let a of[1,-1])l.lathe("wheel",[[0,-.07],[.1,-.07],[.11,-.06],[.17,-.06],[.19,-.04],[.19,.04],[.17,.06],[.11,.06],[.1,.07],[0,.07]],"#16171d",[r*.42,.2,a*n*.31],{r:[0,0,pt/2],n:20,m:"matte"}).cyl(.09,.09,.15,"#c9d2e4",[r*.42,.2,a*n*.31],{r:[0,0,pt/2],n:12,m:"shiny"});l.box(.2,.09,.04,"#fff6d8",[r*.29,.46,n/2-.005],{m:"glow",b:.015}).box(.18,.08,.04,"#ff3b30",[r*.3,.48,-n/2+.005],{m:"glow",b:.015})}l.box(.34,.07,.03,"#12203f",[0,.36,n/2],{b:.01}).box(.3,.07,.02,"#ffffff",[0,.34,-n/2-.005],{b:.005})}function nn(l){l.lathe("coin",[[0,-.045],[.33,-.045],[.34,-.065],[.4,-.065],[.42,-.04],[.42,.04],[.4,.065],[.34,.065],[.33,.045],[0,.045]],"#ffc22e",[0,0,0],{r:[pt/2,0,0],m:"gold",n:40});let t=[[-.19,.13],[-.12,.13],[-.07,-.07],[-.03,.08],[.03,.08],[.07,-.07],[.12,.13],[.19,.13],[.1,-.16],[.045,-.16],[0,0],[-.045,-.16],[-.1,-.16]];for(let e of[0,pt])l.at([0,0,0],[0,e,0],1,n=>n.poly("won",t,.03,"#ffe08a",[0,0,.05],{m:"gold"}).box(.42,.025,.03,"#ffe08a",[0,.03,.052],{m:"gold",b:0}).box(.42,.025,.03,"#ffe08a",[0,-.025,.052],{m:"gold",b:0}))}function Zs(l){l.surf("heart",40,20,(t,e)=>{let n=t*kt,i=(e-.5)*pt,s=16*Math.pow(W(n),3),r=13*Q(n)-5*Q(2*n)-2*Q(3*n)-Q(4*n),a=Math.pow(Q(i),.7);return[-s*.042*a,r*.042*a+.1,W(i)*.3]},3,1,"#ff4468",null,{m:"wet",c2:"#ff7a94"})}function ii(l,t,e=["#1f6b43","#2b8a55","#3aa468"]){l.cyl(.08,.14,.7,"#6d4a30",[0,.3,0],{n:9,b:0,nb:1});let n=5,i=t()*9|0;for(let s=0;s<n;s++){let r=.84-s*.145,a=.5+s*.37;l.surf("pine"+s+i%3,26,5,(c,u)=>{let o=c*kt,d=1+(W(o*13+s*2+i)*.12+B(Q(o)*5+3,s,W(o)*5+3,i)*.16)*u,p=r*Math.pow(u,.85)*d;return[W(o)*p,a+.66*(1-u)-u*u*.13,-Q(o)*p]},3*r,.9,e[Math.min(2,s/2|0)],[0,0,0],{c2:s>2?"#7fd08c":e[Math.min(2,(s/2|0)+1)],two:1,th:.03})}}function Jt(l,t,e,n=64){l.tube("trunk"+(e()*3|0),Pe(5,s=>[W(s*2.2)*.07,s*1.05,Q(s*3)*.03-.03]),.11,"#7b5335",null,{n:8,rr:s=>1.25-s*.6}),[[0,1.38,0,.5],[.36,1.12,.12,.36],[-.34,1.15,.1,.37],[.05,1.08,-.36,.35],[-.06,1.14,.37,.34],[.16,1.68,-.08,.31]].forEach(([s,r,a,c],u)=>l.blob(c,t[u%t.length],[s,r,a],{leaf:u?n*.7|0:n,ls:.36,sd:(e()*4|0)+1,n:20,v:12,r:[0,e()*6,0],c2:t.at(-1)}))}function ee(l,t,e=.3,n=0){l.cyl(.012,.015,e,"#4b9b4a",[0,e/2,0],{n:5,b:0,nb:1}).at([0,e,0],[.35,n,0],1,i=>{for(let s=0;s<5;s++){let r=s/5*kt;i.ball(.055,t,[W(r)*.06,0,Q(r)*.06],{s:[1,.4,1],n:8,v:5})}i.ball(.036,"#ffc93d",[0,.02,0],{n:8,v:6})})}function Js(l,t,e,n){l.blob(t,e,[0,t*.35,0],{amp:.42,f:1.3,sd:1+(n()*5|0),s:[1.15,.75,1],n:12,v:8,r:[0,n()*6,0]})}function fe(l,t,e=["#5cbf5a","#8adb6c"]){for(let n=0;n<5;n++){let i=t()*kt,s=t()*.1;l.surf("blade",1,3,(r,a)=>[(r-.5)*.05*(1-a*.9),a*.26,a*a*.1],.05,.26,e[0],[W(i)*s,0,Q(i)*s],{r:[0,i,0],c2:e[1],two:1,th:.002,s:.8+t()*.7})}}function si(l,t="#fff0c0",e="#26304a",n=9){l.cyl(.1,.13,.12,e,[0,.06,0],{n:12}).cyl(.035,.05,1.9,e,[0,1.05,0],{n:10,b:0}).tube("arm",Pe(8,i=>[0,1.98+W(i*pt/2)*.16,i*.42]),.028,e,null,{n:6}).lathe("shade",[[.03,.12],[.06,.1],[.16,0],[.15,0],[0,.05]],e,[0,2.03,.42],{n:16}).ball(.075,t,[0,2.02,.42],{m:"glow",e:9,n:10,v:8}).lamp([0,1.93,.42],t,n,.08)}function Sn(l,t="#b57a45"){for(let e=0;e<3;e++)l.box(1.1,.04,.1,t,[0,.32,-.12+e*.12],{b:.012});for(let e=0;e<2;e++)l.box(1.1,.1,.035,t,[0,.46+e*.13,-.2-e*.03],{b:.012,r:[-.18,0,0]});for(let e of[-1,1])l.box(.05,.32,.32,"#26304a",[e*.45,.16,0],{b:.012}).box(.05,.36,.04,"#26304a",[e*.45,.48,-.22],{b:.012,r:[-.18,0,0]})}var ht=Math.PI,Yt=ht*2,{sin:H,cos:at}=Math,Vt=(l,t)=>Array.from({length:l+1},(e,n)=>t(n/l)),ri="#7a431f",rn="#a8683a",oc="#5b3016";function wn(l){let t=(e,n,i,s,r,a)=>l.surf(e,72,26,(c,u)=>{let o=c*Yt,d=(u-.5)*ht,p=.82,h=Math.pow(Math.max(0,at(d)),p)*i,f=Math.sign(H(d))*Math.pow(Math.abs(H(d)),.9)*s,m=H(o+u*1.2)*.018;return[H(o)*(h+m*h),n+f+H(o+.8)*.025,at(o)*(h+m*h)*.94]},5*i,2.2*s,r,null,{m:"shiny",c2:a});t("d1",.52,.92,.44,ri,rn),t("d2",1.04,.68,.33,ri,rn),t("d3",1.44,.455,.25,ri,rn),l.tube("tip",Vt(18,e=>[-.02+Math.pow(e,1.8)*.26-H(e*ht)*.05,1.42+e*.55-Math.pow(e,4)*.02,0]),.27,rn,null,{n:22,m:"shiny",rr:e=>Math.max(.02,Math.pow(1-e,.62))});for(let e of[-1,1])l.ball(.2,oc,[e*.33,.1,.16],{s:[1.05,.55,1.25],m:"shiny"})}function An(l,t){let e=(n,i)=>{let s=(i-.52)/.46;return .8648*Math.pow(Math.max(0,1-s*s-(n/.95)**2),.42)};for(let n of[-1,1]){let i=n*.265,s=.63;t?l.tube("eye"+n,Vt(12,r=>{let a=(r-.5)*2,c=i+a*.15,u=.64-a*a*.1;return[c,u,e(c,u)+.015]}),.036,"#2a170b",null,{n:8,m:"satin"}):(l.at([i,s,e(i,s)-.035],[-.12,n*.26,0],1,r=>r.ball(.205,"#ffffff",[0,0,0],{s:[.92,1.1,.5],m:"wet",n:32,v:20}).ball(.115,"#1b120b",[.02,.05,.063],{s:[.92,1.1,.5],m:"wet",n:24}).ball(.042,"#ffffff",[.055,.105,.115],{m:"glow",e:1,n:12,v:8}).ball(.02,"#ffffff",[-.03,0,.118],{m:"glow",e:1,n:8,v:6})),l.tube("bro"+n,Vt(8,r=>[n*(.12+r*.25),.965-r*.1-r*r*.03,e(n*(.12+r*.25),.9)-.01+r*.02]),.03,"#3b2311",null,{n:8,rr:r=>.7+H(r*ht)*.4})),l.at([n*.5,.37,e(.5,.37)-.02],[.25,n*.62,0],1,r=>r.ball(.12,"#ff8fa3",[0,0,0],{s:[1.05,.56,.28],m:"matte",n:18}))}t?(l.surf("mouth",22,8,(n,i)=>{let s=(n-.5)*2,r=s*.235*Math.sqrt(1-i*i*.93),a=.44-i*.2;return[r,a,e(r,a)+.012]},.5,.22,"#3a120c",null,{m:"satin"}),l.at([0,.285,e(0,.285)+.005],[.2,0,0],1,n=>n.ball(.1,"#ff7f95",[0,0,0],{s:[1.1,.55,.35],m:"wet"}))):l.tube("worry",Vt(28,n=>{let i=-.15+n*.3,s=.345+H(n*Yt*1.5+.4)*.02;return[i,s,e(i,s)+.008]}),.0155,"#2a170b",null,{n:8,m:"satin"})}function En(l,t){l.tube("darm"+t,Vt(14,e=>[t*(e*.19-Math.pow(e,3)*.1),e*.42-.02,H(e*ht)*.03]),.088,ri,null,{n:14,m:"shiny",c2:rn,rr:e=>.95+Math.pow(e,3)*.22}).ball(.105,rn,[t*.09,.41,0],{m:"shiny"})}function qs(l){l.lathe("drop",Array.from({length:21},(t,e)=>{let n=ht*(1-e/20);return[e===0||e===20?0:.245*H(n)*Math.pow(H(n/2),1.5),.08+.28*at(n)]}),"#4db2ff",[0,0,0],{m:"wet",n:36,c2:"#bfe6ff"}).ball(.03,"#ffffff",[-.07,-.03,.135],{m:"glow",e:1,s:[.8,1.6,.5],n:8,v:6})}function ai(l,t="#ffd23e"){let e=[];for(let n=0;n<8;n++){let i=n/8*Yt,s=n%2?.13:.42;e.push([H(i)*s,at(i)*s])}l.poly("star4",e,.14,t,[0,0,0],{both:1,m:"gold"})}function Ks(l,t="#ffffff",e="wet",n="#ff4a2b"){((s,r,a=1.28,c={})=>l.lathe(s,r,t,[0,0,.12],{n:56,m:e,s:[1,1,a],...c}))("foot",[[0,0],[.42,0],[.45,.03],[.43,.1],[.33,.3],[.3,.46],[.36,.6],[.52,.78],[.6,.9],[.615,.97],[.6,1],[.45,1],[.42,.96],[.34,.72],[.18,.58],[0,.54]]),l.surf("water",24,4,(s,r)=>{let a=s*Yt;return[H(a)*r*.3,.66,.12+at(a)*r*.385]},1,.3,"#8fd0ff",null,{m:"wet"}),l.surf("seat",64,12,(s,r)=>{let a=s*Yt,c=r*Yt,u=.5+at(c)*.115,o=1.045+H(c)*.04;return[H(a)*u,o,.13+at(a)*u*1.26]},3.6,.5,t,null,{m:e}),l.at([0,1.08,-.52],[-1.38,0,0],1,s=>s.lathe("lid",[[0,0],[.56,0],[.6,.02],[.615,.05],[.59,.085],[.4,.11],[0,.12]],t,[0,0,.66],{n:56,m:e,s:[1,1,1.24]})),l.box(1.24,.86,.44,t,[0,1.42,-.82],{b:.1,m:e}).box(1.34,.13,.52,t,[0,1.9,-.82],{b:.055,m:e}).box(.7,.5,.5,t,[0,.78,-.66],{b:.12,m:e}),l.cyl(.1,.1,.05,"#e8edf5",[-.03,1.98,-.82],{m:"chrome",n:24}).cyl(.1,.1,.05,n,[.2,1.98,-.82],{m:"shiny",n:24})}function Qs(l){l.lathe("proll",[[.13,-.3],[.4,-.3],[.42,-.28],[.42,.28],[.4,.3],[.13,.3],[.13,-.3]],"#ffffff",[0,0,0],{n:40,m:"matte"}).lathe("core",[[.13,.29],[.105,.29],[.105,-.29],[.13,-.29]],"#c79a68",[0,0,0],{n:24,m:"matte"});for(let t=0;t<3;t++)l.tor(.2+t*.07,.006,"#dfe3ea",[0,.302,0],{r:[ht/2,0,0],n:30,k:5,m:"matte"});l.surf("tail",6,20,(t,e)=>[.4+e*.06+H(e*6)*.035,(t-.5)*.58,.1+e*0-e*.9],.6,.9,"#ffffff",null,{two:1,th:.012,m:"matte"})}function qt(l,t,e,n={}){let i="#4a3525";l.surf("nb",30,14,(s,r)=>{let a=s*Yt,c=(r-.5)*ht,u=Math.pow(Math.max(0,at(c)),.72)*.345;return[H(a)*u,.42+H(c)*.34,at(a)*u*.86]},2,1,n.shirt||"#ffffff",null,{});for(let s of[-1,1])l.ball(.115,e,[s*.155,.075,.07],{s:[1,.68,1.35],n:18});l.tube("ntail",Vt(16,s=>[-.2-H(s*2.3)*.3,.2+s*.62,-.18-H(s*ht)*.1]),.07,t,null,{n:12,rr:s=>1.05-s*.2}),l.at([0,1.06,0],0,1,s=>{s.surf("nhead",44,26,(r,a)=>{let c=r*Yt,u=(a-.5)*ht,o=Math.pow(Math.max(0,at(u)),.8),d=Math.sign(H(u))*Math.pow(Math.abs(H(u)),.9);return[H(c)*o*.52,d*.43,at(c)*o*.45]},3,1.4,t,null,{});for(let r of[-1,1]){s.at([r*.3,.27,0],[0,0,r*-.24],1,a=>{a.surf("near",22,8,(c,u)=>{let o=c*Yt,d=(1-u)*.2+Math.max(0,.03-u*.03);return[H(o)*d,u*.36,at(o)*d*.62]},1.1,.4,e,null,{}).surf("nearin",10,6,(c,u)=>{let o=(c-.5)*2,d=(1-u)*.145;return[H(o)*d,u*.27+.035,at(o)*d*.55+.05]},.3,.3,"#f7a6b8",null,{m:"matte"})}),n.angry&&s.tube("ang"+r,Vt(4,a=>[r*(.09+a*.22),.1+a*.1,.425-a*.06]),.024,i,null,{n:6}),s.ball(.088,"#2b1d14",[r*.195,.045,.398],{s:[1,1.12,.45],r:[0,r*.4,0],m:"wet",n:20}).ball(.031,"#ffffff",[r*.195-.02,.085,.44],{m:"glow",e:1,n:10,v:7}).ball(.014,"#ffffff",[r*.195+.03,.015,.44],{m:"glow",e:1,n:8,v:6}),s.ball(.075,"#ff97a8",[r*.315,-.1,.335],{s:[1.1,.62,.35],r:[0,r*.72,0],m:"matte",n:14});for(let a=0;a<2;a++)s.tube(`nw${r}${a}`,Vt(4,c=>[r*(.33+c*.27),-.055-a*.07+c*(.03-a*.045),.33-c*.1]),.0085,i,null,{n:5})}if(s.ball(.03,"#e8717f",[0,-.05,.452],{s:[1.25,.85,.6],m:"satin",n:12,v:8}),n.angry)s.tube("nm",Vt(8,r=>[-.07+r*.14,-.145+H(r*ht)*.035,.435]),.014,i,null,{n:6});else for(let r of[-1,1])s.tube("nm"+r,Vt(9,a=>{let c=ht+a*ht;return[r*.048+at(c)*.048,-.095+H(c)*.042,.437-Math.abs(r*.048+at(c)*.048)*.06]}),.013,i,null,{n:6});if(n.stripe)for(let r=-1;r<=1;r++)s.at([r*.115,.39-Math.abs(r)*.03,.17],[.62,0,r*-.22],1,a=>a.cap(.022,.12,e,[0,.012,0],{r:[ht/2,0,0],n:10}));n.patch&&s.ball(.2,e,[.27,.2,.16],{s:[1,.85,1],n:20})});for(let s of[-1,1])n.wave&&s>0||l.cap(.075,.2,n.shirt||t,[s*.315,.47,.08],{r:[-.55,0,s*.42],n:14}).ball(.078,t,[s*.37,.35,.15],{n:14});n.wave&&l.cap(.075,.24,n.shirt||t,[.38,.68,.06],{r:[-.15,0,-.7],n:14}).ball(.092,t,[.49,.82,.08],{n:14}),n.tie!==0&&l.poly("ntie",[[-.045,.17],[.045,.17],[.028,.11],[.075,-.12],[0,-.2],[-.075,-.12],[-.028,.11]],.045,n.tie||"#3d6fb5",[0,.53,.3],{r:[-.12,0,0],m:"satin"}),n.bag!==0&&l.at([-.42,.24,.2],[0,.35,0],1,s=>s.box(.36,.27,.13,"#9c6b45",[0,0,0],{b:.04,m:"satin"}).box(.37,.05,.14,"#7f5333",[0,.05,0],{b:.015}).box(.06,.06,.03,"#ffd23e",[0,.04,.07],{m:"gold",b:.012}).tube("bagh",Vt(8,r=>[-.08+r*.16,.13+H(r*ht)*.075,0]),.016,"#6b4426",null,{n:6})),n.hat&&l.lathe("nhat",[[0,0],[.33,0],[.345,.025],[.33,.045],[.22,.05],[.205,.33],[.225,.37],[.21,.39],[0,.39]],"#2c3350",[.03,1.43,0],{n:36,m:"satin",r:[0,0,-.1]}).tor(.218,.024,"#ffd23e",[.035,1.5,0],{r:[ht/2,.1,0],n:32,k:7,m:"gold"})}function js(l){let t="#ffffff";l.surf("dress",56,16,(e,n)=>{let i=e*Yt,s=.2+Math.pow(1-n,1.5)*.62+H(i*11)*.03*(1-n);return[H(i)*s*(n>.98?.3:1),n*.88,at(i)*s*.92*(n>.98?.3:1)]},3.4,1.1,"#ffd9e3",null,{m:"satin",c2:"#fff2f6"});for(let e=0;e<26;e++){let n=e/26*Yt;l.ball(.055,"#ffffff",[H(n)*.83,.045,at(n)*.76],{n:10,v:7,m:"satin"})}l.tor(.225,.04,"#ff9db4",[0,.72,0],{r:[ht/2,0,0],n:32,m:"satin"}),l.ball(.26,t,[0,.86,0],{s:[1,.9,.9]}),l.at([0,1.32,.02],0,1,e=>{e.ball(.4,t,[0,0,0],{s:[1.04,.94,.96],n:34,v:22});for(let n of[-1,1])e.at([n*.16,.32,-.02],[-.06,0,n*-.16],1,i=>i.ball(.13,t,[0,.3,0],{s:[.85,2.6,.55],n:22,v:16}).ball(.085,"#ffb3c4",[0,.3,.045],{s:[.8,2.9,.4],n:16,v:14,m:"matte"})),e.ball(.058,"#2b1d24",[n*.15,.03,.345],{s:[1,1.2,.5],m:"wet",n:18}).ball(.02,"#fff",[n*.15-.015,.06,.378],{m:"glow",e:1,n:8,v:6}).ball(.07,"#ff9db4",[n*.25,-.08,.285],{s:[1.1,.6,.35],r:[0,n*.7,0],m:"matte",n:12}),e.tube("lash"+n,Vt(5,i=>[n*(.17+i*.055),.075+i*.03,.352-i*.02]),.009,"#2b1d24",null,{n:5}).ball(.07,t,[n*.045,-.09,.36],{s:[1,.75,.55],n:14}),l.cap(.065,.2,t,[n*.2,.78,.17],{r:[-1,0,n*-.55],n:14});e.ball(.028,"#ff7f9b",[0,-.045,.397],{s:[1.2,.85,.6],n:10,v:7,m:"satin"});for(let n=0;n<11;n++){let i=-1.3+n/10*2.6;e.ball(.062,["#ff9db4","#ffffff","#ffd98a"][n%3],[H(i)*.34,.27+at(i)*.03,at(i)*.22],{n:12,v:8,m:"satin"})}e.surf("veil",44,14,(n,i)=>{let s=ht*.62+n*ht*.76,r=.36+i*.42+H(n*34)*.035*i;return[H(s)*r,.3-i*1.35,at(s)*r-.02]},2.4,1.6,"#ffffff",null,{two:1,th:.015,m:"satin"})}),l.at([0,.72,.42],0,1,e=>{e.cyl(.05,.035,.22,"#6fbf73",[0,-.14,0],{n:12}),[[0,.02,.02,"#ff6f91"],[.1,0,0,"#ffffff"],[-.1,0,0,"#ffd1dc"],[.04,.1,-.02,"#ffd98a"],[-.05,.09,.03,"#ff9db4"],[0,-.05,.09,"#ffffff"],[.08,-.06,.06,"#ff6f91"],[-.08,-.06,.06,"#ffd98a"]].forEach(([n,i,s,r])=>e.ball(.075,r,[n,i,s],{n:12,v:9,m:"satin"}))})}var Rt=Math.PI,lc=Rt*2,{sin:Qi,cos:oi,abs:tr,min:er,max:Ie}=Math,Ft=(l,t)=>Array.from({length:l+1},(e,n)=>t(n/l));function li(l,t,e,n,i,s){let r=2*(e+n)*2-8*i+lc*i,a=d=>{let p=d*r,h=[[2*(e-i),0],[i*Rt/2,1],[2*(n-i),0],[i*Rt/2,1],[2*(e-i),0],[i*Rt/2,1],[2*(n-i),0],[i*Rt/2,1]],f=-(e-i),m=n,g=0;for(let[_,M]of h){let b=er(p,_);if(!M)f+=oi(g)*b,m-=Qi(g)*b;else{let S=b/i;f+=(Qi(g+S)-Qi(g))*i,m+=(oi(g+S)-oi(g))*i,g+=S}if(p-=_,p<=0)break}return[f,m,g]},c=s.n||96,u=(d,p,h,f,m,g,_,M,b=0,S=3)=>l.surf(t+d,c,S,(E,v)=>{let[w,T,x]=a(E%1),y=F(f,m,v),A=b*B(w*.7+5,v*3+p,T*.7+5,2)*(v>.02&&v<.98?1:.2);return[w*(y+A),F(p,h,v)+b*.8*B(w*.5,3+v,T*.5,7)*(p<-1?1:0),T*(y+A)]},r*.5,Ie(.3,(h-p)*1),g,null,{m:M,c2:_,d:.55});l.surf(t+"top",s.nu||40,s.nv||30,(d,p)=>{let h=(d-.5)*2,f=(.5-p)*2,m=h*e,g=f*n,_=e-i,M=n-i,b=Ie(0,tr(m)-_),S=Ie(0,tr(g)-M),E=m,v=g;if(b>0&&S>0){let w=Ie(b,S),T=Math.hypot(b,S),x=w/T;E=Math.sign(m)*(_+b*x),v=Math.sign(g)*(M+S*x)}return[E,0,v]},2*e,2*n,s.top,null,{m:s.tm||"matte",d:s.td??.8}),u("curb",-.34,0,1,1,s.curb||"#ffffff",null,"clay",0,1);let o=-.34;return s.layers.forEach(([d,p,h,f,m,g],_)=>{u("L"+_,o-d,o,h,p,f,m,"matte",g,5),o-=d}),l.surf(t+"bot",c,10,(d,p)=>{let[h,f]=a(d%1),m=s.layers.at(-1)[2],g=1-p,_=m*Math.pow(p,.62);return[h*_+B(h*.6,p*4,f*.6,5)*.3*g,o-Math.pow(g,1.25)*(s.deep||5)+B(h*.8+9,p*5,f*.8,3)*.55*g,f*_+B(h*.6,p*4+5,f*.6,9)*.3*g]},r*.4,4,s.rock2||"#8a5b3c",null,{m:"matte",c2:s.rock||"#b9825a",d:.4}),a}function ot(l,t,e,n,i,s={}){let r=s.f||"#ffffff",a=s.g||"#5aa7e0";l.at(n,i,1,c=>{if(c.box(t+.1,e+.1,.07,r,[0,0,0],{b:s.b??.018,no:"b"}).plate(t,e,a,[0,0,.026],{m:"wet",c2:s.g2||"#a5dcff"}),s.x!==0&&c.box(.035,e,.03,r,[0,0,.045],{b:0,no:"b"}),s.y&&c.box(t,.035,.03,r,[0,s.y*e,.045],{b:0,no:"b"}),s.sill&&c.box(t+.2,.05,.16,r,[0,-e/2-.06,.06],{b:.012}),s.box){c.box(t*.9,.13,.17,s.box,[0,-e/2+.03,.13],{b:.02});for(let u=0;u<5;u++)c.ball(.06,s.fl?.[u%s.fl.length]||"#ff6f91",[(u/4-.5)*t*.75,-e/2+.13+u%2*.03,.14],{n:9,v:6}).ball(.055,"#5cbf5a",[(u/4-.5)*t*.75+.04,-e/2+.1,.17],{n:7,v:5})}})}function cc(l,t,e){l.at(t,e,1,n=>n.box(.46,.36,.22,"#f3f1ea",[0,0,0],{b:.03}).cyl(.135,.135,.02,"#4a4e58",[-.06,0,.112],{r:[Rt/2,0,0],n:20,b:0}).tor(.1,.008,"#c9ccd2",[-.06,0,.126],{n:18,k:4}).tor(.05,.008,"#c9ccd2",[-.06,0,.126],{n:14,k:4}).box(.05,.05,.26,"#9ba0aa",[-.16,-.2,0],{b:0}).box(.05,.05,.26,"#9ba0aa",[.16,-.2,0],{b:0}))}function ci(l,t,e,n,i,s,r={}){let a=r.n||8,c=t/a,u=r.d||.7,o=r.h||.34;l.at(e,n,1,d=>{for(let p=0;p<a;p++){let h=-t/2+c*(p+.5),f=p%2?s:i;d.surf(`aw${c.toFixed(3)}${u}${o}`,3,6,(m,g)=>{let _=(m-.5)*c,M=1-g;return M<.78?[_,o*(1-M/.78),u*M/.78]:[_,-(M-.78)*.62*(1+.55*oi((m-.5)*Rt)),u]},c,u+.3,f,[h,0,0],{two:1,th:.022,m:"satin"})}})}function Le(l,t,e,n,i,s=["#46a95d","#63c06a","#a4df7a"]){l.at(t,0,1,r=>{r.slab(e,.34,.42,n,[0,0,0],{b:.05});for(let a=-e/2+.22;a<e/2-.1;a+=.32)r.blob(.21,s[i()*2|0],[a,.42,(i()-.5)*.08],{leaf:26,ls:.42,n:9,v:6,sd:1+(i()*4|0),r:[0,i()*6,0],c2:s[2]})})}function hc(l,t,e="#58b56b"){l.at(t,0,1,n=>{n.cyl(.36,.36,.62,e,[0,.55,0],{b:.05,n:26,m:"satin"}).cyl(.1,.1,.05,e,[0,.88,0],{n:14});for(let i=0;i<3;i++)n.tor(.363,.012,"#ffffff",[0,.38+i*.17,0],{r:[Rt/2,0,0],n:28,k:4,m:"matte"});for(let[i,s]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])n.box(.05,.26,.05,"#7e8794",[i,.13,s],{b:0})})}function Kt(l,t,e,n,i,s,r={}){let a=ct(s[0]*37+s[2]*91+e*7|0),c=r.trim||"#ffffff",u=r.floors||Ie(1,Math.round((e-.5)/.95)),o=r.nx||Ie(1,Math.round(t/.95)),d=r.nz||Ie(1,Math.round(n/.95)),p=r.base??.5;l.at(s,r.ry||0,1,h=>{h.slab(t,e,n,i,[0,0,0],{b:.07,no:"d",c2:r.c2}),h.slab(t+.1,.16,n+.1,c,[0,0,0],{b:.03}),h.box(t+.14,.13,n+.14,c,[0,e+.02,0],{b:.04,no:""});for(let[g,_,M,b]of[[t+.1,.07,0,n/2+.01],[t+.1,.07,0,-n/2-.01],[.07,n+.1,t/2+.01,0],[.07,n+.1,-t/2-.01,0]])h.box(g,.2,_,c,[M,e+.17,b],{b:.02});h.plate(t-.1,n-.1,r.roof||"#6cc48a",[0,e+.1,0],{r:[-Rt/2,0,0],m:"matte"});let f=r.g||["#4a93d8","#a7dcff"],m=er(.62,(e-p)/u*.62);for(let g=r.f0||0;g<u;g++){let _=p+(g+.5)*((e-p)/u);for(let M=0;M<o;M++){let b=(M+.5)/o*t-t/2,S=t/o*.58;r.skipF?.(M,g)||ot(h,S,m,[b,_,n/2+.02],0,{g:f[0],g2:f[1],f:c,b:0,x:S>.45?1:0,sill:a()<.3&&g,box:a()<(r.fl??.12)&&g?"#d9774a":0}),r.back!==0&&ot(h,S,m,[-b,_,-n/2-.02],Rt,{g:f[0],g2:f[1],f:c,b:0,x:0})}for(let M=0;M<d;M++){let b=(M+.5)/d*n-n/2,S=n/d*.58;for(let E of[-1,1])r.skipS?.(M,g,E)||ot(h,S,m,[E*(t/2+.02),_,b],E*Rt/2,{g:f[0],g2:f[1],f:c,b:0,x:0})}g&&r.belt&&h.box(t+.06,.05,n+.06,c,[0,p+g*((e-p)/u),0],{b:0}),a()<(r.ac??.55)&&g&&cc(h,[t/2+.13,_-.3,(a()-.5)*n*.5],Rt/2)}if(r.tank!==0&&hc(h,[-t*.22,e+.1,-n*.15],r.tank),r.hut!==0&&h.slab(.8,.62,.7,c,[t*.22,e+.08,-n*.12],{b:.04}).box(.26,.42,.02,"#7f8ba0",[t*.22,e+.33,-n*.12+.36],{b:0}),r.ant){h.cyl(.014,.02,1.1,"#8d97a8",[t*.05,e+.6,.1],{n:5,b:0});for(let g=0;g<4;g++)h.box(.44-g*.08,.014,.014,"#8d97a8",[t*.05,e+.72+g*.12,.1],{b:0})}r.more?.(h,a)})}function ji(l,t,e,n=1){l.at(t,e,1,i=>{i.cyl(.09,.12,.16,"#39414f",[0,.08,0],{n:12}).cyl(.045,.055,3,"#39414f",[0,1.5,0],{n:10,b:0}).cyl(.03,.03,1.5,"#39414f",[.72,2.9,0],{r:[0,0,Rt/2],n:8,b:0}).box(.98,.34,.2,"#2a303c",[1.05,2.72,0],{b:.07}),["#ff4438","#ffb62e","#2ee68a"].forEach((s,r)=>i.ball(.115,r===n?s:"#171b23",[.75+r*.3,2.72,.08],{m:r===n?"glow":"shiny",e:6,s:[1,1,.6],n:14,v:8}).box(.24,.02,.16,"#2a303c",[.75+r*.3,2.86,.16],{b:0})),i.box(.3,.5,.18,"#2a303c",[0,1.9,.1],{b:.05}).ball(.09,"#2ee68a",[0,1.79,.18],{m:"glow",e:6,s:[1,1,.5],n:12,v:8}).ball(.09,"#3a1512",[0,2.01,.18],{m:"shiny",s:[1,1,.5],n:12,v:8})})}function on(l,t,e=1){l.at(t,0,e,n=>n.slab(.34,.04,.34,"#2a303c",[0,0,0],{b:.012}).lathe("cone",[[.135,.04],[.035,.52],[.02,.54],[0,.54]],"#ff5a2b",[0,0,0],{n:18,m:"satin"}).lathe("coneb",[[.103,.2],[.076,.33]],"#ffffff",[0,0,0],{n:18,s:[1.05,1,1.05]}))}function nr(l,t){l.at(t,0,1,e=>e.cyl(.13,.15,.07,"#e2402c",[0,.035,0],{n:16}).cyl(.1,.1,.42,"#e2402c",[0,.26,0],{n:16,m:"shiny"}).ball(.115,"#e2402c",[0,.47,0],{m:"shiny",s:[1,.8,1],n:16}).cyl(.05,.05,.32,"#ffd23e",[0,.33,0],{r:[0,0,Rt/2],n:12,m:"shiny"}).cyl(.03,.03,.07,"#ffd23e",[0,.57,0],{n:8}))}function ts(l,t,e="#3d86ff"){l.at(t,0,1,n=>n.cyl(.17,.15,.44,e,[0,.22,0],{n:36,b:.03,m:"satin"}).cyl(.18,.18,.05,"#ffffff",[0,.46,0],{n:36}).ball(.17,e,[0,.47,0],{half:1,s:[1,.5,1],n:36,m:"satin"}))}function es(l,t="#c8743c"){l.lathe("cup",[[0,0],[.36,0],[.38,.02],[.5,.98],[.5,1],[.4,1]],"#fffaf0",[0,0,0],{n:36,m:"satin"}).lathe("sleeve",[[.418,.26],[.432,.27],[.476,.68],[.462,.7]],t,[0,0,0],{n:36,m:"matte"}).lathe("cuplid",[[.53,.96],[.545,.98],[.545,1.03],[.5,1.06],[.47,1.16],[.42,1.18],[0,1.18]],"#5a3520",[0,0,0],{n:36,m:"satin"}).ball(.13,"#fff3dc",[0,.48,.4],{s:[.75,1.05,.3],r:[-.1,0,.5],n:14,m:"satin"}).box(.02,.22,.03,"#7b4523",[0,.48,.447],{r:[-.1,0,.5],b:0})}var ft=Math.PI,{sin:De,cos:Tn}=Math,ns=Ft;function*ir(){let l=new dt("w1",2048,14),t=ct(11),e=new X(l,{name:"s"}),n={g:e};li(e,"t1",9,7,2.2,{top:"#fff0cf",td:.95,curb:"#ffffff",layers:[[.62,.995,.975,"#e8a95a","#f4bf73",.012],[.95,.97,.9,"#c9763e","#df9150",.03]],rock:"#b5643a",rock2:"#7d3f2a",deep:5.4}),yield,e.box(17.96,.05,3.3,"#5d5a72",[0,0,3.1],{b:0,m:"matte",d:1.1});for(let o of[1.4,4.8])e.box(17.9,.13,.16,"#ffffff",[0,.04,o],{b:.03});for(let o=-5;o<=5;o++)Math.abs(o)>1&&e.box(.95,.012,.1,"#ffd84a",[o*1.55,.032,3.1],{b:0,no:"d"});for(let o=0;o<6;o++)e.box(.3,.014,2.7,"#ffffff",[-1.35+o*.54,.032,3.1],{b:0,no:"d"});e.box(.16,.014,1.35,"#ffffff",[-2.1,.032,2.35],{b:0,no:"d"}).box(.16,.014,1.35,"#ffffff",[2.1,.032,3.85],{b:0,no:"d"});for(let o=-8.4;o<=8.4;o+=.7)e.box(.025,.008,7.6,"#efd9ab",[o,.004,-2.6],{b:0,no:"dfb"}).box(.025,.008,1.9,"#efd9ab",[o,.004,5.9],{b:0,no:"dfb"});for(let o=-6.3;o<1.3;o+=.7)e.box(17,.008,.025,"#efd9ab",[0,.004,o],{b:0,no:"dlr"});e.box(17,.008,.025,"#efd9ab",[0,.004,5.9],{b:0,no:"dlr"});for(let o=-1.35;o<1.5;o+=.45)for(let d of[1.02,5.18]){e.box(.41,.03,.41,"#ffc21f",[o,.012,d],{b:0});for(let p=0;p<9;p++)e.ball(.035,"#ffd24d",[o+(p%3-1)*.13,.028,d+((p/3|0)-1)*.13],{half:1,n:6,v:3,s:[1,.6,1],d:.01})}yield,e.at([-4.3,0,-1.7],0,1,o=>{o.slab(5,2.7,3.6,"#ffffff",[0,0,0],{b:.3,m:"satin"}).slab(5.16,.2,3.76,"#cfd8e6",[0,0,0],{b:.08}).box(5.05,.34,3.65,"#2f7bff",[0,1.98,0],{b:.1,m:"satin"}).box(5.24,.26,3.84,"#ffffff",[0,2.75,0],{b:.11,m:"satin"}).plate(4.7,3.3,"#8fd3ff",[0,2.885,0],{r:[-ft/2,0,0],m:"matte"});for(let d=0;d<9;d++)o.box(4.6,.012,.02,"#d9e4f4",[0,.34+d*.17,1.805],{b:0});for(let d=0;d<24;d++)o.box(.012,1.5,.02,"#d9e4f4",[-2.2+d*.19,1.02,1.805],{b:0});for(let d=0;d<9;d++)o.box(.02,.012,3,"#d9e4f4",[2.505,.34+d*.17,0],{b:0});for(let d=0;d<16;d++)o.box(.02,1.5,.012,"#d9e4f4",[2.505,1.02,-1.45+d*.19],{b:0});for(let[d,p,h]of[[-1.25,"#2f7bff",0],[1.25,"#ff5d73",1]])o.box(1.22,1.78,.14,p,[d,.92,1.78],{b:.05,m:"satin"}).box(.98,1.58,.16,"#fff6dc",[d,.86,1.8],{b:.04}).plate(.86,1.46,"#ffe9b4",[d,.84,1.886],{m:"glow",e:1.5}).box(.9,.12,.04,p,[d,1.45,1.9],{b:0}).cyl(.03,.03,.3,"#e8edf5",[d+.3,.84,1.93],{n:8,m:"chrome"}),o.at([d,2.5,1.96],0,.52,f=>{f.cyl(.62,.62,.14,p,[0,0,0],{r:[ft/2,0,0],n:40,m:"shiny",b:.04}),f.at([h?-.4:.4,-.02,.1],0,1,m=>{let g="#ffffff";h?m.ball(.15,g,[.4,.36,0],{s:[1,1,.4],n:14,v:8}).poly("wom2",[[-.12,.18],[.12,.18],[.28,-.2],[.1,-.2],[.1,-.44],[.02,-.44],[.02,-.2],[-.02,-.2],[-.02,-.44],[-.1,-.44],[-.1,-.2],[-.28,-.2]],.06,g,[.4,0,0]):m.ball(.15,g,[-.4,.36,0],{s:[1,1,.4],n:14,v:8}).poly("man2",[[-.18,.18],[.18,.18],[.22,.1],[.22,-.14],[.14,-.14],[.14,.06],[.11,.06],[.11,-.44],[.02,-.44],[.02,-.14],[-.02,-.14],[-.02,-.44],[-.11,-.44],[-.11,.06],[-.14,.06],[-.14,-.14],[-.22,-.14],[-.22,.1]],.06,g,[-.4,0,0])})}),o.lamp([d,1,2.3],"#ffe2a0",5,.2);o.box(.66,.72,.06,"#ffffff",[0,1.25,1.83],{b:.02}).sign("open",.6,.66,[0,1.25,1.867]);for(let d=0;d<3;d++)ot(o,.55,.4,[2.52,1.5,-.95+d*.95],ft/2,{g:"#8fc8ff",x:0});o.tube("pipe1",[[2.62,.1,-1.6],[2.62,1.2,-1.6],[2.62,2.4,-1.6],[2.62,3.15,-1.6],[2.62,3.2,-1.62]],.05,"#c4ccd8",null,{n:8,m:"shiny"});for(let d of[-2.1,2.1])Le(o,[d,0,2.1],.85,"#ff8a4c",t)}),yield,e.at([-4.3,2.88,-1.75],.12,1,o=>{o.cyl(1.52,1.62,.2,"#ffffff",[0,.1,0],{n:60,b:.05,m:"satin"}).cyl(1.3,1.36,.2,"#ffc22e",[0,.3,0],{n:60,b:.05,m:"gold"});for(let d=0;d<18;d++){let p=d/18*ft*2;o.ball(.06,"#fff4c4",[De(p)*1.44,.24,Tn(p)*1.44],{m:"glow",e:4,n:10,v:7})}o.at([0,.4,.15],0,1.1,d=>Ks(d))}),yield,Kt(e,3.6,3.5,3.2,"#ff9d5c",[4.6,0,-1.6],{floors:2,base:1.5,nx:3,nz:3,roof:"#e9d7b8",tank:0,hut:0,belt:0,c2:"#ffb27a",fl:.8,more:o=>{o.box(3.4,1.42,.1,"#5a3520",[0,.82,1.6],{b:.03});for(let d of[-1.05,.95])o.box(1.25,1.12,.06,"#ffffff",[d,.8,1.66],{b:.02}).plate(1.14,1,"#fff0c4",[d,.8,1.7],{m:"glow",e:1.1});o.box(.62,1.24,.08,"#ff5a2b",[-.05,.72,1.66],{b:.02,m:"satin"}).plate(.42,.8,"#ffe9b4",[-.05,.82,1.71],{m:"glow",e:1.4}).cyl(.02,.02,.26,"#ffe9b0",[.16,.62,1.74],{n:6,m:"gold"});for(let d of[-1.45,-1.05,-.65])o.ball(.12,"#d98a45",[d,.46,1.74],{s:[1.3,.7,.6],n:12,v:8,m:"satin"});for(let d of[.65,1.05,1.4])o.cyl(.07,.055,.15,"#ffffff",[d,.42,1.75],{n:12});o.box(1.25,.05,.16,"#8a5630",[-1.05,.36,1.74],{b:.01}).box(1.25,.05,.16,"#8a5630",[.95,.33,1.74],{b:.01}),ci(o,3.7,[0,1.52,1.62],0,"#ff4a2b","#fff8ea",{n:10,d:.75}),o.box(2.5,.56,.12,"#fff8ea",[0,2.12,1.66],{b:.05}).sign("cafe",2.36,.46,[0,2.12,1.725]),o.lamp([-1,1.1,2.3],"#ffdf9a",8,.2).lamp([1,1.1,2.3],"#ffdf9a",8,.2)},skipF:(o,d)=>d<1}),e.at([4.6,3.62,-1.5],.25,1.55,o=>i(o));function i(o){o.cyl(.62,.66,.1,"#ffffff",[0,.05,0],{n:40,b:.03}),o.at([0,.1,0],0,1,es);for(let d=0;d<3;d++)o.tube("st"+d,ns(16,p=>[(d-1)*.2+De(p*7+d)*.06,1.28+p*.55,0]),.035,"#ffffff",null,{n:8,rr:p=>.3+De(p*ft)})}for(let[o,d]of[[2.7,.75],[6.3,.75]])e.at([o,0,d],.3,1,p=>{p.cyl(.36,.36,.04,"#ffffff",[0,.62,0],{n:28}).cyl(.03,.03,.6,"#39414f",[0,.32,0],{n:8}).cyl(.2,.22,.04,"#39414f",[0,.02,0],{n:18});for(let h of[-1,1])p.at([h*.56,0,.05],0,1,f=>f.cyl(.19,.19,.06,"#ff5a2b",[0,.4,0],{n:20,b:.02,m:"satin"}).cyl(.025,.025,.38,"#39414f",[0,.2,0],{n:6}).cyl(.13,.15,.03,"#39414f",[0,.015,0],{n:14}));p.at([.05,.64,.02],0,.2,es)});e.at([2.55,0,1],.15,1,o=>{o.box(.62,.84,.05,"#5a3520",[0,.48,.12],{r:[-.22,0,0],b:.015}).box(.62,.84,.05,"#5a3520",[0,.48,-.12],{r:[.22,0,0],b:.015}).sign("menu",.54,.74,[0,.485,.149],[-.22,0,0])}),yield,Kt(e,2.5,5.6,2.1,"#ffd23e",[-7.1,0,-5.5],{roof:"#59b378",ant:1,belt:1,c2:"#ffdf6b"}),Kt(e,2.6,4.2,2,"#ff7a59",[-4.3,0,-5.6],{roof:"#59b378",trim:"#fff3dc",c2:"#ff9473"}),Kt(e,2.2,7,2.1,"#fffaf0",[-1.7,0,-5.5],{roof:"#8fd3ff",trim:"#ffc21f",ant:1,belt:1,g:["#2f7bff","#9ed0ff"]}),Kt(e,2.5,5,2.1,"#6fc3ff",[.95,0,-5.5],{roof:"#59b378",c2:"#97d6ff"}),Kt(e,2.3,6.2,2,"#ffb547",[3.6,0,-5.6],{roof:"#59b378",trim:"#fff3dc",ant:1,belt:1,c2:"#ffc970"}),Kt(e,2.6,4.5,2.1,"#ff8fa3",[6.6,0,-5.5],{roof:"#59b378",c2:"#ffafbd",trim:"#ffffff"}),yield,e.at([.95,5.35,-4.6],0,1,o=>{for(let d of[-.8,.8])o.cyl(.05,.05,.8,"#39414f",[d,.2,0],{n:8,b:0});o.box(2.5,1.3,.22,"#39414f",[0,1.1,0],{b:.07}).box(2.34,1.14,.1,"#ff4a2b",[0,1.1,.09],{b:.04}).sign("sos",2.26,1.06,[0,1.1,.146]);for(let d=0;d<9;d++)for(let p of[.48,1.72])o.ball(.045,"#fff2b8",[-1.12+d*.28,p,.13],{m:"glow",e:5,n:8,v:6})});for(let[o,d,p]of[[-.4,-2.9,1.35],[1.7,-3.1,1.2],[-1,-.9,1.1],[1.55,-.6,1.2],[8,-2.8,1.25],[-8.1,1,1.1],[7.9,.7,1.05],[-7.8,5.8,1.1],[7.6,5.8,1.2],[-3.9,5.95,.95]])e.at([o,0,d],0,1,h=>{h.cyl(.52,.52,.1,"#ffffff",[0,.05,0],{n:28,b:.03}).cyl(.44,.44,.06,"#9a6a44",[0,.09,0],{n:24,b:0,m:"matte"}),h.at([0,.08,0],t()*6,p,f=>Jt(f,["#3fae5f","#58c06a","#9be07c"],t,40))});Le(e,[.35,0,-1.6],1.3,"#ffffff",t),Le(e,[-6.1,0,5.95],1.4,"#ffffff",t),Le(e,[5.4,0,6.05],1.6,"#ffffff",t),yield;for(let[o,d,p]of[[-2.35,.95,0],[7,1.1,0],[-5.6,5.3,ft],[4.2,5.3,ft]])e.at([o,0,d],p,1.15,h=>si(h,"#fff0c0","#39414f",5));ji(e,[2.45,0,1],0,2),ji(e,[-2.5,0,5.25],ft,0),e.at([1.6,0,6.15],ft,1,o=>Sn(o,"#ff8a4c")),e.at([-1.7,0,6.2],ft,1,o=>Sn(o,"#ff8a4c")),nr(e,[3.3,0,5.4]),ts(e,[-.6,0,6.2]),ts(e,[-.1,0,.85],"#ff5d73"),on(e,[-7.3,0,4]),on(e,[-6.8,0,3.4]),on(e,[-6.6,0,4.2]),e.cyl(.34,.34,.02,"#8d8aa0",[-5,.035,3.8],{n:28,b:0}).tor(.24,.012,"#6d6a80",[-5,.047,3.8],{r:[ft/2,0,0],n:24,k:4}),e.at([-6,0,.75],0,1,o=>{o.box(2.3,.08,.9,"#2f7bff",[0,2,0],{b:.03,m:"satin"});for(let d of[-1.05,1.05])o.box(.07,2,.07,"#39414f",[d,1,-.35],{b:0}).box(.07,2,.07,"#39414f",[d,1,.32],{b:0});o.box(2,1.3,.03,"#bfe3ff",[0,1.1,-.36],{b:0,m:"wet"}).box(1.7,.07,.32,"#ff8a4c",[0,.45,-.14],{b:.02}).box(.06,.42,.26,"#39414f",[-.6,.22,-.14],{b:0}).box(.06,.42,.26,"#39414f",[.6,.22,-.14],{b:0}).box(.62,1.1,.08,"#ffffff",[.74,1.15,-.3],{b:.02}).sign("ad",.54,1.02,[.74,1.15,-.256])});for(let[o,d,p,h,f]of[[-3.4,-1.05,6.75,0,"#5f8cff"],[3.6,-.85,6.8,0,"#ff8a4c"],[8.7,-1,1.2,ft/2,"#5f8cff"],[-8.7,-1,-1.6,-ft/2,"#ff8a4c"]])e.at([o,d,p],h,1,m=>m.lathe("sewer",[[.2,0],[.26,0],[.26,.55],[.34,.55],[.34,.72],[.24,.72],[.2,.5]],f,[0,0,-.35],{r:[ft/2,0,0],n:30,m:"shiny"}).cyl(.2,.2,.02,"#2a1a14",[0,0,.05],{r:[ft/2,0,0],n:20}));yield;let s=(o,d,p,h={})=>{let f=n[o]=new X(l,{name:o,bakeAt:d,d:2.2,...h});return p(f),f},r=[.1,.03,3.75],a=1.06;s("body",r,o=>o.at([0,0,0],-.32,a,d=>{wn(d),An(d)}));for(let o of[-1,1])s("arm"+o,[r[0]+Tn(-.32)*o*.84*a,r[1]+.54*a,r[2]-De(-.32)*o*.84*a],d=>d.at([0,0,0],-.32,a,p=>En(p,o)));s("drop",[r[0]+.72,r[1]+1.55,r[2]+.3],o=>o.at([0,0,0],[0,0,-.12],.85,qs),{noshadow:1});let c=[-4.3,4.42,-1.42];s("happy",c,o=>o.at([0,0,0],.12,.88,d=>{wn(d),An(d,1)}));for(let o of[-1,1])s("harm"+o,[c[0]+Tn(.12)*o*.74,c[1]+.47,c[2]-De(.12)*o*.74],d=>d.at([0,0,0],.12,.88,p=>En(p,o)));yield;let u=(o,d,p,h)=>s(o,[0,0,0],p,{solo:o,floor:d,...h});return u("pinT","#fff0cf",o=>{o.lathe("dpin",[[0,0],[.03,.015],[.16,.3],[.4,.72],...ns(12,d=>{let p=-.42+d*(ft/2+.42);return[Tn(p)*.62,1.2+De(p)*.62]})].map((d,p,h)=>p===h.length-1?[0,d[1]]:d),"#1e63ff",[0,0,0],{c2:"#4d8dff",m:"wet",n:40}).cyl(.45,.45,.1,"#ffffff",[0,1.22,.5],{r:[ft/2,0,0],m:"satin",b:.04,n:36}),o.at([0,1.2,.565],0,.62,d=>d.box(.2,.36,.06,"#2f7bff",[-.2,.17,0],{b:.025}).box(.56,.1,.06,"#2f7bff",[.02,-.02,0],{b:.025}).poly("bowl",[[-.24,-.04],[.3,-.04],[.27,-.18],[.12,-.28],[.1,-.42],[-.16,-.42],[-.14,-.28],[-.24,-.16]],.06,"#2f7bff"))}),u("pinC","#fff0cf",o=>{o.lathe("cpin",[[0,0],[.025,.012],[.13,.25],[.32,.58],...ns(12,d=>{let p=-.42+d*(ft/2+.42);return[Tn(p)*.5,.97+De(p)*.5]})].map((d,p,h)=>p===h.length-1?[0,d[1]]:d),"#a8571f",[0,0,0],{c2:"#cf7d3c",m:"wet",n:36}).cyl(.36,.36,.1,"#ffffff",[0,.98,.4],{r:[ft/2,0,0],m:"satin",b:.035,n:32}),o.at([-.03,.74,.47],0,.38,d=>d.poly("mug",[[-.3,.82],[.3,.82],[.26,.3],[-.26,.3]],.08,"#a8571f").tor(.14,.045,"#a8571f",[.33,.58,0],{n:16,k:6}).box(.8,.08,.08,"#a8571f",[0,.16,0],{b:.02}))}),u("taxi","#5d5a72",o=>Mn(o,"#ffb800",1)),u("van","#5d5a72",o=>Mn(o,"#ff5d73",0)),u("roll",null,o=>Qs(o)),u("star",null,o=>ai(o)),{stage:l,kits:n,light:{sun:[7,11,8],sunC:"#fff1d6",sunW:2.5,ang:.16,top:"#fff6e0",low:"#ffd45c",skyW:.62},looks:{over:{eye:[8,13,23],at:[0,.6,0],fov:36,w:960,h:720},hero:{eye:[1.6,1.5,10.2],at:[-.2,1.9,2],fov:40,w:600,h:800},roof:{eye:[-1.8,6.6,6.2],at:[-4.2,4.9,-1.6],fov:34,w:640,h:640}}}}var Ot=Math.PI,q=Ot*2,{sin:Y,cos:et,abs:ln,min:or,max:sr}=Math,rr=Ft,Cn=l=>(l=zt(l),l*l*(3-2*l)),Rn=4.3,ue=l=>6.35-4.35*Math.pow(l,1.25),is=l=>Rn*Cn((l-.02)/.96)**.9,Pt=-.22,Ne=q-.02,hi=l=>{let t=Pt+(Ne-Pt)*l,e=ue(l);return[Y(t)*e,is(l),et(t)*e]};function ar(l,t){let e=s=>{let r=zt((s-Pt)/(Ne-Pt)),a=ue(r),c=is(r),u=.72;return ln(t-a)<u?c:t<a?c+(Rn-c)*Cn((a-u-t)/sr(.4,a-u-2.1)):c*(1-Cn((t-a-u)/or(3.1,sr(1.2,8-a-u))))},n=(l%q+q)%q,i=.16;if(n>q-i||n<i){let s=n<i?(n+i)/(2*i):(n-q+i)/(2*i);return F(e(q-.03),e(.02),Cn(s))}return e(n)}function*lr(){let l=new dt("w2",2048,14),t=ct(23),e=new X(l,{name:"s"}),n={g:e},i=8.4,s=x=>1+.035*Y(x*3+1)+.025*Y(x*5+2)+.012*Y(x*11);e.surf("hill",150,46,(x,y)=>{let A=x*q,R=y*i*F(1,s(A),y),C=y>.97?0:B(Y(A)*R*.9+9,1,et(A)*R*.9+9,4)*.05,L=y<.001?Rn:ar(A,R);return[Y(A)*R,L*(1-Cn((y-.9)/.1))+C,et(A)*R]},34,11,"#4fb56a",null,{m:"matte",c2:"#a6e07e",d:.8,flip:1}),yield;let r=(x,y,A,R,C,L,U,D)=>e.surf("h2"+x,110,5,(N,G)=>{let j=N*q,At=F(R,C,G)*s(j)*i,vt=G>.02&&G<.98?D:0;return[Y(j)*At+B(Y(j)*5,G*4+x,et(j)*5,2)*vt,F(y,A,G)+B(Y(j)*4,G*3,et(j)*4+x,5)*vt*.7,et(j)*At+B(Y(j)*5+7,G*4+x,et(j)*5,8)*vt]},30,A-y,L,null,{m:"matte",c2:U,d:.5});r(1,-.5,0,.985,1,"#3f9a58","#5cc173",0),r(2,-1.5,-.5,.9,.985,"#a8703f","#c98f55",.16),r(3,-2.6,-1.5,.72,.9,"#8a5836","#a8703f",.3),e.surf("h2bot",100,10,(x,y)=>{let A=x*q,R=1-y,C=.72*i*s(A)*Math.pow(y,.6);return[Y(A)*C+B(Y(A)*3,y*4,et(A)*3,5)*.5*R,-2.6-Math.pow(R,1.2)*4.2+B(Y(A)*3+4,y*6,et(A)*3,3)*.8*R,et(A)*C+B(Y(A)*3,y*4+6,et(A)*3,9)*.5*R]},20,5,"#5f3f33",null,{m:"matte",c2:"#8a5836",d:.4});for(let x=0;x<120;x++){let y=x/120*q+t()*.04,A=i*s(y)*(.985+t()*.015),R=.13+t()*.13;e.ball(R,"#49b062",[Y(y)*A,-.12-t()*.1,et(y)*A],{s:[1.15,1.1+t()*1.3,1.15],n:9,v:7,c2:"#7fd173"})}yield,((x,y,A,R,C,L,U={})=>e.surf(x,170,2,(D,N)=>{let G=D*1,j=hi(G),At=Pt+(Ne-Pt)*G,vt=ue(G)+F(A,y,N);return[Y(At)*vt,j[1]+R+Y(N*Ot)*.015,et(At)*vt]},32,A-y,C,null,{m:"matte",c2:L,...U}))("road",-.52,.52,.045,"#f2ddb0","#fbeccb",{d:1.1});for(let x=0;x<118;x++){let y=(x+.5)/118,A=Pt+(Ne-Pt)*y;for(let R of[-.6,.6]){let C=ue(y)+R+(t()-.5)*.05;e.ball(.095+t()*.05,t()<.5?"#ffffff":"#e6e0d2",[Y(A)*C,is(y)+.04,et(A)*C],{s:[1.15,.75,1],r:[0,t()*3,0],n:9,v:6,half:1})}}yield;let c=(x,y)=>[Y(x)*y,ar(x,y),et(x)*y],u=(x,y,A=.95)=>{let R=zt(((x%q+q)%q-Pt)/(Ne-Pt));return ln(y-ue(R))>A&&!(((x%q+q)%q<.4||(x%q+q)%q>q-.45)&&ln(y-ue(0))<A+.35)},o=(x,y,A,R=1,C=0)=>{let L=hi(x),U=Pt+(Ne-Pt)*x,D=ue(x)+y;e.at([Y(U)*D,L[1],et(U)*D],U+C,R,A)},d=(x,y,A,R="#e9e3d4")=>{x.cyl(y,y*1.05,A,R,[0,-A/2+.03,0],{n:44,b:.06});for(let C=0;C<26;C++){let L=C/26*q;x.box(.3,.2,.16,C%2?"#d8d0bd":"#f3eee0",[Y(L)*y*1.02,-.12-C%3*.24*or(1,A),et(L)*y*1.02],{r:[0,L,0],b:.04})}};o(.028,0,x=>{for(let y of[-1,1])x.at([0,0,y*.98],0,1,A=>{A.slab(.42,1.9,.42,"#fff8e8",[0,0,0],{b:.05,m:"satin"}).slab(.52,.14,.52,"#ffd23e",[0,1.9,0],{b:.04}).ball(.17,"#ffd23e",[0,2.18,0],{m:"gold",n:20});for(let R=0;R<4;R++)A.box(.43,.11,.43,R%2?"#fff8e8":"#0fa36b",[0,.2+R*.11,0],{b:0})});x.box(.16,.5,2.4,"#0b7a50",[0,2.62,0],{b:.05,m:"satin"}).sign("gate",2.2,.42,[.084,2.62,0],[0,Ot/2,0]).sign("gate",2.2,.42,[-.084,2.62,0],[0,-Ot/2,0]),x.box(.08,.4,.08,"#0b7a50",[0,2.3,-.98],{b:0}).box(.08,.4,.08,"#0b7a50",[0,2.3,.98],{b:0}),x.at([.3,.75,-.98],[.95,0,0],1,y=>{for(let A=0;A<9;A++)y.box(.085,.085,.24,A%2?"#ffffff":"#ff4a3a",[0,0,.1+A*.24],{b:0})}),x.slab(.22,.85,.22,"#ff4a3a",[.3,0,-.98],{b:.03})},1,0),e.at([...c(-.62,6.9)],-.35,1,x=>{d(x,1.2,.3,"#d8d0bd"),x.slab(1.25,1.5,1.15,"#fff1d3",[0,.02,0],{b:.05}).box(1,.62,.06,"#ffffff",[0,1.02,.56],{b:0}).plate(.92,.54,"#7fd0ff",[0,1.02,.6],{m:"wet",c2:"#d5f1ff"}).box(.06,.62,.9,"#ffffff",[.61,1.02,0],{b:0}).plate(.8,.54,"#7fd0ff",[.65,1.02,0],{r:[0,Ot/2,0],m:"wet",c2:"#d5f1ff"}).box(1.65,.14,1.55,"#ff7a59",[0,1.58,0],{b:.05}).box(1.35,.12,1.25,"#f2664a",[0,1.7,0],{b:.05});for(let y=0;y<7;y++)x.blob(.22+t()*.1,["#ff9fc0","#ffffff","#7fcf6a"][y%3],[(t()-.5)*1.2,1.78,(t()-.5)*1],{s:[.8,.5,.8],leaf:12,ls:.5,n:9,v:6,sd:y});x.cyl(.02,.02,.8,"#39414f",[.45,2.1,-.3],{n:6,b:0}).ball(.08,"#ff4a3a",[.45,2.5,-.3],{m:"glow",e:5,n:10,v:7})});for(let x=0;x<15;x++)t();e.at(c(-.42,7.5),.1,1,x=>{for(let y=0;y<9;y++)x.at([-1.1+y*.27,0,(y%3-1)*.2],y,1,A=>ee(A,["#ffffff","#ffd23e","#ff8fb0"][y%3],.26+y%4*.05,y*1.3))}),yield,o(.2,1.75,x=>{d(x,1.15,1.1);let y=.03;[["#ff6b5a",1.5,.3,.1],["#3f8cff",1.38,.26,-.2],["#ffc53d",1.28,.3,.25],["#8a6be0",1.14,.22,-.05]].forEach(([A,R,C,L])=>{x.at([0,y+C/2,0],L,1,U=>U.box(R,.035,R*.74,A,[0,C/2-.017,0],{b:.012,m:"satin"}).box(R,.035,R*.74,A,[0,-C/2+.017,0],{b:.012,m:"satin"}).box(.05,C,R*.74,A,[-R/2+.02,0,0],{b:.018,m:"satin"}).box(R-.1,C-.07,R*.74-.08,"#fff6e0",[.02,0,0],{b:0})),y+=C}),x.at([.03,y+.13,0],[.1,.5,.12],1,A=>A.lathe("gcap",[[.3,-.14],[.33,-.14],[.33,.12],[0,.12]],"#232a4d",[0,0,0],{n:28}).box(1,.05,1,"#232a4d",[0,.14,0],{b:.015}).cyl(.04,.04,.04,"#ffc53d",[0,.18,0],{n:10,m:"gold"}).tube("tassel",[[0,.19,0],[.25,.19,.1],[.5,.17,.2],[.53,.02,.22],[.54,-.2,.22]],.018,"#ffc53d",null,{n:6}).cyl(.03,.05,.16,"#ffc53d",[.54,-.27,.22],{n:8,b:0}))},.95,0),o(.385,1.95,x=>{d(x,1.55,2.2),Kt(x,1.7,3.5,1.5,"#e9f3ff",[-.35,.03,-.3],{roof:"#8fd3ff",trim:"#ffffff",tank:0,hut:0,ant:1,floors:5,base:.55,nx:3,nz:2,g:["#1f63d8","#8cc8ff"],ac:0,fl:0,more:y=>{y.box(.62,.5,.08,"#2f5fd0",[0,.27,.75],{b:.02}).plate(.5,.4,"#ffe9b4",[0,.25,.8],{m:"glow",e:1.5})}}),x.at([.95,.42,.75],.3,1.6,y=>y.box(.62,.46,.2,"#a86a3a",[0,0,0],{b:.06,m:"satin"}).box(.64,.08,.21,"#7f4d28",[0,.06,0],{b:.02}).box(.1,.11,.04,"#ffd23e",[0,.05,.105],{m:"gold",b:.02}).tube("bagh2",rr(8,A=>[-.13+A*.26,.22+Y(A*Ot)*.13,0]),.026,"#6b4426",null,{n:8}))},.95,0),yield,o(.6,1.85,x=>{d(x,1.5,3.1),x.slab(1.7,1.25,1.4,"#fff4e0",[-.1,.03,-.15],{b:.05}),x.at([-.1,1.28,-.15],0,1,y=>{y.poly("gable",[[-.85,0],[.85,0],[0,.78]],1.36,"#fff4e0",[0,0,0],{both:1});for(let A of[-1,1])for(let R=0;R<5;R++)y.box(1.34/5+.03,.06,1.68,R%2?"#ff7a59":"#f2664a",[A*(.12+R*.215),.74-R*.196,0],{r:[0,0,A*-.74],b:.015});y.slab(.24,.62,.24,"#c77b5a",[.45,.35,-.35],{b:.02}).box(.3,.07,.3,"#ffffff",[.45,1,-.35],{b:.02})}),x.box(.44,.82,.06,"#3f8cff",[-.45,.46,.56],{b:.02,m:"satin"}).ball(.03,"#ffd23e",[-.3,.45,.61],{m:"gold",n:8,v:6}),ot(x,.5,.46,[.3,.72,.57],0,{g:"#ffd98a",g2:"#fff0bd",y:0,sill:1,box:"#d9774a"}),ot(x,.3,.3,[-.1,1.62,.55],0,{g:"#ffd98a",g2:"#fff0bd"}),x.box(.5,.05,.4,"#c77b5a",[-.45,.06,.75],{b:.02});for(let[y,A,R,C,L]of[[.95,.22,.55,.4,.2],[.62,.17,.95,.3,-.3],[.98,.55,.52,.27,.5]])x.at([y,A+.02,R],L,1,U=>U.box(C,C*.82,C,"#d9a566",[0,0,0],{b:.015,m:"matte"}).box(.07,C*.83,C+.01,"#f2e2b8",[0,0,0],{b:0}));x.at([-1.05,.55,.7],[0,.2,0],1,y=>y.cyl(.025,.025,.55,"#7b5335",[0,-.26,0],{n:6,b:0}).box(.3,.2,.34,"#ff4a3a",[0,.08,0],{b:.08,m:"satin"}))},.95,0),yield,e.at([0,Rn,-.25],0,1,x=>{x.cyl(1.72,1.8,.16,"#ffffff",[0,.06,0],{n:60,b:.05,m:"satin"}).cyl(1.45,1.5,.1,"#ffe3ea",[0,.17,0],{n:56,b:.03}).box(.72,.02,1.75,"#ff8fa8",[0,.225,.8],{b:0});let y=rr(40,R=>{let C=-.06+R*(Ot+.12);return[et(C)*1.12,1.35+Y(C)*1.02,-.62]});x.tube("arch",y,.1,"#f6d9a0",null,{n:14,m:"satin"});for(let R of[-1,1])x.cyl(.1,.1,1.3,"#f6d9a0",[R*1.12,.85,-.62],{n:14,b:0,m:"satin"}).cyl(.17,.19,.14,"#ffffff",[R*1.12,.28,-.62],{n:18});let A=["#ff9db4","#ffffff","#ff6f91","#ffd1dc","#ffcf6b"];for(let R=0;R<40;R++){let C=R/39,L=-.35+C*(Ot+.7),U=.1+t()*.07,D=1.35+Y(L)*1.02;x.ball(U,A[t()*5|0],[et(L)*1.14+(t()-.5)*.14,D+(t()-.5)*.1,-.62+(t()-.5)*.16+.05],{n:11,v:8,m:"satin"}),R%2&&x.ball(.08,"#6fc97a",[et(L)*1.18+(t()-.5)*.3,D+(t()-.5)*.2,-.6+(t()-.5)*.24],{n:8,v:6,s:[1.4,.6,1]})}x.lathe("bell",[[0,0],[.2,0],[.19,.04],[.13,.12],[.11,.24],[.06,.3],[0,.31]],"#ffc22e",[0,1.98,-.6],{n:28,m:"gold"}).ball(.05,"#ffc22e",[0,1.97,-.6],{m:"gold",n:12});for(let R of[-1,1])for(let C=0;C<2;C++)x.at([R*(1.28-C*.1),.22,.35+C*.62],0,.8,L=>{L.cyl(.13,.1,.34,"#ffffff",[0,.17,0],{n:16,m:"satin"});for(let U=0;U<7;U++){let D=U/7*q;L.ball(.1,A[U%5],[Y(D)*.11,.42+U%2*.06,et(D)*.11],{n:9,v:7,m:"satin"})}L.ball(.12,A[1],[0,.5,0],{n:10,v:8})})}),yield,[[.2,"복학","m1"],[.385,"취업","m2"],[.6,"독립","m3"]].forEach(([x,y,A],R)=>o(x-.035,.92,C=>{C.cyl(.045,.055,1.35,"#8a5a36",[0,.66,0],{n:9,b:0}).box(1.05,.42,.09,"#ffffff",[0,1.12,.03],{b:.05}).box(1.13,.5,.06,"#0fa36b",[0,1.12,0],{b:.06}).sign(A,.96,.36,[0,1.12,.079])},1,Ot+.55)),e.at([...c(-1.25,6.55).map((x,y)=>y===1?.02:x)],-.95,1,x=>{x.at([0,0,0],0,1,y=>{y.cyl(1.36,1.42,.14,"#ffffff",[0,.05,0],{n:52,b:.05,m:"satin"});let A=(R,C,L,U)=>y.cyl(.3,.3,.1,"#ffc22e",[R+(t()-.5)*.035,.19+C,L+(t()-.5)*.035],{n:16,b:.02,m:"gold",r:[0,U,0],d:.8});for(let R=0;R<9;R++)for(let C=0;C<15;C++)A((R%3-1)*.66,C*.1,((R/3|0)-1)*.66,C)}),x.at([2.12,0,.55],0,1,y=>y.cyl(.52,.56,.14,"#ffffff",[0,.05,0],{n:36,b:.05,m:"satin"}).cyl(.2,.26,.5,"#fff7e4",[0,.37,0],{n:30,b:.03,m:"satin"}).cyl(.3,.3,.1,"#ffc22e",[0,.92,0],{n:36,b:.018,m:"gold",r:[Ot/2,0,.12]})),x.at([0,0,1.55],[-.35,0,0],1,y=>y.box(1.75,.5,.08,"#0fa36b",[0,.42,0],{b:.04}).box(.08,.3,.06,"#0b7a50",[-.6,.12,0],{b:.01}).box(.08,.3,.06,"#0b7a50",[.6,.12,0],{b:.01}).sign("plan",1.66,.42,[0,.42,.044])),x.at([2.12,0,1.3],[-.35,0,0],1,y=>y.box(1.28,.5,.08,"#ff5a4a",[0,.42,0],{b:.04}).box(.08,.3,.06,"#c9382a",[-.42,.12,0],{b:.01}).box(.08,.3,.06,"#c9382a",[.42,.12,0],{b:.01}).sign("habit",1.2,.42,[0,.42,.044]))}),yield;let p=["#ff9fc0","#ffb7d0","#ffd8e6"],h=["#2fa35c","#49b96a","#9be07c"],f=[],m=(x,y)=>f.every(A=>Math.hypot(A[0]-x[0],A[2]-x[2])>y)&&!(ln(x[0])<1.9&&ln(x[2]+.25)<1.9),g=[[-.62,6.9,1.5],[-.42,7.5,1.1],[.33,7.45,.8],[-1.25,6.2,2.7]].map(([x,y,A])=>[...c(x,y),A]).concat([[.2,1.75,1.35],[.385,1.95,1.75],[.6,1.85,1.7]].map(([x,y,A])=>{let R=Pt+(Ne-Pt)*x,C=ue(x)+y;return[Y(R)*C,0,et(R)*C,A]})),_=x=>g.every(y=>Math.hypot(y[0]-x[0],y[2]-x[2])>y[3]),M=0;for(let x=0;x<900&&M<26;x++){let y=t()*q,A=2.6+t()*5.3,R=c(y,A),C=ln(y>Ot?y-q:y);!u(y,A,1.15)||!m(R,1.05)||!_(R)||C<.95&&A>5.6||C<.5&&A<4.6||y>4.7&&y<5.8&&A>4.9||(f.push(R),M++,e.at([R[0],R[1]-.05,R[2]],t()*6,.62+t()*.4,L=>M%3===0?ii(L,t):Jt(L,M%3===1?p:h,t,26)),M%10===0&&(yield))}for(let x=0,y=0;x<900&&y<70;x++){let A=t()*q,R=2.4+t()*5.6,C=c(A,R);!u(A,R,.8)||!m(C,.5)||!_(C)||(y++,e.at(C,t()*6,1,L=>y%7===0?Js(L,.2+t()*.2,"#c9c2b4",t):y%3?ee(L,["#ffffff","#ffd23e","#ff8fb0","#b69cff"][t()*4|0],.2+t()*.14,t()*6):fe(L,t)))}yield;let b=(x,y,A,R={})=>{let C=n[x]=new X(l,{name:x,bakeAt:y,d:2.2,...R});return A(C),C},S=(x,y,A,R)=>b(x,[0,0,0],A,{solo:x,floor:y,...R}),E=.52,v={solo:"turtle",floor:"#f2ddb0",d:1.9};b("tbody",[0,0,0],x=>x.at([0,0,0],0,E,ti),v),b("thead",[0,.47*E,1.02*E],x=>x.at([0,0,0],0,E,ei),v),[[-.72,.7],[.72,.7],[-.72,-.72],[.72,-.72]].forEach(([x,y],A)=>b("leg"+A,[x*E,.42*E,y*E],R=>R.at([0,0,0],0,E,C=>ni(C,x,y)),v)),b("bride",[.52,Rn+.22,-.3],x=>x.at([0,0,0],-.35,.78,js)),S("heart",null,x=>x.at([0,0,0],0,.5,Zs)),S("coin",null,x=>nn(x)),S("fly",null,x=>{for(let y of[-1,1])x.surf("wing"+y,8,5,(A,R)=>{let C=A*Ot,L=R*(.5+.35*Y(C*2+.6));return[y*Y(C)*L,0,et(C)*L]},.6,.6,"#ffcf4a",null,{two:1,th:.01,m:"matte"});x.cap(.035,.4,"#4a3525",[0,0,0],{r:[Ot/2,0,0],n:8})});let w=hi(.03),T=hi(.955);return{stage:l,kits:n,light:{sun:[6,10,7],sunC:"#fff2d8",sunW:2.6,ang:.16,top:"#eefcff",low:"#bfeecb",skyW:.62},looks:{over:{eye:[7,12,23],at:[0,1,0],fov:36,w:960,h:720},gate:{eye:[2.6,2.1,12.2],at:[-.9,1.9,5],fov:40,w:600,h:760},coins:{eye:[-9.6,3.2,10],at:[-4.6,1.2,3.4],fov:40,w:600,h:700},top:{eye:[2,6.6,7],at:[0,5.3,-.3],fov:38,w:640,h:640}}}}var Z=Math.PI,J=Z*2,{sin:V,cos:$,abs:de,min:Hc,max:Gc}=Math,fi=Ft,ne=1.5;function*cr(){let l=new dt("w3",2048,14),t=ct(31),e=new X(l,{name:"s"}),n={g:e},i="#2a2f8f",s="#3a41b4",r="#fff3dc",a="#ffc22e",c="#d8213c",u=(v,w,T,x)=>fi(x,y=>{let A=F(w,T,y);return[V(A)*v,0,$(A)*v]}),o=v=>1+.03*V(v*3+2)+.02*V(v*7);e.lathe("st0",[[0,-.02],[8.2,-.02],[8.3,-.06],[8.3,-.36],[8.2,-.42],[8,-.44]],"#1f2370",[0,0,0],{n:96,m:"satin",d:.7});let d=(v,w,T,x,y,A,R,C)=>e.surf("h3"+v,110,5,(L,U)=>{let D=L*J,N=F(x,y,U)*8.1*o(D),G=U>.02&&U<.98?C:0;return[V(D)*N+B(V(D)*5,U*4+v,$(D)*5,2)*G,F(w,T,U)+B(V(D)*4,U*3,$(D)*4+v,5)*G*.7,$(D)*N+B(V(D)*5+7,U*4+v,$(D)*5,8)*G]},30,T-w,A,null,{m:"clay",c2:R,d:.45});d(1,-1.7,-.4,.86,.99,"#3b2f8a","#5544b0",.22),d(2,-3,-1.7,.62,.86,"#2b246c","#3b2f8a",.4),e.surf("h3cap",90,2,(v,w)=>{let T=v*J,x=(.5+.49*w)*8.1*o(T);return[V(T)*x,-.4,$(T)*x]},20,4,"#5544b0",null,{m:"clay",d:.3,flip:1}),e.surf("h3bot",90,10,(v,w)=>{let T=v*J,x=1-w,y=.62*8.1*o(T)*Math.pow(w,.6);return[V(T)*y+B(V(T)*3,w*4,$(T)*3,5)*.6*x,-3-Math.pow(x,1.2)*4.4+B(V(T)*3+4,w*6,$(T)*3,3)*.9*x,$(T)*y+B(V(T)*3,w*4+6,$(T)*3,9)*.6*x]},20,5,"#1b1748",null,{m:"clay",c2:"#2b246c",d:.35});for(let v=0;v<26;v++){let w=v/26*J+t()*.2,T=-.9-t()*1.6,x=F(7.7,5.6,(-T-.7)/1.9);e.at([V(w)*x,T,$(w)*x],[Z/2+(t()-.5)*.9,0,0],1,A=>0);let y=.16+t()*.28;e.lathe("gem",[[0,0],[.5,.25],[.42,1.2],[0,1.75]],v%3?a:"#ff5d73",[V(w)*x,T,$(w)*x],{n:6,s:y,m:v%3?"gold":"wet",r:[1.15*$(w),t()*3,-1.15*V(w)]})}yield,e.cyl(7.75,7.75,.5,r,[0,.23,0],{n:96,b:.05,m:"satin",d:.25});for(let v=0;v<3;v++){let w=5.45+v*.74,T=w+.7,x=44;for(let y=0;y<x;y++){let A=y/x*J+.004,R=(y+1)/x*J-.004;e.surf(`ck${v}`,2,1,(C,L)=>{let U=F(.004,J/x-.004,C),D=F(T,w,L);return[V(U)*D,0,$(U)*D]},.8,.7,(y+v)%2?i:"#fffaf0",[0,.487,0],{r:[0,A,0],m:"shiny"})}}e.tor(7.75,.07,a,[0,.44,0],{r:[Z/2,0,0],n:110,k:8,m:"gold"}).tor(7.8,.05,a,[0,.06,0],{r:[Z/2,0,0],n:110,k:7,m:"gold"});for(let v=0;v<48;v++){let w=v/48*J;de((w+Z)%J-Z)>.26&&e.ball(.075,"#fff0b8",[V(w)*7.78,.25,$(w)*7.78],{m:"glow",e:6,n:10,v:7})}e.cyl(5.2,5.3,.5,s,[0,.72,0],{n:90,b:.06,m:"satin",d:.8}).tor(5.22,.06,a,[0,.93,0],{r:[Z/2,0,0],n:100,k:8,m:"gold"}).tor(5.32,.05,a,[0,.52,0],{r:[Z/2,0,0],n:100,k:7,m:"gold"}),e.cyl(3.35,3.45,.54,"#1d8f63",[0,ne-.27,0],{n:80,b:.05,m:"satin"}).tor(3.38,.085,a,[0,ne-.04,0],{r:[Z/2,0,0],n:90,k:10,m:"gold"}).tor(3.46,.06,a,[0,.99,0],{r:[Z/2,0,0],n:90,k:8,m:"gold"});for(let v of[.95,1.75,2.55])e.tor(v,.022,"#a9ffd6",[0,ne+.004,0],{r:[Z/2,0,0],n:70,k:5,m:"glow",e:1.4});for(let v of[0,Z/2])e.box(6.2,.02,.03,"#a9ffd6",[0,ne+.002,0],{r:[0,v,0],b:0,m:"glow",e:1.4});for(let v=0;v<48;v++){let w=v/48*J;e.box(.025,.02,v%4?.1:.22,"#a9ffd6",[V(w)*3.12,ne+.002,$(w)*3.12],{r:[0,w,0],b:0,m:"glow",e:1.4})}for(let v=0;v<40;v++){let w=v/40*J;e.at([V(w)*3.42,ne-.28,$(w)*3.42],w,1,T=>T.ball(.09,v%2?"#ff4d63":"#5fb0ff",[0,0,0],{m:"wet",s:[1,1.2,.6],n:12,v:8}))}yield;for(let v=0;v<6;v++){let w=7.95-v*.47,T=.04+v*.165;v<3&&e.slab(2.9,.17*(v+1),.55,r,[0,0,w],{b:.03,m:"satin"})}for(let v=0;v<3;v++)e.slab(2.9,.5+.165*(v+1),.5,r,[0,0,5.95-v*.3],{b:.03,m:"satin"});for(let v=0;v<3;v++)e.slab(2.5,.97+.175*(v+1),.5,r,[0,0,4.15-v*.3],{b:.03,m:"satin"});let p=[[8.24,0],[8.24,.2],[7.75,.2],[7.75,.37],[7.28,.37],[7.28,.53],[6.24,.53],[6.24,.69],[5.94,.69],[5.94,.85],[5.64,.85],[5.64,1.02],[4.44,1.02],[4.44,1.17],[4.14,1.17],[4.14,1.34],[3.84,1.34],[3.84,1.53],[3,1.53]],h=[0];for(let v=1;v<p.length;v++)h.push(h[v-1]+Math.hypot(p[v][0]-p[v-1][0],p[v][1]-p[v-1][1]));for(let v=0;v<p.length-1;v++){let[w,T]=p[v],[x,y]=p[v+1],A=de(x-w)>de(y-T);if(A?e.box(1.55,.03,de(x-w)+.03,c,[0,T+.005,(w+x)/2],{b:0,m:"matte"}):e.box(1.55,de(y-T),.03,c,[0,(T+y)/2,w+.01],{b:0,m:"matte"}),A)for(let R of[-1,1])e.box(.09,.034,de(x-w)+.034,a,[R*.72,T+.007,(w+x)/2],{b:0,m:"gold"})}for(let v of[-1,1]){let w=[[1.5,7.55,.37],[1.5,6.6,.5],[1.85,5,.97]];w.forEach(([T,x,y])=>e.at([v*(T+.22),y,x],0,1,A=>A.lathe("post",[[0,0],[.17,0],[.18,.03],[.06,.08],[.04,.14],[.04,.72],[.07,.76],[.07,.8],[0,.8]],a,[0,0,0],{n:20,m:"gold"}).ball(.085,a,[0,.87,0],{m:"gold",n:16})));for(let T=0;T<2;T++){let x=w[T],y=w[T+1];e.tube(`rope${v}${T}`,fi(14,A=>[v*(F(x[0],y[0],A)+.22),F(x[2],y[2],A)+.72-V(A*Z)*.24,F(x[1],y[1],A)]),.05,c,null,{n:9,m:"satin"})}}yield;let f=v=>e.at([V(v)*6.75,.48,$(v)*6.75],v,1,w=>{w.slab(.86,.2,.86,r,[0,0,0],{b:.04,m:"satin"}).lathe("colb",[[0,.2],[.4,.2],[.42,.26],[.36,.32],[.34,.36],[.38,.4],[.3,.46]],a,[0,0,0],{n:32,m:"gold"}),w.surf("flute",72,6,(T,x)=>{let y=T*J,A=(.275-x*.03)*(1-.06*Math.pow(de(V(y*6)),.7));return[V(y)*A,.44+x*4.7,$(y)*A]},1.8,4.7,r,null,{m:"satin"}),w.lathe("colt",[[.25,5.1],[.31,5.14],[.27,5.2],[.28,5.3],[.44,5.5],[.46,5.56],[0,5.56]],a,[0,0,0],{n:32,m:"gold"}).slab(.92,.14,.92,r,[0,5.56,0],{b:.03});for(let T of[-1,1])w.tor(.13,.045,a,[T*.33,5.42,.3],{m:"gold",n:20,k:7})});[1.75,2.2,2.65,J-2.65,J-2.2,J-1.75].forEach(f);let g=(v,w,T,x={})=>e.surf(v,150,16,(y,A)=>{let R=F(w,T,y),C=F(.5,6.1,A),L=1-A,U=x.tie?Math.exp(-(((A-.42)/.2)**2))*.6:0,D=R+(x.c-R)*U,N=7.05+V(y*Z*(x.n||26))*(.13+.05*L)*(1-U*.5)+V(y*9+1)*.06;return[V(D)*N,C,$(D)*N]},de(T-w)*7.4,5.6,"#a5122c",null,{two:1,th:.05,m:"satin",c2:"#d8213c",d:.7});g("cur1",1.78,2.62,{tie:1,c:1.82,n:24}),g("cur2",J-2.62,J-1.78,{tie:1,c:J-1.82,n:24});for(let v of[1.84,J-1.84])e.tor(.36,.06,a,[V(v)*7.02,2.85,$(v)*7.02],{r:[Z/2,0,0],m:"gold",n:28,k:9});let _=(v,w,T,x,y,A)=>{for(let[R,C]of[[1.68,2.72],[J-2.72,J-1.68]])e.surf(`bm${v}${R.toFixed(1)}`,40,4,(L,U)=>{let D=F(R,C,L),N=[[T+x,v],[T+x,v+w],[T-x,v+w],[T-x,v],[T+x,v]][Math.round(U*4)];return[V(D)*N[0],N[1],$(D)*N[0]]},7.4,2*(w+2*x),y,null,{m:A})};for(let[v,w]of[[1.66,2.74],[J-2.74,J-1.66]])for(let T=0;T<16;T++){let x=F(v,w,(T+.5)/16),y=(w-v)/16*6.75;e.at([V(x)*6.75,6.2,$(x)*6.75],x,1,A=>A.slab(y+.03,.42,.78,r,[0,0,0],{b:0,m:"satin"}).slab(y+.03,.14,.94,a,[0,.42,0],{b:0,m:"gold"}).slab(y+.03,.08,.86,a,[0,-.04,0],{b:0,m:"gold"}).ball(.11,T%2?"#ff4d63":"#5fb0ff",[0,.22,-.4],{m:"wet",n:12,v:8,s:[1,1,.5]}))}e.tube("swag",u(6.6,J-2.74,2.74,2).length?fi(60,v=>{let w=F(2.66,J-2.66,v);return[V(w)*6.75,6.4+V(v*Z)*1.05,$(w)*6.75]}):0,.1,a,null,{n:10,m:"gold"}),yield,e.at([0,8.35,-6.3],[.12,0,0],2.1,v=>{v.cyl(.9,.82,.34,a,[0,0,0],{n:60,b:.04,m:"gold"}).tor(.9,.06,"#ffe08a",[0,.16,0],{r:[Z/2,0,0],n:60,k:9,m:"gold"}).tor(.84,.06,"#ffe08a",[0,-.17,0],{r:[Z/2,0,0],n:60,k:9,m:"gold"});for(let w=0;w<8;w++){let T=w/8*J;v.at([V(T)*.88,.16,$(T)*.88],[0,T,0],1,x=>{x.at([0,0,0],[.2,0,0],1,y=>y.poly("spk",[[-.34,0],[.34,0],[.13,.34],[0,.86],[-.13,.34]],.07,a,[0,0,0],{both:1,m:"gold"}).ball(.1,"#ffe08a",[0,.92,0],{m:"gold",n:16}).ball(.075,w%2?"#ff2f4d":"#3f8cff",[0,.26,.05],{m:"wet",n:14,s:[1,1.2,.6]})),x.ball(.085,["#ff2f4d","#2ee68a","#3f8cff"][w%3],[0,-.16,0],{m:"wet",n:14,s:[1.1,1,.6]})})}v.ball(.8,c,[0,.06,0],{half:1,s:[1,.72,1],n:34,m:"matte"})}),yield;let M=(v,w,T,x,y)=>{for(let A=0;A<x;A++){let R=t(),C=Math.sqrt(t())*y,L=t()*J,U=(1-C/y)*y*.62*R;e.cyl(.2,.2,.055,A%4?a:"#ffd866",[v+V(L)*C,w+.04+U,T+$(L)*C],{n:12,b:.012,m:"gold",r:[(t()-.5)*.9,t()*3,(t()-.5)*.9],d:.5})}};for(let v of[-1,1])M(v*5.9,.48,2.6,70,1.15),M(v*4.25,.97,1.9,34,.7);e.at([-5.1,.48,3.9],.5,1,v=>{for(let w=0;w<3;w++)for(let T=0;T<3-w;T++)v.at([(T-(2-w)/2)*.44,.1+w*.2,0],0,1,x=>x.surf("ingot",4,3,(y,A)=>{let R=A>.99?0:A>.6?.15:.2,C=A>.99?0:A>.6?.34:.4,L=A>.6?.1:-.1,U=Math.round(y*4)%4,D=U===0||U===3?-R:R,N=U<2?C:-C;return[D,L,N]},2,.5,a,null,{m:"gold"}).box(.36,.18,.74,a,[0,0,0],{b:.035,m:"gold"}))}),e.at([5.2,.48,3.8],-.55,1.15,v=>{v.box(1.1,.5,.72,"#8a4a24",[0,.27,0],{b:.04,m:"satin"});for(let w of[-.45,0,.45])v.box(.1,.54,.76,a,[w,.27,0],{b:.02,m:"gold"});v.at([0,.52,-.34],[-1,0,0],1,w=>{w.surf("lidc",14,6,(T,x)=>{let y=T*Z;return[(x-.5)*1.1,V(y)*.3,.36-$(y)*.36]},1.1,1.1,"#8a4a24",null,{two:1,th:.04,m:"satin"});for(let T of[-.45,0,.45])w.tube("lidb"+T,fi(12,x=>{let y=x*Z;return[T,V(y)*.315,.36-$(y)*.37]}),.045,a,null,{n:7,m:"gold"})});for(let w=0;w<36;w++)v.cyl(.12,.12,.035,w%5?a:"#ff4d63",[(t()-.5)*.92,.5+t()*.16,(t()-.5)*.56],{n:11,b:0,m:"gold",r:[t()-.5,t()*3,t()-.5],d:.5})});for(let v of[-1,1])e.at([v*6.6,.48,4.6-1.5],v*-2.55+Z,1,w=>0);for(let v of[-1,1])e.at([v*3.55,.48,6.25],[0,v*-.42+Z,0],1.05,w=>{w.box(.5,.06,.34,"#151842",[0,.04,0],{b:.02}).box(.05,.42,.1,"#151842",[-.27,.25,0],{b:0}).box(.05,.42,.1,"#151842",[.27,.25,0],{b:0}),w.at([0,.4,0],[.62,0,0],1,T=>T.lathe("spot",[[0,-.26],[.16,-.26],[.2,-.2],[.22,.16],[.27,.2],[.27,.26],[.22,.24]],"#151842",[0,0,0],{n:28,m:"satin",r:[Z/2,0,0]}).cyl(.21,.21,.02,"#fff3c4",[0,0,.2],{r:[Z/2,0,0],n:24,m:"glow",e:9}))});for(let v of[-1,1])e.at([v*4.35,.97,-1],v*-.6,1,w=>{w.lathe("ped",[[0,0],[.52,0],[.54,.05],[.4,.14],[.36,.7],[.46,.82],[.46,.9],[0,.9]],r,[0,0,0],{n:36,m:"satin"}).tor(.47,.03,a,[0,.86,0],{r:[Z/2,0,0],n:36,m:"gold"}),v<0?w.at([0,1.62,0],[0,0,-.5],1,T=>T.tor(.46,.075,a,[0,.2,0],{m:"gold",n:44,k:12}).cyl(.44,.44,.05,"#bfe6ff",[0,.2,0],{r:[Z/2,0,0],n:36,m:"wet"}).cyl(.07,.085,.62,"#7f3f1e",[0,-.58,0],{n:16,m:"satin"}).cyl(.09,.09,.1,a,[0,-.3,0],{n:16,m:"gold"}).ball(.09,a,[0,-.9,0],{m:"gold",n:14})):w.at([0,.9,0],0,1.05,T=>{T.box(.72,.5,.42,"#ffb347",[0,.34,0],{b:.2,m:"gold"}),T.ball(.42,a,[0,.72,0],{m:"gold",s:[1.15,.72,1.05]}).tor(.4,.06,"#ffe08a",[0,.56,0],{r:[Z/2,0,0],m:"gold",n:36,s:[1.18,1.05,1]}).tor(.41,.075,"#c98a1a",[0,.45,0],{r:[Z/2,0,0],m:"gold",n:36,s:[1.18,1.05,1]})})});yield,e.lamp([0,5.6,5.2],"#fff0cc",640,.7).lamp([-3.3,1.6,5.2],"#ff9a5c",60,.3).lamp([3.3,1.6,5.2],"#ffcf8a",60,.3).lamp([0,4.5,-4.8],"#ff7a8c",90,.5).lamp([-7,5,-1],"#8a7cff",190,.6).lamp([7,5,-1],"#8a7cff",190,.6);for(let v of[-1,1])e.lamp([v*5.6,3.4,-4.2],"#ffb46a",60,.3);new X(l,{name:"ghost",ghost:1,d:.02}).ball(1.35,"#c98a4a",[0,ne+1.9,-.1],{s:[1,1.15,.7],n:16,v:10}).cap(.3,.6,"#c98a4a",[-.5,ne+.5,0]).cap(.3,.6,"#c98a4a",[.5,ne+.5,0]);let S=(v,w,T,x={})=>{let y=n[v]=new X(l,{name:v,solo:v,floor:w,d:2,...x});T(y)},E=(v,w)=>T=>T.box(.62,1,.62,v,[0,.5,0],{b:.07,m:"wet",c2:w}).cyl(.055,.055,.5,r,[0,1.2,0],{n:12,b:.02,m:"satin"}).cyl(.055,.055,.3,r,[0,-.1,0],{n:12,b:.02,m:"satin"});return S("up",null,E("#ff2f45","#ff6a5c")),S("down",null,E("#1f5bff","#5a9bff")),S("coin",null,nn),S("star",null,v=>ai(v)),{stage:l,kits:n,light:{sun:[-5,9,8],sunC:"#c9ccff",sunW:.55,ang:.3,top:"#6a6cff",low:"#2a1f66",skyW:.55,lampW:1},looks:{over:{eye:[6,9.5,22],at:[0,2.6,0],fov:36,w:900,h:720},front:{eye:[1.5,3.2,14.5],at:[0,3.9,0],fov:40,w:600,h:800}}}}var St=Math.PI,Fe=St*2,{sin:bt,cos:me,abs:yt,min:Zc,max:ss}=Math,Pn=Ft,fc=[["#f0867d","#f8a8a0"],["#66bdb8","#8fd8d3"],["#a48ad4","#c3adea"],["#f09a4a","#fbbb78"]],uc=["#fff4e0","#fde7e4","#eaf4fb","#fff9d9"],Oe="#7a4a2c";function pe(l,t,e,n,i=1,s={}){let[r,a]=fc[t%4],c=uc[(t+1)%4],u=i===2?2.15:1.25,o=1.7,d=1.5;l.at(e,n,1,h=>{h.slab(o+.14,.12,d+.14,"#d9c7a8",[0,0,0],{b:.03}).slab(o,u,d,c,[0,.04,0],{b:.045}),h.at([0,u+.03,0],0,1,m=>{m.poly("gb4",[[-d/2,0],[d/2,0],[0,.74]],o-.02,c,[0,0,0],{both:1,r:[0,St/2,0]});for(let g of[-1,1])for(let _=0;_<6;_++)m.box(o+.34,.075,.22,_%2?r:a,[0,.75-_*.148,g*(.1+_*.158)],{r:[g*.755,0,0],b:.022,m:"clay"});m.cyl(.075,.075,o+.36,r,[0,.83,0],{r:[0,0,St/2],n:12,b:.02}),m.slab(.26,.55,.26,"#c77b5a",[.45,.42,-.28],{b:.02}).box(.33,.08,.33,"#fff4e0",[.45,.98,-.28],{b:.02})}),h.box(.42,.8,.07,Oe,[-.42,.47,d/2+.01],{b:.025}).box(.5,.88,.04,"#fffdf6",[-.42,.48,d/2],{b:.015}).ball(.032,"#ffd43b",[-.28,.46,d/2+.06],{n:8,v:6,m:"gold"}).box(.6,.07,.3,"#e3d3b4",[-.42,.08,d/2+.13],{b:.02});let f={g:"#8fd0ee",g2:"#d6f1fb",f:"#fffdf6"};ot(h,.52,.46,[.38,.78,d/2+.01],0,{...f,y:0,sill:1,box:"#9c6b45",fl:["#f49ab9","#ffffff","#ffd43b"]});for(let m of[-1,1])ot(h,.44,.44,[m*(o/2+.01),.78,0],m*St/2,{...f,y:0});if(ot(h,.26,.26,[p(n),u+.3,0],St/2,{...f}),i===2){for(let m of[-.4,.4])ot(h,.42,.44,[m,1.68,d/2+.01],0,{...f,y:0,sill:1});for(let m of[-1,1])ot(h,.44,.44,[m*(o/2+.01),1.68,0],m*St/2,{...f,y:0})}h.at([.95,0,d/2+.4],-.2,1,m=>m.cyl(.028,.034,.52,Oe,[0,.26,0],{n:7,b:0}).box(.24,.19,.32,"#e8564a",[0,.6,0],{b:.07,m:"satin"}).box(.03,.16,.05,"#ffd43b",[.13,.72,.08],{b:0}))});function p(){return o/2+.01}}function hr(l,t,e,n=1){l.at(t,e,n,i=>{i.surf("fishb",40,18,(s,r)=>{let a=s*Fe,c=(r-.5)*St,u=Math.pow(ss(0,me(c)),.72),o=bt(c)*.72,d=u*(.36-ss(0,o)*.16);return[o,me(a)*d*(1+.05*bt(a)),bt(a)*u*.23]},1.8,1.7,"#c97a30",null,{m:"satin",c2:"#f0b05e"}),i.poly("ftail",[[.5,.05],[.98,.38],[.9,.1],[.92,-.08],[1,-.34],[.52,-.07]],.2,"#dd9442",[0,0,0],{both:1,m:"satin"}).poly("ffin",[[-.2,.3],[.02,.53],[.3,.42],[.32,.2]],.14,"#dd9442",[0,0,0],{both:1,m:"satin"});for(let s of[-1,1]){i.ball(.055,"#4a2a14",[-.47,.09,s*.15],{n:12,v:8,m:"wet"}).tube("gill"+s,Pn(8,r=>{let a=(r-.5)*2;return[-.27+a*a*.08,a*.2,s*.222]}),.016,"#9d5a20",null,{n:6});for(let r=0;r<6;r++)i.tube(`sc${r}${s}`,Pn(6,a=>{let c=(a-.5)*2,u=-.08+r%3*.2;return[u+c*c*-.06,(r<3?.1:-.1)+c*.085,s*(.218-ss(0,u)*.12)]}),.012,"#9d5a20",null,{n:5})}i.tube("fmouth",Pn(6,s=>{let r=(s-.5)*2;return[-.7+r*r*.02,-.02+r*.06,0]}),.02,"#9d5a20",null,{n:5})})}function rs(l,t,e,n,i=1){let s=i===2?2.3:1.5,r=2,a=1.6,c=["#e8564a","#5b9bd5","#7cc576","#f6a55b"][t%4];l.at(e,n,1,u=>{u.slab(r+.12,.12,a+.12,"#d9b483",[0,0,0],{b:.03}).slab(r,s,a,"#ffe3b4",[0,.03,0],{b:.05,c2:"#ffeccb"}).box(r+.16,.16,a+.16,"#e8b47a",[0,s+.06,0],{b:.05}).box(r-.1,.04,a-.1,"#f4cf9e",[0,s+.14,0],{b:0}),u.box(1.22,.62,.05,Oe,[.24,.84,a/2+.005],{b:.02}).plate(1.12,.53,"#ffe9b0",[.24,.84,a/2+.035],{m:"glow",e:1.1}).box(1.36,.08,.34,"#c98a4a",[.24,.5,a/2+.15],{b:.02}).box(.42,.96,.06,Oe,[-.66,.52,a/2+.01],{b:.02}).plate(.28,.4,"#ffe9b0",[-.66,.72,a/2+.045],{m:"glow",e:1.1});for(let o=0;o<4;o++)hr(u,[-.14+o*.26,.62,a/2+.16],0,.15);if(ci(u,r+.12,[0,1.16,a/2+.01],0,c,"#fffdf6",{n:8,d:.56,h:.28}),i===2)for(let o of[-.45,.45])ot(u,.5,.44,[o,1.86,a/2+.01],0,{g:"#8fd0ee",g2:"#d6f1fb",f:"#fffdf6",y:0,sill:1});for(let o of[-1,1])ot(u,.5,.46,[o*(r/2+.01),.86,0],o*St/2,{g:"#8fd0ee",g2:"#d6f1fb",f:"#fffdf6",y:0});u.cyl(.05,.06,.3,Oe,[0,s+.28,0],{n:10,b:0}),hr(u,[0,s+.68,0],-.25,.95),u.at([1.22,0,a/2+.25],.3,1,o=>o.box(.34,.46,.04,Oe,[0,.26,.06],{r:[-.2,0,0],b:.01}).box(.34,.46,.04,Oe,[0,.26,-.06],{r:[.2,0,0],b:.01}).box(.27,.36,.02,"#5b4a40",[0,.265,.083],{r:[-.2,0,0],b:0}))})}function*fr(){let l=new dt("w4",2048,14),t=ct(47),e=new X(l,{name:"s"}),n={g:e};li(e,"t4",9.4,8,1.5,{top:"#a8db72",td:.9,curb:"#74b54a",layers:[[.8,.985,.97,"#a8683c","#c4854f",.012],[1.3,.93,.86,"#8a5230","#a8683c",.04]],rock:"#8a5230",rock2:"#5f3822",deep:6.2});for(let h=0;h<90;h++){let f=t()<.5?1:-1,m=t()<.55,g=m?(t()-.5)*16:f*9.36,_=m?f*7.96:(t()-.5)*13.4;e.ball(.12+t()*.12,"#74b54a",[g,-.3-t()*.1,_],{s:[1.15,1.05+t()*.7,1.15],n:8,v:6,c2:"#9bd268"})}yield;let i="#f1e2c2",s="#d9c49b";e.box(18.7,.05,1.7,i,[0,0,1.5],{b:0,m:"matte",d:1.1}).box(1.6,.05,15.9,i,[-2.55,.001,0],{b:0,m:"matte",d:1.1}).box(1.6,.05,9,i,[4.1,.002,-3.4],{b:0,m:"matte",d:1.1}).box(11.8,.05,1.4,i,[3.4,.0025,-3.55],{b:0,m:"matte"});for(let h=-9;h<9.2;h+=.75)yt(h+2.55)>.9&&!(h>3.2&&h<5)&&e.box(.36,.012,.07,"#ffffff",[h,.03,1.5],{b:0,no:"d"});for(let h=-7.6;h<7.8;h+=.75)yt(h-1.5)>.95&&e.box(.07,.012,.36,"#ffffff",[-2.55,.031,h],{b:0,no:"d"});for(let h=-7.4;h<.5;h+=.75)yt(h+3.55)>.8&&e.box(.07,.012,.36,"#ffffff",[4.1,.032,h],{b:0,no:"d"});for(let[h,f,m]of[[-1.2,1.5,0],[-3.9,1.5,0],[-2.55,.1,1],[-2.55,2.9,1],[2.75,1.5,0]])for(let g=0;g<4;g++)m?e.box(.24,.013,.62,"#ffffff",[h-.54+g*.36,.033,f],{b:0,no:"d"}):e.box(.62,.013,.24,"#ffffff",[h,.033,f-.54+g*.36],{b:0,no:"d"});for(let[h,f,m,g]of[[-5.9,1.5,6.9,0],[.75,1.5,4.9,0],[7.1,1.5,4.4,0]])for(let _ of[-1,1])e.box(m,.09,.1,s,[h,.03,f+_*.9],{b:.02});yield,e.surf("pond",60,6,(h,f)=>{let m=h*Fe,g=f*(1+.1*bt(m*3+1)+.06*bt(m*5));return[bt(m)*g*2,.02,me(m)*g*1.35]},6,1.6,"#5bb6e6",[-6.2,0,5.2],{m:"wet",c2:"#5bb6e6",flip:1});for(let h=0;h<34;h++){let f=h/34*Fe,m=1.05*(1+.1*bt(f*3+1)+.06*bt(f*5));e.blob(.17+t()*.08,["#d8d0c0","#efe8d8","#c4bba8"][h%3],[-6.2+bt(f)*m*2,.05,5.2+me(f)*m*1.35],{s:[1.1,.7,1],n:9,v:6,sd:h%5+1,amp:.3})}for(let[h,f]of[[-6.8,5.5],[-5.5,4.8],[-6.4,4.7],[-5.3,5.6]])e.cyl(.24,.24,.02,"#5cbf5a",[h,.045,f],{n:16,b:0}).ball(.07,"#ff9fc0",[h+.06,.09,f],{n:9,v:6,s:[1,.8,1]});pe(e,0,[-7.6,0,-.9],0,1),pe(e,1,[-5,0,-.9],0,2),pe(e,2,[-7.7,0,-4],0,2),pe(e,3,[-5.1,0,-4.2],0,1),pe(e,1,[-7.4,0,-6.6],0,1),pe(e,0,[-4.7,0,-6.7],0,2),yield,pe(e,1,[8.2,0,-5.9],0,2),pe(e,3,[6,0,-5.9],0,1),rs(e,0,[-.35,0,-1],0,2),rs(e,1,[1.95,0,-1],0,1),rs(e,2,[2,0,-5.9],0,1),yield,e.at([-.2,0,-5.8],0,1,h=>{h.slab(2.5,2.1,1.9,"#f27a6e",[0,.02,0],{b:.07,c2:"#ff958a"}).box(2.66,.16,2.06,"#fffdf6",[0,2.15,0],{b:.05}).slab(.8,3.3,.8,"#e8564a",[.95,.02,-.6],{b:.06}).box(.98,.14,.98,"#fffdf6",[.95,3.36,-.6],{b:.04}).ball(.2,"#ff3b30",[.95,3.56,-.6],{m:"glow",e:6,half:0,n:18});for(let f of[-.62,.5]){h.box(1,1.3,.06,"#fffdf6",[f,.68,.95],{b:.02});for(let m=0;m<5;m++)h.box(.88,.2,.05,m===3?"#bfe6f5":"#e9ecf2",[f,.18+m*.235,.975],{b:.012,m:m===3?"wet":"clay"})}h.box(1.5,.4,.08,"#fffdf6",[-.1,1.72,.96],{b:.03}).sign("fire",1.4,.34,[-.1,1.72,1.005])}),e.at([7.3,0,4.7],0,1,h=>{h.slab(2.4,1.75,1.8,"#ffffff",[0,.02,-.2],{b:.07}).box(2.54,.14,1.94,"#7cc8c4",[0,1.8,-.2],{b:.04}).slab(1.1,.7,1,"#ffffff",[0,1.84,-.3],{b:.05}).box(1.2,.1,1.1,"#7cc8c4",[0,2.57,-.3],{b:.03}).poly("crs",[[-.21,-.065],[-.065,-.065],[-.065,-.21],[.065,-.21],[.065,-.065],[.21,-.065],[.21,.065],[.065,.065],[.065,.21],[-.065,.21],[-.065,.065],[-.21,.065]],.06,"#ff7f9b",[0,2.2,.23]).box(.72,.95,.06,"#7cc8c4",[0,.5,.71],{b:.02}).plate(.56,.78,"#d6f1fb",[0,.48,.745],{m:"wet"}).box(1.1,.1,.5,"#7cc8c4",[0,1.08,.88],{b:.03}).box(1.2,.3,.06,"#7cc8c4",[0,1.42,.72],{b:.03}).sign("clinic",1.1,.25,[0,1.42,.755]);for(let f of[-.82,.82])ot(h,.42,.46,[f,.85,.71],0,{g:"#8fd0ee",g2:"#d6f1fb",f:"#eef3f6",y:0})}),e.at([6.7,0,-.9],0,1,h=>{h.slab(2.1,1.6,1.7,"#f2f5fb",[0,.02,-.2],{b:.06}).box(2.24,.2,1.84,"#3d5a99",[0,1.68,-.2],{b:.05}).slab(.9,.5,.9,"#3d5a99",[0,1.76,-.2],{b:.05}).ball(.16,"#4d8dff",[-.2,2.34,-.2],{m:"glow",e:6,n:16}).ball(.16,"#ff4b5c",[.2,2.34,-.2],{m:"glow",e:6,n:16}).box(.6,.9,.06,"#3d5a99",[-.45,.48,.66],{b:.02}).plate(.44,.72,"#bfe6f5",[-.45,.47,.695],{m:"wet"}).box(1.3,.3,.06,"#ffd43b",[0,1.28,.67],{b:.03}).sign("police",1.2,.25,[0,1.28,.705]),ot(h,.55,.46,[.5,.72,.66],0,{g:"#8fd0ee",g2:"#d6f1fb",f:"#ffffff",y:0})}),yield,e.at([3.15,0,5],-.32,1.12,h=>{h.slab(3,.3,2.3,"#d8d0c0",[0,0,0],{b:.06}).slab(2.4,1.35,1.7,"#fff4e0",[0,.28,-.1],{b:.03});for(let f of[-1.2,-.42,.42,1.2])for(let m of[.78,-.98])h.box(.17,1.42,.17,"#8a4f2a",[f,.98,m],{b:.025});for(let f of[.42,1.6])h.box(2.5,.13,.13,"#8a4f2a",[0,f,.79],{b:.02}).box(2.5,.13,.13,"#8a4f2a",[0,f,-.99],{b:.02});for(let f of[-1,1])h.box(.12,.13,1.7,"#8a4f2a",[f*1.2,1.6,-.1],{b:.02}).box(.12,.13,1.7,"#8a4f2a",[f*1.2,1,-.1],{b:.02});h.box(.76,1.1,.05,"#4a2a18",[0,1,.74],{b:0}),h.at([-.4,1,.82],[0,-1.15,0],1,f=>f.box(.4,1.08,.05,"#b8713c",[.2,0,0],{b:.015})),h.at([.4,1,.82],[0,1.15,0],1,f=>f.box(.4,1.08,.05,"#b8713c",[-.2,0,0],{b:.015})),h.surf("giwa",56,26,(f,m)=>{let g=(f-.5)*2,_=(.5-m)*2,M=Math.pow(yt(g),3)*.2+Math.pow(yt(_),4)*.1,b=.028*yt(bt(f*St*15));return[g*1.78,1.66+(1-Math.pow(yt(_),.82))*.95+M+b,-.1+_*1.42]},3.6,3.4,"#4c5a78",null,{two:1,th:.09,m:"satin",c2:"#6b7ba0"}),h.surf("ridge",24,8,(f,m)=>{let g=(f-.5)*2,_=m*Fe;return[g*1.82,2.66+Math.pow(yt(g),3)*.22+me(_)*.11,-.1+bt(_)*.1]},3.6,.7,"#3b4763",null,{m:"satin",flip:1});{let f=(m,g)=>[m*1.78,1.615+(1-Math.pow(yt(g),.82))*.95+Math.pow(yt(m),3)*.2+Math.pow(yt(g),4)*.1,-.1+g*1.42];for(let m of[-1,1])h.tube("eave"+m,Pn(28,g=>f(g*2-1,m)),.062,"#3b4763",null,{n:8,m:"satin"}).tube("verge"+m,Pn(24,g=>f(m,g*2-1)),.062,"#3b4763",null,{n:8,m:"satin"})}h.box(1,.4,.08,"#5b3a22",[0,1.86,.98],{b:.03}).sign("got",.9,.32,[0,1.86,1.022]);for(let f=0;f<64;f++){let m=t(),g=Math.sqrt(t())*.8,_=t()*Fe,M=(1-g/.8)*.55*m;h.cyl(.16,.16,.05,f%4?"#ffc22e":"#ffd866",[bt(_)*g*1.1,.34+M,1.02+yt(me(_))*g*.7-.25],{n:12,b:.012,m:"gold",r:[(t()-.5)*.9,t()*3,(t()-.5)*.9],d:.6})}}),e.cyl(1.75,1.75,.04,"#fbeccb",[.35,.01,5.1],{n:56,b:0,m:"matte"}).cyl(1.45,1.45,.045,"#f3d9a8",[.35,.012,5.1],{n:50,b:0,m:"matte"}).cyl(1.1,1.1,.05,"#fbeccb",[.35,.014,5.1],{n:44,b:0,m:"matte"});for(let h=0;h<22;h++){let f=h/22*Fe;e.box(.03,.012,.32,"#f3d9a8",[.35+bt(f)*1.6,.032,5.1+me(f)*1.6],{r:[0,f,0],b:0,no:"d"})}let r=["#f49ab9","#ffb7d0","#ffd6e4"],a=["#7cc576","#8fd284","#b6e69a"],c=[[-8.6,1,6.9,1],[-3.9,1,7,1],[-8.5,1,3.5,.9],[-4,0,4,.8],[-1.75,1,3.4,.72],[5.2,1,7.1,.95],[8.7,0,6.6,.95],[8.8,1,2.9,.9],[8.7,0,0,.8],[5.3,1,-7.4,.9],[-6.3,1,-2.3,.8],[-3.8,0,-2.6,.75],[-8.8,1,-2.6,.8],[-6.2,0,-7.6,.8],[-1.5,1,-7.5,.85],[3.2,0,-7.4,.85],[-8.7,0,-7.4,.75],[8.8,1,-7.4,.8],[.55,1,-4.3+1.6,.6],[8.75,1,-2.4,.85],[8.8,1,-.9,.75],[5,1,.1,.6]],u=0;for(let[h,f,m,g]of c)e.at([h,0,m],t()*6,g,_=>Jt(_,f?r:a,t,24)),++u%8===0&&(yield);for(let h=0;h<60;h++){let f=(t()-.5)*17.6,m=(t()-.5)*14.8;yt(m-1.5)<1.1||yt(f+2.55)<1.05||yt(f-4.1)<1&&m<1.2||yt(m+3.55)<.9&&f>-2.6||Math.hypot((f+6.2)/2.3,(m-5.2)/1.7)<1||Math.hypot(f-.35,m-5.1)<1.9||Math.hypot(f-3.2,m-5)<2||e.at([f,0,m],t()*6,1,g=>h%3?ee(g,["#ffffff","#ffd43b","#f49ab9"][h%3],.16+t()*.1,t()*6):fe(g,t,["#74b54a","#b6e69a"]))}for(let[h,f,m]of[[-1.55,.35,0],[2.95,.35,0],[-3.6,2.65,St],[5.4,2.65,St]])e.at([h,0,f],m,.95,g=>si(g,"#fff0c0","#4a3525",3));e.at([-4.6,0,6.6],St,.9,h=>Sn(h,"#c98a4a")),yield;let o=(h,f,m,g={})=>{let _=n[h]=new X(l,{name:h,solo:h,floor:f,d:2.3,...g});return m(_),_};((h,f,m,g={})=>{let _=n[h]=new X(l,{name:h,bakeAt:f,d:2.3,...g});m(_)})("sec",[.35,.04,5.2],h=>h.at([0,0,0],.06,1.05,f=>qt(f,"#ffffff","#f3e6d6",{wave:1,tie:"#3d6fb5"}))),o("cat1",i,h=>qt(h,"#f2a65a","#dd8a40",{stripe:1,tie:0,bag:0,shirt:"#7eb6e8"})),o("cat2",i,h=>qt(h,"#6d6a78","#55525f",{tie:"#e8564a"})),o("cat3",i,h=>qt(h,"#fff1dc","#d9975a",{patch:1,tie:0,bag:0,shirt:"#ffb3c4"})),o("mad",i,h=>{qt(h,"#f2a65a","#dd8a40",{stripe:1,angry:1,wave:1,tie:0,bag:0,shirt:"#e8564a"}),h.at([.52,.95,.12],[0,0,-.08],1,f=>f.cyl(.028,.028,.95,"#9c6b45",[0,.2,0],{n:8,b:0}).box(.86,.56,.05,"#fffdf6",[0,.84,0],{b:.03}).sign("picket",.78,.48,[0,.84,.028]))});let p=(h,f,m)=>g=>{g.box(.98,.82,1.5,h,[0,.74,-.3],{b:.09,m:"shiny"}).box(.96,.7,.72,h,[0,.66,.84],{b:.12,m:"shiny"}).box(.82,.34,.06,"#12304f",[0,.82,1.19],{b:.02,m:"wet"}).box(1,.1,2.3,f,[0,.42,.1],{b:.02}).box(.99,.1,1.52,f,[0,.7,-.3],{b:0});for(let _ of[-1,1]){g.box(.03,.28,.36,"#12304f",[_*.48,.84,.86],{b:.01,m:"wet"});for(let M of[-.72,.8])g.lathe("wheel",[[0,-.07],[.1,-.07],[.11,-.06],[.17,-.06],[.19,-.04],[.19,.04],[.17,.06],[.11,.06],[.1,.07],[0,.07]],"#2b2430",[_*.44,.25,M],{r:[0,0,St/2],n:20,m:"matte",s:1.25}).cyl(.11,.11,.19,"#e9ecf2",[_*.44,.25,M],{r:[0,0,St/2],n:12,m:"shiny"});g.box(.18,.12,.04,"#fff6d8",[_*.3,.5,1.21],{m:"glow",e:4,b:.015})}m(g)};o("truck",i,p("#e8564a","#fffdf6",h=>{h.box(.7,.12,.2,"#ff3b30",[0,1.09,.86],{m:"glow",e:6,b:.04});for(let f of[-1,1])h.box(.05,.05,1.9,"#e9ecf2",[f*.17,1.24,-.25],{r:[-.05,0,0],b:0});for(let f=0;f<8;f++)h.box(.34,.035,.035,"#e9ecf2",[0,1.2+f*.012,-1.05+f*.23],{b:0})})),o("amb",i,p("#ffffff","#7cc8c4",h=>{h.box(.6,.12,.2,"#ff4b5c",[0,1.09,.86],{m:"glow",e:6,b:.04});for(let f of[-1,1])h.box(.03,.34,.11,"#ff7f9b",[f*.5,.98,-.3],{b:0}).box(.03,.11,.34,"#ff7f9b",[f*.5,.98,-.3],{b:0})})),o("bus",i,h=>Mn(h,"#5bb98a",2)),o("coin",null,nn);for(let h=0;h<2;h++)o("flame"+h,null,f=>{for(let[m,g,_,M,b]of[[0,1,"#ff5a1f","#ffb02e",0],[-.26,.62,"#ff7a1f","#ffd23e",.08],[.27,.56,"#ff7a1f","#ffd23e",.06],[0,.55,"#ffd23e","#fff3c4",.2]])f.surf(`fl${h}${m}${g}`,20,14,(S,E)=>{let v=S*Fe,w=Math.pow(bt(Math.pow(E,.62)*St),.8)*.34*(1-E*.28);return[bt(v)*w+bt(E*5+h*2.4+m*9)*.13*E,E*1.35,me(v)*w*.8]},1,1,_,[m,0,b],{s:g,m:"glow",e:2.2,c2:M})});return{stage:l,kits:n,light:{sun:[6,11,8],sunC:"#fff0d4",sunW:2.55,ang:.16,top:"#e6f6ff",low:"#cfeec0",skyW:.62},looks:{over:{eye:[7,13,24],at:[0,.4,0],fov:36,w:960,h:720},front:{eye:[1,2,11.4],at:[.7,1.5,4],fov:42,w:600,h:760}}}}var _e=Math.PI,ge=_e*2,{sin:st,cos:It}=Math,dc=Ft;function*ur(){let l=new dt("w5",1024,14),t=ct(5),e=new X(l,{name:"s"}),n={g:e},i=5.4,s=o=>1+.04*st(o*3)+.03*st(o*5+1);e.surf("c5top",80,14,(o,d)=>{let p=o*ge,h=d*i*F(1,s(p),d);return[st(p)*h,B(st(p)*h+9,2,It(p)*h+9,4)*.07*(d<.95?1:0),It(p)*h]},24,5.4,"#4f9a63",null,{m:"matte",c2:"#4f9a63",flip:1});let r=(o,d,p,h,f,m,g,_)=>e.surf("h5"+o,80,5,(M,b)=>{let S=M*ge,E=F(h,f,b)*i*s(S),v=b>.02&&b<.98?_:0;return[st(S)*E+B(st(S)*5,b*4+o,It(S)*5,2)*v,F(d,p,b),It(S)*E+B(st(S)*5+7,b*4+o,It(S)*5,8)*v]},24,p-d,m,null,{m:"matte",c2:g,d:.5});r(1,-.35,0,.985,1,"#3f8455","#5bab6e",0),r(2,-1.4,-.35,.85,.985,"#6b4a3c","#8a6048",.2),e.surf("h5bot",70,9,(o,d)=>{let p=o*ge,h=1-d,f=.85*i*s(p)*Math.pow(d,.6);return[st(p)*f+B(st(p)*3,d*4,It(p)*3,5)*.5*h,-1.4-Math.pow(h,1.2)*3.2+B(st(p)*3+4,d*6,It(p)*3,3)*.6*h,It(p)*f]},16,4,"#3f2c33",null,{m:"matte",c2:"#6b4a3c",d:.4});for(let o=0;o<80;o++){let d=o/80*ge,p=i*s(d)*.99;e.ball(.12+t()*.1,"#4f9a63",[st(d)*p,-.13,It(d)*p],{s:[1.1,1.2+t(),1.1],n:8,v:6})}yield,e.at([0,0,1.5],0,1,o=>{o.cyl(.8,.85,.04,"#5a4438",[0,.02,0],{n:30,b:0,m:"matte"});for(let d=0;d<12;d++){let p=d/12*ge;o.blob(.17,["#b9b2ac","#9c958f","#cfc8c0"][d%3],[st(p)*.72,.1,It(p)*.72],{n:9,v:6,sd:d%4+1,amp:.3,s:[1.1,.8,1]})}for(let d=0;d<5;d++){let p=d/5*ge;o.cap(.075,.7,"#7b4f33",[st(p)*.22,.3,It(p)*.22],{r:[It(p)*-.72,0,st(p)*.72],n:10})}o.lamp([0,.95,0],"#ff9a45",330,.3).lamp([0,.5,0],"#ffb45e",90,.25)});for(let[o,d,p]of[[-2.7,.6,.9],[2.75,.7,-.9]])e.at([o,.24,d],p,1,h=>h.cap(.25,1.3,"#8a5a3a",[0,0,0],{r:[_e/2*0,0,_e/2],n:18}).cyl(.21,.21,.03,"#e0b98a",[.91,0,0],{r:[0,0,_e/2],n:16}));e.at([2.9,0,-2.3],-.5,1.15,o=>{for(let d of[-1,1])o.surf("tent"+d,8,8,(p,h)=>{let f=h*1.9;return[d*(1-h)*1.25+d*st(h*_e)*-.1,f,d*(p-.5)*-2.2]},2.2,2.2,d>0?"#ff7a59":"#ff9a6e",null,{two:1,th:.03,m:"matte"});o.poly("tback",[[-1.2,0],[1.2,0],[0,1.85]],.03,"#d95a40",[0,0,-1],{both:1,m:"matte"}).ball(.14,"#ffd98a",[0,1.1,.1],{m:"glow",e:9,n:14}).lamp([0,1,.2],"#ffcf80",40,.2).cyl(.03,.03,2,"#8a5a3a",[0,1,1.06],{n:8,b:0})}),[[-3.4,-2.6,1.1,1],[-1.6,-3.7,1.25,0],[.6,-4,1.15,1],[4.3,-.4,.8,0],[-4.5,-.3,.85,1]].forEach(([o,d,p,h])=>e.at([o,0,d],t()*6,p,f=>h?Jt(f,["#e58fb4","#f3aac6","#ffd0df"],t,30):ii(f,t))),yield;for(let[o,d]of[[[-3.4,2.7,-2.4],[0,3.6,-3.4]],[[0,3.6,-3.4],[2.9,2.75,-2.2]]]){e.tube("wire"+o[0],dc(16,p=>[F(o[0],d[0],p),F(o[1],d[1],p)-st(p*_e)*.5,F(o[2],d[2],p)]),.014,"#2b2430",null,{n:5});for(let p=1;p<8;p++){let h=p/8;e.ball(.075,["#ffe08a","#ffb3a0","#a8e6ff"][p%3],[F(o[0],d[0],h),F(o[1],d[1],h)-st(h*_e)*.5-.08,F(o[2],d[2],h)],{m:"glow",e:9,n:9,v:7})}}for(let o=0;o<30;o++){let d=t()*ge,p=2.6+t()*2.5;e.at([st(d)*p,0,It(d)*p],t()*6,1,h=>o%3?fe(h,t,["#4f9a63","#8ad28f"]):ee(h,["#ffffff","#ffd23e","#ff8fb0"][o%3],.2,t()*6))}return e.at([-1.95,.02,2],.62,.74,o=>{wn(o),An(o,1);for(let d of[-1,1])o.at([d*.84,.54,0],0,1,p=>En(p,d))}),e.at([2.15,.02,1.75],-.62,.6,o=>{ti(o),o.at([0,.47,1.02],0,1,ei);for(let[d,p]of[[-.72,.7],[.72,.7],[-.72,-.72],[.72,-.72]])o.at([d,.42,p],0,1,h=>ni(h,d,p))}),e.at([-1.35,.02,.2],.35,1,o=>qt(o,"#ffffff","#f3e6d6",{wave:1,tie:"#3d6fb5"})),new X(l,{name:"ghost",ghost:1,d:.02}).ball(.75,"#c98a4a",[.55,1.15,-.55],{s:[1,1.2,.6],n:14,v:9}),((o,d)=>{let p=n[o]=new X(l,{name:o,solo:o,d:1});d(p)})("fire",o=>{for(let[d,p,h,f,m]of[[0,1,"#ff5a1f","#ffb02e",0],[-.2,.66,"#ff7a1f","#ffd23e",.08],[.22,.6,"#ff7a1f","#ffd23e",.06],[0,.55,"#ffd23e","#fff3c4",.18]])o.surf(`cf${d}${p}`,20,14,(g,_)=>{let M=g*ge,b=Math.pow(st(Math.pow(_,.62)*_e),.8)*.34*(1-_*.28);return[st(M)*b+st(_*5+d*9)*.13*_,_*1.35,It(M)*b*.8]},1,1,h,[d,0,m],{s:p,m:"glow",e:2.4,c2:f})}),{stage:l,kits:n,light:{sun:[-3,5,-8],sunC:"#ff9a66",sunW:1.1,ang:.3,top:"#4a4fb0",low:"#ff9a7a",skyW:.42},looks:{a:{eye:[.6,2.6,11.5],at:[0,1.3,0],fov:38,w:760,h:700}}}}var xe=Math.PI,ye=xe*2,{sin:wt,cos:Lt,abs:pc}=Math;function as(l,t,e,n,i,s={}){let r=(c,u,o,d,p,h,f,m)=>l.surf(t+c,104,5,(g,_)=>{let M=g*ye,b=F(d,p,_)*e*i(M),S=_>.02&&_<.98?m:0;return[wt(M)*b+B(wt(M)*5,_*4+c,Lt(M)*5,2)*S,F(u,o,_)+B(wt(M)*4,_*3,Lt(M)*4+c,5)*S*.7,Lt(M)*b+B(wt(M)*5+7,_*4+c,Lt(M)*5,8)*S]},30,o-u,h,null,{m:"matte",c2:f,d:.45}),a=s.y||0;r(1,a-.55,a,.985,1,n[0],n[1],0),r(2,a-1.6,a-.55,.88,.985,n[2],n[3],.18),r(3,a-2.8,a-1.6,.68,.88,n[4],n[2],.32),l.surf(t+"bot",90,10,(c,u)=>{let o=c*ye,d=1-u,p=.68*e*i(o)*Math.pow(u,.6);return[wt(o)*p+B(wt(o)*3,u*4,Lt(o)*3,5)*.55*d,a-2.8-Math.pow(d,1.2)*4.2+B(wt(o)*3+4,u*6,Lt(o)*3,3)*.8*d,Lt(o)*p+B(wt(o)*3,u*4+6,Lt(o)*3,9)*.55*d]},20,5,n[5],null,{m:"matte",c2:n[4],d:.35})}function*dr(){let l=new dt("w6",1536,14),t=ct(61),e=new X(l,{name:"s"}),n={g:e},i="#ff4a3a",s="#fff3e6",r="#2b3266",a="#ffc93a",c=h=>1+.02*wt(h*3+1)+.015*wt(h*5);as(e,"h6",8.2,["#e8796a","#ff9a86","#a9575f","#cf7370","#6d3d56","#4a2b45"],c),e.surf("top6",100,18,(h,f)=>{let m=h*ye,g=f*8.2*F(1,c(m),f);return[wt(m)*g,0,Lt(m)*g]},34,8.2,"#ffe9dc",null,{m:"clay",flip:1,d:.9});for(let h=0;h<64;h++){let f=h/64*ye;if(pc((f+xe)%ye-xe)<.24)continue;let m=7.86*c(f);e.box(.8,.2,.26,h%2?i:"#ffffff",[wt(f)*m,.08,Lt(f)*m],{r:[0,f,0],b:.05,m:"satin"})}yield,e.box(3.7,.08,12,"#4a4f70",[0,.02,1.5],{b:.02,m:"matte",c2:"#4a4f70"});for(let h of[-1,1])e.box(.12,.1,12,"#ffffff",[h*1.72,.025,1.5],{b:0}).box(.3,.18,11.7,"#fff8ef",[h*2.02,.06,1.5],{b:.04});for(let h=0;h<9;h++)e.box(.16,.02,.7,"#ffffff",[0,.07,-3.6+h*1.35],{b:0});e.box(3.2,.02,.28,"#ffffff",[0,.07,4.35],{b:0}),e.box(3.4,.03,.62,"#2f3350",[0,.062,2.85],{b:0});for(let h=0;h<46;h++){let f=h%2?1:-1,m=f*(2.9+h%5*1+t()*.15),g=-4.6+(h/5|0)*1.15+t()*.1;Math.hypot(m,g)>6.9||e.box(.84,.03,.84,h%3?"#ffdccb":"#ffcbb8",[m,.012,g],{b:.01,r:[0,(t()-.5)*.06,0]})}yield,e.at([0,0,-4.7],0,1,h=>{h.box(10.2,6.3,.5,"#ffffff",[0,3.62,0],{b:.2,m:"satin"}).box(9.75,.86,.12,"#e8ebf6",[0,6.2,.24],{b:.06,m:"satin"}).box(9.7,4.95,.08,r,[0,3.2,.235],{b:.03,m:"shiny"}),["#ff5f57","#ffbd2e","#28c840"].forEach((f,m)=>h.ball(.14,f,[-4.5+m*.4,6.2,.32],{m:"wet",s:[1,1,.5],n:18})),h.box(5.4,.46,.08,"#ffffff",[-.2,6.2,.32],{b:.2,m:"satin"}).ball(.09,"#aab0c8",[-2.6,6.2,.38],{s:[1,1,.4],n:14}).box(2.4,.1,.03,"#c9cee0",[-1.1,6.2,.37],{b:.01}),h.box(.6,.6,.1,a,[3.45,6.2,.32],{b:.14,m:"satin"}).poly("mcr",[[-.18,-.13],[.18,-.13],[.21,.13],[.09,0],[0,.18],[-.09,0],[-.21,.13]],.05,i,[3.45,6.2,.4],{m:"satin"}),h.box(.5,.5,.08,"#dfe3f1",[4.2,6.2,.32],{b:.14});for(let f of[-1,1])h.slab(.9,.55,1.3,i,[f*4.1,0,.1],{b:.12,m:"satin"}).slab(1.2,.2,1.7,"#ffffff",[f*4.1,0,.1],{b:.06})}),yield;for(let h of[-1,1])e.at([h*2.62,0,3.45],0,1,f=>{f.slab(.86,.16,.86,"#ffffff",[0,0,0],{b:.05}).slab(.56,1.5,.56,i,[0,.16,0],{b:.08,m:"satin"});for(let m=0;m<2;m++)f.box(.575,.18,.575,"#ffffff",[0,.55+m*.5,0],{b:.02});if(f.cyl(.2,.2,.7,r,[0,1.28,0],{r:[xe/2,0,0],n:26,m:"satin"}),h<0){f.cyl(.07,.07,2.7,"#ffffff",[0,2.9,-.12],{n:14,b:0,m:"satin"});for(let m=0;m<5;m++)f.cyl(.074,.074,.24,i,[0,1.95+m*.48,-.12],{n:14,b:0,m:"satin"});f.at([0,3.45,.02],0,1,m=>{m.box(1.5,.1,.1,r,[0,0,0],{b:.03});for(let g of[-1,1])m.cyl(.33,.33,.14,r,[g*.52,0,.05],{r:[xe/2,0,0],n:32,m:"satin"}).ball(.22,"#ff3b2a",[g*.52,0,.12],{m:"glow",e:6,s:[1,1,.4],n:20})}),f.at([0,4.28,.02],0,1,m=>{for(let g of[-1,1])m.box(1.5,.26,.06,"#ffffff",[0,0,g*.02],{r:[0,0,g*.62],b:.03,m:"satin"}).box(.4,.27,.064,i,[Lt(.62)*.42*g,.3*g,g*.02],{r:[0,0,.62],b:.02,m:"satin"})})}});e.at([5.15,0,1.25],-.5,1,h=>{h.cyl(1.75,1.75,.06,"#7cc6b4",[0,.03,0],{n:60,b:.02,m:"matte"}).tor(1.6,.04,"#ffffff",[0,.06,0],{r:[xe/2,0,0],n:60,k:6}),h.box(2.3,.12,1.15,"#d9a066",[0,1.16,0],{b:.04,m:"satin"});for(let f of[-1,1])for(let m of[-.42,.42])h.slab(.11,1.1,.11,"#b97f48",[f,0,m],{b:.02});h.box(1,.05,.66,"#cfd6e6",[-.1,1.25,.05],{b:.02,m:"satin"}).box(.86,.012,.36,"#5b6384",[-.1,1.278,-.02],{b:0}),h.at([-.1,1.27,-.27],[-.26,0,0],1,f=>f.box(1,.68,.045,"#cfd6e6",[0,.34,0],{b:.02,m:"satin"}).plate(.92,.6,"#7fe0c0",[0,.345,.014],{m:"glow",e:1.2,c2:"#c9fff0"})),h.at([.78,1.23,.1],-.35,1,f=>{for(let m of[-1,1])f.box(.36,.05,.5,"#fffaf0",[m*.18,.035,0],{r:[0,0,m*.12],b:.012});f.box(.76,.03,.54,i,[0,.005,0],{b:.01})}),h.cyl(.1,.09,.2,"#ffffff",[-.82,1.32,.25],{n:24,m:"wet"}).tor(.06,.016,"#ffffff",[-.93,1.32,.25],{n:18,k:6,m:"wet"}),h.at([-.9,1.22,-.32],0,1,f=>f.cyl(.16,.17,.05,r,[0,.025,0],{n:24}).tube("dl6",[[0,.04,0],[-.02,.45,0],[.1,.72,.02],[.3,.82,.08]],.022,r,null,{n:7}).lathe("dls6",[[.03,.16],[.06,.15],[.19,0],[.175,0]],a,[.36,.72,.1],{n:28,m:"satin",r:[.2,0,-.3]}).ball(.07,"#ffe9a8",[.35,.74,.1],{m:"glow",e:7,n:12})),h.at([-.1,0,1],0,1,f=>f.cyl(.36,.36,.12,i,[0,.72,0],{n:34,b:.05,m:"satin"}).cyl(.05,.05,.62,"#8a90a8",[0,.38,0],{n:12,m:"chrome"}).cyl(.3,.32,.06,"#8a90a8",[0,.06,0],{n:28,m:"chrome"}))}),e.at([-5.3,0,.2],.55,1.05,h=>{h.slab(1.25,.3,1.25,"#ffffff",[0,0,0],{b:.06}).slab(.8,2.6,.8,"#ffb9a6",[0,.3,0],{b:.08,m:"satin"}).slab(1,.16,1,"#ffffff",[0,2.9,0],{b:.04}).box(1.7,1.7,.9,i,[0,3.85,0],{b:.3,m:"satin"}).cyl(.7,.7,.1,"#ffffff",[0,3.85,.46],{r:[xe/2,0,0],n:48,m:"satin"}).tor(.72,.055,a,[0,3.85,.5],{n:48,k:9,m:"gold"});for(let f=0;f<12;f++){let m=f/12*ye;h.box(f%3?.04:.07,f%3?.1:.16,.02,r,[wt(m)*.56,3.85+Lt(m)*.56,.52],{r:[0,0,-m],b:0})}for(let f of[-1,1])h.ball(.34,a,[f*.52,4.86,0],{m:"gold",s:[1,.8,1],n:26,half:1,r:[0,0,f*-.45]});h.cyl(.05,.05,.3,r,[0,4.85,0],{n:10}).ball(.1,a,[0,5.03,0],{m:"gold",n:14})}),yield;let u=["#ff9f8f","#ffb8a8","#ffd9cc"],o=["#3aa67a","#57bf8c","#a5e3b4"];[[-6.4,-2.5,1,1],[6.5,-2,1.05,0],[-3.9,-6.2,.9,0],[3.7,-6.5,1,1],[-6.9,2.6,.72,0],[6.8,3.3,.62,1],[-5.6,-4.6,.8,1],[5.6,-4.7,.85,1]].forEach(([h,f,m,g])=>e.at([h,0,f],t()*6,m,_=>Jt(_,g?u:o,t,30)));for(let[h,f]of[[-2.95,5],[-3.55,5.4],[2.95,5],[3.5,5.5]])on(e,[h,.02,f],1.25);[[-4.6,4.3],[4.5,4.4]].forEach(([h,f])=>Le(e,[h,.02,f],1.5,"#ffffff",t,o));for(let h=0;h<30;h++){let f=1+t()*(ye-2),m=6.6+t()*.9;e.at([wt(f)*m,0,Lt(f)*m],t()*6,1,g=>h%3?fe(g,t,["#57bf8c","#a5e3b4"]):ee(g,["#ffffff",a,"#ff8fa0"][h%3],.24,t()*6))}yield,e.lamp([0,3.2,-2.6],"#ffb0c0",60,.5);let d=(h,f,m,g={})=>{let _=n[h]=new X(l,{name:h,solo:h,floor:f,d:1.6,...g});m(_)},p=(h,f,m)=>g=>{g.box(1.24,2.14,.2,"#ffffff",[0,1.07,0],{b:.09,m:"satin"}).box(1.08,1.98,.06,h,[0,1.07,.085],{b:.025,m:"shiny",c2:f}).box(1.08,1.98,.06,h,[0,1.07,-.085],{b:.025,m:"satin",c2:f}),g.box(.62,.07,.02,"#ffffff",[-.12,.36,.12],{b:0}).box(.4,.06,.02,"#ffffff",[-.23,.22,.12],{b:0});for(let _=0;_<3;_++)g.ball(.065,"#ffffff",[.42,.62+_*.22,.115],{s:[1,1,.4],n:12,v:8});g.sign(m,.8,.8,[0,1.26,.121])};return d("cy","#4a4f70",p("#3a1420","#8c1d2c","yt")),d("ci","#4a4f70",p("#34205e","#b03a78","ig")),d("arm",null,h=>{h.cyl(.17,.17,.3,r,[0,0,0],{r:[xe/2,0,0],n:24,m:"satin"});for(let f=0;f<11;f++)h.box(.46,.2,.14,f%2?"#ffffff":i,[.3+f*.455,0,0],{b:.02,m:"satin"});h.box(.6,.26,.2,r,[-.42,0,0],{b:.05,m:"satin"}).ball(.11,"#ff3b2a",[5.05,0,0],{m:"glow",e:5,n:14})}),d("wall",null,h=>{h.box(3.3,1.5,.42,"#ffffff",[0,.75,0],{b:.08,m:"satin"});for(let f=0;f<6;f++)h.poly("hz",[[-.28,-.17],[.06,-.17],[.28,.17],[-.06,.17]],.02,f%2?i:r,[-1.32+f*.53,1.22,.215],{m:"satin"});h.sign("halt",2.5,.66,[0,.6,.216])}),d("star",null,h=>h.poly("st6",Array.from({length:10},(f,m)=>{let g=m/10*ye,_=m%2?.2:.44;return[wt(g)*_,Lt(g)*_]}),.14,a,[0,0,0],{both:1,m:"gold"})),d("hand",null,h=>h.box(.055,.46,.03,r,[0,.2,0],{b:.01})),{stage:l,kits:n,light:{sun:[5,10,8],sunC:"#fff0de",sunW:2.5,ang:.17,top:"#fff8f4",low:"#ffd0c0",skyW:.62},looks:{over:{eye:[7,10,21],at:[0,2,0],fov:38,w:900,h:720},front:{eye:[3.4,3,13.5],at:[0,2.4,1],fov:40,w:700,h:720}}}}var lt=Math.PI,ve=lt*2,{sin:O,cos:nt,abs:Be,min:mc,max:pr}=Math,$t=Ft,be=5.3,gc={deep:[[0,0],[.03,.2],[.09,.44],[.18,.74],[.3,.96],[.42,1],[.58,.88],[.74,.58],[.87,.27],[.95,.16],[1,.15]],long:[[0,0],[.04,.26],[.12,.56],[.25,.86],[.4,1],[.58,.92],[.74,.66],[.88,.3],[.95,.15],[1,.12]]},_c=(l,t)=>{let e=0;for(;e<l.length-2&&l[e+1][0]<t;)e++;let n=d=>l[zt(e+d,0,l.length-1)],i=zt((t-n(0)[0])/(n(1)[0]-n(0)[0])),s=(d,p)=>(p[1]-d[1])/(p[0]-d[0]||1),r=n(1)[0]-n(0)[0],a=e?s(n(-1),n(1))*r:(n(1)[1]-n(0)[1])*1.9,c=s(n(0),n(2))*r,u=i*i,o=u*i;return(2*o-3*u+1)*n(0)[1]+(o-2*u+i)*a+(3*u-2*o)*n(1)[1]+(o-u)*c};function In(l,t,e,n,i,s,r,a={}){let c=gc[a.pf||"deep"],u=_=>pr(0,_c(c,_)),o=_=>(a.arch??.05)*O(_*lt)-(1-_)**6*n*.12,d=(_,M)=>{let b=Math.pow(M,1.45),S=_*ve,E=u(b),v=O(S),w=nt(S);return[v*i*E*(1-.16*w),w*n*E*(w>0?1:a.belly||.86)+o(b),e*(.5-b)]},p=(_,M)=>d(_,Math.pow(M,1/1.45));l.surf("fb"+t,32,44,d,ve*(n+i)/2,e,s,null,{m:"satin",c2:r,val:a.band&&((_,M)=>a.band(_,Math.pow(M,1.45)))});let h=(_,M,b,S,E,v,w)=>l.surf(_+t,26,3,(T,x)=>{let y=F(M,b,T),A=p(E>0?0:.5,y),R=Math.pow(O(zt(T*.94+.03)*lt),.55)*S*(1-(a.fall??.35)*T)*(w?1-.2*Be(O(T*lt*9)):1);return[0,A[1]+E*(x*R-.04),A[2]-x*S*.32]},e*(b-M),S,v,null,{two:1,th:.03,m:"satin"}),f=a.fin||r;h("fd",a.d0??.27,a.d1??.82,a.dh??n*.42,1,f,1),h("fa",.63,.83,n*.34,-1,f),h("fv",.33,.46,n*.34,-1,f);let m=p(.16,.165),g=e*(a.eye||.062);for(let _ of[-1,1]){let M=p(_>0?.29:.71,.36);l.surf("fp"+t+_,9,6,(b,S)=>{let E=(b-.5)*1.35-.25,v=Math.pow(S,.8);return[M[0]+_*(v*.17*e*.62-.015),M[1]+O(E)*v*e*.19,M[2]-nt(E)*v*e*.19]},e*.2,e*.2,f,null,{two:1,th:.02,m:"satin"}),l.at([_*m[0]*.93,m[1],m[2]],[0,_*.42,0],1,b=>b.ball(g,"#ffffff",[0,0,0],{m:"wet",n:22,s:[.6,1,1]}).ball(g*.72,"#171a2b",[_*g*.24,0,g*.1],{m:"wet",n:20,s:[.6,1,1]}).ball(g*.24,"#ffffff",[_*g*.6,g*.3,g*.3],{m:"wet",n:9,v:7}))}l.tube("fm"+t,$t(12,_=>{let M=F(.63,.37,_),b=p(M,.035+Be(_-.5)*.075);return[b[0]*1.03,b[1],b[2]+.006]}),e*.007,"#7a2c36",null,{n:6});for(let _ of[-1,1])l.tube("fg"+t+_,$t(12,M=>{let b=F(.09,.4,M),S=p(_>0?b:1-b,.285+O(M*lt)*.035);return[S[0]*1.015,S[1],S[2]]}),e*.006,a.gill||f,null,{n:5})}var Ln=(l,t,e,n,i,s=.45)=>{let r=[[0,.05*e],[n*.3,e*.3],[n,e],[n*(1-s),0],[n,-e],[n*.3,-e*.3],[0,-.05*e]];l.poly("tl"+t,r.map(([a,c])=>[-a,c]),.05,i,[0,0,0],{both:1,m:"satin",r:[0,-lt/2,0]})};function*mr(){let l=new dt("w7",2048,14),t=ct(77),e=new X(l,{name:"s"}),n={g:e},i=8.1,s=f=>1+.018*O(f*3+1)+.012*O(f*5+2);as(e,"h7",i,["#c9a56c","#f0d8a4","#8d7a68","#c0a67e","#54606e","#36465a"],s);let r=(f,m)=>{let g=Math.hypot(f,m)/i;return B(f*.45+9,1,m*.45+9,3)*.3*(1-g**6)+(m<-1?mc(1.1,(-1-m)*.16):0)*(1-g**5)+O(f*2.1+m*4.2+B(f*.7,2,m*.7,6)*3)*.035*(1-g**8)};e.surf("sand",130,60,(f,m)=>{let g=f*ve,_=m*i*F(1,s(g),m),M=O(g)*_,b=nt(g)*_;return[M,m>.985?0:r(M,b),b]},34,10,"#f3dfb0",null,{m:"matte",flip:1,d:.8}),yield;let a=(f,m,g,_,M)=>e.blob(g,_,[f,r(f,m)+g*.25,m],{amp:.5,f:1.25,sd:M,s:[1.25,.85,1],n:30,v:20,m:"matte",c2:"#a9b7bf",r:[0,M*1.7,0]});a(-5,-2.2,1.9,"#5d7683",1),a(-3.6,-4.6,1.5,"#6c8390",2),a(4.9,-3.1,1.75,"#647c8a",3),a(6.3,.6,.85,"#7e939c",4),a(-6.5,1.5,.8,"#7e939c",5),a(2.6,-5.6,1.2,"#5d7683",6),a(-2,5.9,.42,"#8fa2a8",7);let c=(f,m,g,_,M,b,S)=>e.at([f,m,g],S,_,E=>{let v=ct(S*31),w=0,T=(x,y,A,R,C,L)=>{let U=[O(A)*nt(y),nt(A),O(A)*O(y)],D=x.map((N,G)=>N+U[G]*R);if(E.tube(`co${S}-${w++}`,$t(5,N=>x.map((G,j)=>F(G,D[j],N)+(j===1?0:O(N*lt)*.04))),C,M,null,{n:7,m:"satin",c2:b,rr:N=>1-N*.28}),E.ball(C*.86,b,D,{n:9,v:7,m:"satin"}),L)for(let N=0;N<3;N++)T(D,y+(N-1)*1.7+v()*.7,A+(v()-.3)*.75,R*.72,C*.74,L-1)};T([0,0,0],v()*6,.08,.55,.15,2)});c(-5.5,1.5,-.9,1.15,"#ff6f59","#ffb199",1),c(-3.9,1.35,-2.9,1.25,"#ff8fb8","#ffd0e2",2),c(5.2,1.5,-2,1.2,"#ffb02e","#ffe08a",3),c(6.3,.7,.9,.8,"#ff6f91","#ffc0cf",4),c(-6.6,.6,1.9,.8,"#a27bff","#d9c8ff",5),c(3.3,.8,-4.3,1.2,"#ff7a4a","#ffc09a",6);for(let[f,m,g,_]of[[-2.4,-3.4,1.2,"#8c6bff"],[6,-1.6,.9,"#ff5f8a"]])e.at([f,r(f,m)+.3,m],f,g,M=>{for(let b=0;b<9;b++){let S=(b-4)*.24;M.tube("fan"+b,$t(9,E=>[O(S*(.4+E*.8))*E*1.35,nt(S)*E*1.45,O(E*6+b)*.02]),.045,_,null,{n:6,rr:E=>1-E*.5})}for(let b=1;b<6;b++)M.tube("fanh"+b,$t(16,S=>{let E=F(-.96,.96,S),v=b/6;return[O(E*(.4+v*.8))*v*1.35,nt(E)*v*1.45,0]}),.022,_,null,{n:5})});for(let[f,m,g]of[[-4.2,2.6,"#ff9ac0"],[3.9,2.2,"#c49bff"],[1.6,-3.2,"#ffd25a"]])e.at([f,r(f,m),m],0,1,_=>{_.cyl(.26,.34,.3,"#f7efe2",[0,.13,0],{n:24,b:.06,m:"satin"});for(let M=0;M<22;M++){let b=M*2.4,S=Math.sqrt(M/22)*.27;_.cap(.035,.2+t()*.1,g,[O(b)*S*1.25,.42,nt(b)*S*1.25],{r:[nt(b)*S*2,0,-O(b)*S*2],n:8,m:"satin"}).ball(.045,"#fff6fb",[O(b)*S*1.75,.57,nt(b)*S*1.75],{n:8,v:6})}});yield;let u=(f,m,g,_)=>e.at([f,r(f,m)-.05,m],_,1,M=>{M.tube("ks"+_,$t(12,b=>[O(b*3+_)*.16*b,b*g,nt(b*2.4+_)*.14*b]),.055,"#6b7a2c",null,{n:7});for(let b=0;b<9;b++){let S=.22+b/9*.78,E=b*2.3+_,v=S*g,w=.85-S*.25;M.surf(`kl${_}${b}`,3,7,(T,x)=>{let y=(T-.5)*.34*O(zt(x*.92+.06)*lt)**.6,A=x*w,R=O(E)*A+nt(E)*y,C=nt(E)*A-O(E)*y;return[O(S*3+_)*.16*S+R,v+O(x*lt*.85)*.28-x*.1+O(x*8+b)*.03,nt(S*2.4+_)*.14*S+C]},.34,w,b%2?"#a99a2f":"#c4b13f",null,{two:1,th:.012,m:"satin",c2:"#e0cc5e"})}});[[-6.1,-2.9,3.6,1],[-2.9,-5.6,3.3,2],[6.2,-3.7,3.5,3],[1.2,-6.4,3,4],[-7,.2,2.6,5],[7,1.9,2.1,6],[4.2,-5.6,3.6,7]].forEach(f=>u(...f)),yield;for(let f=0;f<58;f++){let m=t()*ve,g=2.5+t()*5,_=O(m)*g,M=nt(m)*g;M>4.4&&Be(_)<1.5||e.at([_,r(_,M),M],m,.8+t()*.7,b=>{for(let S=0;S<4;S++)b.surf("sg"+(S+f%3*4),1,6,(E,v)=>[(E-.5)*.1*(1-v*.8)+O(S*2.1)*.1+O(v*3+S)*.07,v*(.55+S*.1),nt(S*2.1)*.1+O(v*2.4+S*2)*.1],.1,.7,"#2f9a68",null,{two:1,th:.008,m:"satin",c2:"#8ae09a"})})}for(let[f,m,g,_]of[[1.9,4.6,"#ff7a4a",.42],[-3.2,4.3,"#ffb02e",.34],[5.2,3.6,"#ff6f91",.36]])e.at([f,r(f,m)+.05,m],[-lt/2,0,f],_,M=>M.poly("sf",Array.from({length:10},(b,S)=>{let E=S/10*ve,v=S%2?.38:1;return[O(E)*v,nt(E)*v]}),.22,g,[0,0,0],{m:"clay"}).ball(.36,g,[0,0,.08],{s:[1,1,.5],n:16}));for(let f=0;f<26;f++){let m=t()*ve,g=2+t()*5.4,_=O(m)*g,M=nt(m)*g;e.blob(.07+t()*.1,["#e9e2d2","#c9bda6","#b9c6c9"][f%3],[_,r(_,M)+.03,M],{n:9,v:6,amp:.25,sd:f%5+1,s:[1.2,.7,1]})}e.at([-1.9,r(-1.9,2),2],.5,1,f=>{f.at([0,.34,0],[1.25,0,.3],1,m=>m.lathe("jar",[[0,-.62],[.3,-.6],[.5,-.25],[.5,.15],[.3,.48],[.3,.58],[.38,.64],[.34,.66],[.25,.58],[.24,.46]],"#b5673f",[0,0,0],{n:40,m:"satin",c2:"#d98c5c"}))});let o="#ff7d5c";e.at([4.1,r(4.1,-1.6)+1.15,-1.7],-.35,1.15,f=>{f.ball(.5,o,[0,.62,-.05],{s:[1,1.15,1],n:34,v:20,m:"satin",c2:"#ffa88a"}).ball(.36,o,[0,.26,.08],{s:[1.15,.8,1],n:28,m:"satin"});for(let m of[-1,1])f.ball(.13,"#ffffff",[m*.2,.42,.38],{m:"wet",n:18}).ball(.075,"#171a2b",[m*.21,.42,.47],{m:"wet",n:14}).ball(.024,"#ffffff",[m*.2+.03,.46,.54],{m:"wet",n:8,v:6});f.tor(.06,.022,"#8f2f22",[0,.24,.45],{n:16,k:6});for(let m=0;m<8;m++){let g=m/8*ve+.2;f.tube("ot"+m,$t(16,_=>[O(g+O(_*4+m)*.25)*(.2+_*.95),.12+O(_*lt)*.14-_*.42+pr(0,_-.72)*1.1,nt(g+O(_*4+m)*.25)*(.2+_*.95)]),.115,o,null,{n:10,m:"satin",rr:_=>1.1-_*.82})}}),e.at([3,r(3,3.9)+.16,3.9],-.3,.8,f=>{f.ball(.36,"#ff5a3c",[0,.06,0],{s:[1.25,.62,.9],n:26,m:"satin",c2:"#ff8a5e"});for(let m of[-1,1]){f.cyl(.022,.022,.2,"#ff5a3c",[m*.14,.3,.16],{n:8,b:0}).ball(.07,"#ffffff",[m*.14,.41,.17],{m:"wet",n:14}).ball(.038,"#171a2b",[m*.14,.42,.225],{m:"wet",n:10}),f.tube("cl"+m,$t(8,g=>[m*(.38+g*.3),.06+g*.28,.12+g*.16]),.05,"#ff5a3c",null,{n:8}).ball(.15,"#ff5a3c",[m*.74,.42,.32],{s:[.8,1.15,.6],n:18,m:"satin"});for(let g=0;g<3;g++)f.tube("lg"+m+g,$t(7,_=>[m*(.34+_*.36),.02+O(_*lt)*.16-_*.12,-.05-g*.13+_*(g-1)*-.12]),.03,"#e8482c",null,{n:6})}}),yield;let d=be+.1;e.at([-.2,d,-1.9],0,1,f=>{for(let g=0;g<13;g++)f.box(.46,.13,5,["#c98f5a","#d9a36c","#b97f4c"][g*7%3],[-2.94+g*.49,.1,0],{b:.025,m:"matte"});for(let g of[-2.2,0,2.2])f.box(6.4,.16,.2,"#8a5a36",[0,-.03,g],{b:.03});for(let g of[-2.4,0,2.4])f.cyl(.3,.3,4.8,"#3f8fd0",[g,-.32,0],{r:[lt/2,0,0],n:22,b:.06,m:"satin"});let m=[[-3.05,2.4],[-3.05,0],[-3.05,-2.4],[0,-2.4],[3.05,-2.4],[3.05,0],[3.05,2.4]];m.forEach(([g,_])=>f.cyl(.075,.085,1.05,"#ffffff",[g,.66,_],{n:14,b:0,m:"satin"}).ball(.13,"#ffffff",[g,1.24,_],{n:16,m:"satin"}));for(let g=0;g<m.length-1;g++)for(let _ of[.62,1.02])f.tube(`rp${g}${_}`,$t(12,M=>[F(m[g][0],m[g+1][0],M),_-O(M*lt)*.12,F(m[g][1],m[g+1][1],M)]),.026,"#ff8a3a",null,{n:6});f.at([-1.35,.16,-1.15],0,1,g=>{g.slab(2.5,1.75,1.9,"#fff6e6",[0,0,0],{b:.04});for(let _=0;_<7;_++)g.box(2.54,.04,1.94,"#e6d6ba",[0,.22+_*.24,0],{b:0});g.poly("gb7",[[-.95,0],[.95,0],[0,.72]],2.46,"#fff6e6",[0,1.74,0],{both:1,r:[0,lt/2,0]});for(let _ of[-1,1])for(let M=0;M<8;M++)g.box(.36,.07,1.36,M%2?"#ff5a3c":"#f04a30",[-1.26+M*.36,2.08,_*.56],{r:[_*.65,0,0],b:.02,m:"satin"});g.box(2.9,.1,.16,"#ffffff",[0,2.5,0],{b:.03}),ot(g,.56,.5,[.62,1,.96],0,{g:"#ffd98a",g2:"#fff0bd"}),g.box(.62,1.25,.06,"#2f7ac0",[-.5,.64,.97],{b:.03,m:"satin"}).ball(.04,xc,[-.29,.64,1.02],{m:"gold",n:10,v:7}),g.box(1.4,.36,.05,"#1f5f9a",[0,1.55,.99],{b:.04}).sign("dex",1.3,.3,[0,1.55,1.018])}),f.at([2.2,.17,-1.4],-.15,1,g=>g.slab(1,.5,.62,"#ffffff",[0,0,0],{b:.07,m:"satin"}).slab(1.06,.16,.68,"#ff4a3a",[0,.5,0],{b:.06,m:"satin"}).box(.2,.1,.06,"#2b3266",[0,.5,.35],{b:.02})),f.at([.75,.17,-1.9],.2,1,g=>g.slab(.46,.42,.46,"#3f8fd0",[0,0,0],{b:.05,m:"satin"}).slab(.34,.5,.34,"#ffd24a",[.05,.42,0],{b:.05,m:"satin"})),f.at([2.75,.3,.9],[0,0,-.12],1,g=>g.cyl(.028,.028,2.3,"#c9d2dd",[0,1.1,0],{n:8,b:0,m:"chrome"}).tor(.34,.03,"#ffcf3a",[0,2.55,0],{n:28,k:7,m:"satin"}).surf("net",16,6,(_,M)=>{let b=_*ve,S=.33*Math.sqrt(1-M*.96);return[nt(b)*S,O(b)*S,-M*.5]},1,.5,"#e8f3f5",[0,2.55,0],{two:1,th:.01,m:"matte"}));for(let[g,_]of[[-.2,-.12],[2,.16]])f.at([g,.17,2.25],[0,_,0],1,M=>{M.slab(.16,.34,.16,"#2b3266",[0,0,0],{b:.03}),M.at([0,.38,0],[.62,0,0],1,b=>b.cyl(.045,.05,.7,"#3a2a24",[0,.05,0],{n:12,m:"satin"}).cyl(.012,.038,3,"#ff5a3c",[0,1.85,0],{n:10,b:0,m:"shiny",c2:"#ffffff"}).cyl(.11,.11,.1,"#ff5a3c",[0,.32,-.12],{r:[0,0,lt/2],n:20,m:"satin"}).cyl(.05,.05,.2,"#d9dee8",[.02,.32,-.12],{r:[0,0,lt/2],n:14,m:"chrome"}))})}),e.at([.72,d+.17,.05],.25,.92,f=>qt(f,"#ffffff","#f3e6d6",{wave:1,tie:"#ff5a3c"})),yield,e.at([5.7,0,-3.6],0,1,f=>{f.blob(1.15,"#7e939c",[0,be-.35,0],{amp:.4,f:1.4,sd:4,s:[1.1,.8,1],n:26,v:16,m:"matte",c2:"#c3ced1"}),f.cyl(.32,.46,1.7,"#ffffff",[0,be+1.2,0],{n:30,b:.02,m:"satin"}).cyl(.385,.42,.36,"#ff4a3a",[0,be+1,0],{n:30,b:0,m:"satin"}).cyl(.46,.46,.08,"#ff4a3a",[0,be+2.08,0],{n:30,b:.02}).cyl(.22,.22,.34,"#fff0b8",[0,be+2.28,0],{n:22,b:0,m:"glow",e:6}).lathe("lhr",[[.32,0],[.3,.04],[0,.32]],"#ff4a3a",[0,be+2.45,0],{n:26,m:"satin"});for(let m=0;m<5;m++)f.blob(.26,["#3fa873","#63c58b"][m%2],[O(m*1.3)*.75,be+.42,nt(m*1.3)*.65],{leaf:14,ls:.42,n:10,v:7,sd:m+1})});let p=(f,m,g={})=>{let _=n[f]=new X(l,{name:f,solo:f,d:1.5,...g});m(_)},h=(f,m)=>1+(B(f*26,m*22,1,4)>.55?.35:0)-m*.06;return p("dom",f=>In(f,"dom",2.3,.72,.36,"#ffd3cb","#f0566a",{band:h,fin:"#ff7f88"})),p("domt",f=>Ln(f,"dom",.62,.62,"#ff7f88")),p("dol",f=>In(f,"dol",1.7,.64,.3,"#ffffff","#dfe8ee",{band:(m,g)=>Be((g*7.2+.15)%1-.5)<.25&&g>.1?.1:1,fin:"#3b4654"})),p("dolt",f=>Ln(f,"dol",.42,.44,"#3b4654",.25)),p("bang",f=>In(f,"bang",2.5,.46,.32,"#eef6fa","#2f6fb0",{pf:"long",fin:"#ffd23e",gill:"#4a86bd",dh:.24,d0:.34,d1:.88,eye:.045,arch:.02})),p("bangt",f=>Ln(f,"bang",.66,.6,"#ffd23e",.68)),p("nem",f=>In(f,"nem",1.05,.36,.23,"#ff8a2e","#ff6a1f",{band:(m,g)=>Be(g-.3)<.045||Be(g-.56)<.05||Be(g-.84)<.03?3:1,fin:"#ffa04a",eye:.075})),p("nemt",f=>Ln(f,"nem",.26,.28,"#ff8a2e",.1)),p("sm",f=>{In(f,"sm",.62,.13,.08,"#f4fbff","#5fb7d4",{pf:"long",fin:"#c9eef7",dh:.07,eye:.06,arch:.01}),f.at([0,0,-.27],0,1,m=>Ln(m,"sm",.12,.16,"#c9eef7",.6))}),p("bub",f=>f.ball(.1,"#e6fbff",[0,0,0],{m:"wet",n:12,v:8})),p("bob",f=>f.ball(.2,"#ff5a3c",[0,.1,0],{n:22,s:[1,1.15,1],m:"wet"}).cyl(.205,.16,.16,"#17354a",[0,-.02,0],{n:22,m:"wet"}).cyl(.03,.03,.42,"#ffd23e",[0,.48,0],{n:10,m:"satin"})),p("hook",f=>f.tube("hk",$t(16,m=>{let g=m*lt*1.25;return m<.3?[0,.34-m*1,0]:[.12-nt((m-.3)/.7*3.6)*.12,.04-O((m-.3)/.7*3.6)*.13,0]}),.022,"#dfe6ee",null,{n:7,m:"chrome"}).cap(.055,.12,"#ff8fa0",[.1,-.12,0],{r:[0,0,1.2],n:10,m:"satin"})),p("gull",f=>{f.ball(.2,"#ffffff",[0,0,0],{s:[.7,.7,1.5],n:18,m:"satin"}).ball(.12,"#ffffff",[0,.07,.28],{n:14}).cyl(0,.035,.14,"#ffae2e",[0,.06,.43],{r:[lt/2,0,0],n:8,b:0});for(let m of[-1,1])f.surf("gw"+m,8,4,(g,_)=>[m*g*.95,O(g*lt*.9)*.22-g*.05,(_-.5)*.34*(1-g*.75)-g*.12],.95,.34,"#ffffff",null,{two:1,th:.02,m:"satin"}).ball(.022,"#171a2b",[m*.07,.1,.37],{n:8,v:6})}),{stage:l,kits:n,light:{sun:[5,11,8],sunC:"#fff3dc",sunW:2.5,ang:.2,top:"#eafcff",low:"#9adfe6",skyW:.74},looks:{over:{eye:[6,10,22],at:[0,2.8,0],fov:38,w:900,h:760},sea:{eye:[2,3,12.5],at:[0,2.6,0],fov:40,w:760,h:700},deck:{eye:[2,7.9,8],at:[0,6.6,-1.6],fov:38,w:700,h:640}}}}var xc="#ffd23e";var yc={w0:Ys,w1:ir,w2:lr,w3:cr,w4:fr,w5:ur,w6:dr,w7:mr};function*gr(l,t){let e=yc[l](),n;for(;!(n=e.next()).done;)yield;let{stage:i}=n.value;if(!i.pack(t))throw new Error("자리 부족 "+l);yield;let s=[],r=[];for(let a of i.kits){if(a.opt.ghost||!a.parts.length)continue;let c=i.arrays(a);s.push({name:a.opt.name,at:a.opt.bakeAt||[0,0,0],P:c.P,N:c.N,C:c.C,U:c.U,I:c.I,main:c.main}),r.push(c.P.buffer,c.N.buffer,c.C.buffer,c.U.buffer,c.I.buffer),yield}return[{n:l,sum:i.sum,groups:s,signs:i.signs.map(a=>({id:a.id,w:a.w,h:a.h,m:a.m,kit:a.kit.opt.name})),halos:i.halos.map(a=>({kit:a.kit.opt.name,v:a.v}))},r]}typeof document>"u"?self.onmessage=l=>{try{let t=gr(l.data.n,l.data.D),e;for(;!(e=t.next()).done;);self.postMessage(e.value[0],e.value[1])}catch(t){self.postMessage({n:l.data.n,err:String(t)})}}:window.__make=(l,t)=>new Promise((e,n)=>{let i=gr(l,t),s=()=>{try{let r=performance.now(),a;do a=i.next();while(!a.done&&performance.now()-r<7);a.done?e(a.value[0]):setTimeout(s,9)}catch(r){n(r)}};s()});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
