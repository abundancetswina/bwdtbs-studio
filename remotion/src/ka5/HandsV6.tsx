import React, {useMemo} from 'react'
import * as THREE from 'three'

// In hand space the fingertips point down, the palm faces +Z and the thumb is on +X.
// The opposite side is mirrored once around the wrist, including the ring and nail beds.
type Ring=[number,number,number,number,number] // y,z,width,depth,bend
function surface(rows:Ring[],ink:number){
  const pts:number[]=[],tr:number[]=[],sides=14
  rows.forEach(([y,z,w,h,b],i)=>{
    for(let j=0;j<sides;j++){
      const a=j*Math.PI*2/sides,u=(h+ink)*Math.sin(a)
      pts.push((w+ink)*Math.cos(a),y+u*Math.sin(b),z+u*Math.cos(b))
      if(i){
        const k=i*sides+j,n=i*sides+(j+1)%sides
        tr.push(k-sides,n-sides,k,k,n-sides,n)
      }
    }
  })
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3))
  g.setIndex(tr);g.computeVertexNormals()
  return g
}
export const shades=new THREE.DataTexture(new Uint8Array([188,188,188,255,214,214,214,255,236,236,236,255,250,250,250,255,255,255,255,255]),5,1,THREE.RGBAFormat)
shades.minFilter=shades.magFilter=THREE.LinearFilter;shades.needsUpdate=true
function Form({rows,color,ink=.0015}: {rows:Ring[];color:string;ink?:number}){
  const geom=useMemo(()=>[surface(rows,0),surface(rows,ink)],[rows])
  React.useEffect(()=>()=>geom.forEach(g=>g.dispose()),[geom])
  return <><mesh geometry={geom[0]} castShadow={(globalThis as any).KA_HANDSHADOW !== false}><meshToonMaterial color={color} gradientMap={shades}/></mesh>
    <mesh geometry={geom[1]}><meshBasicMaterial side={THREE.BackSide} color="#381d1a"/></mesh></>
}
const palm:Ring[]=[[.015,0,.024,.021,0],[0,0,.029,.023,0],[-.033,.002,.042,.024,0],[-.061,0,.045,.022,0],[-.076,0,.041,.017,0],[-.084,0,.031,.008,0],[-.085,0,0,0,0]]
function Digit({length,r,curl,color,ring=false,thumb=false}: {length:number;r:number;curl:number;color:string;ring?:boolean;thumb?:boolean}){
  // Continuous skin across the joints. Bend at the base, PIP and DIP in a coordinated arc.
  let y=0,z=0
  const rows:Ring[]=[[.007,0,r*.75,r*.65,0],[0,0,r,r,0]]
  function add(dl,b,w){
    y-=dl*length*Math.cos(b);z+=dl*length*Math.sin(b)
    rows.push([y,z,r*w,r*w*.98,b])
  }
  const a=curl*.38,b=curl*(thumb?.65:.9),c=curl
  add(.14,a,1);add(.21,a,.94);add(.07,(a+b)/2,.98)
  add(.09,b,.93);add(.15,b,.87);add(.05,(b+c)/2,.9)
  add(.14,c,.85);add(.07,c,.79);add(.07,c,.57);add(.03,c,.02)
  return <>
    <Form color={color} rows={rows} ink={.00126}/>
    <group position={[0,rows[8][0],rows[8][1]]} rotation={[-c,0,0]}>
      <mesh position={[0,0,-r*.785]} scale={[r*.55,length*.095,r*.105]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color={new THREE.Color(color).lerp(new THREE.Color('#ffdbbb'),.26)} roughness={.55}/></mesh>
    </group>
    {ring&&<group position={[0,-length*.213*Math.cos(a),length*.213*Math.sin(a)]} rotation={[-a,0,0]}>
      <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[r*1.11,.0038,10,24]}/><meshStandardMaterial color="#ffc337" metalness={.42} roughness={.25} emissive="#6c3903"/></mesh>
      <mesh position={[0,0,-r*1.19]} scale={[.009,.008,.0045]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color="#ffe094" metalness={.36} roughness={.29}/></mesh>
      <mesh position={[0,0,-r*1.53]} scale={[.0056,.005,.003]}><octahedronGeometry/><meshStandardMaterial color="#ad1025" roughness={.16}/></mesh>
    </group>}
  </>
}
export function Hand({d,color,ring,f,run,pray,offer,grip,point,walk,phase,sad,digits=null}: {d:number;color:string;ring?:boolean;f:number;run:boolean;pray:number;offer:number;grip?:boolean;point:boolean;walk:boolean;phase:number;sad:number;digits?:number[]|null}){
  const pulse=Math.sin(.105*f+d*.41), half=1-Math.min(1,pray+offer)
  const curl=grip?2.48:run?2.18+.08*Math.cos(phase)*d:.69+.10*pulse-.42*pray-.5*offer+.41*sad
  const turn=-d*(run?1.15:1.38*half+.55*pray+.77*offer)
  const bend=run?.08:.14*half+.31*pray-.20*offer+.053*pulse+(walk?.07*d*Math.cos(phase):0)
  const spread=grip||run?.025:.08+(.29+.06*pulse)*pray+.21*offer
  const skin='#'+new THREE.Color(color).multiplyScalar(.96).getHexString()
  return <group position={[0,-.196,0]} rotation={[0,turn,-d*.54*offer]}>
    <group rotation={[-bend,0,0]} scale={[d,1,1]}>
      <Form rows={palm} color={skin} ink={.002}/>
      {[.077,.085,.078,.060].map((length,i)=>
        <group key={i} position={[.0327-i*.0218,-[.066,.07,.069,.061][i],i===3?.003:0]} rotation={[0,0,[.39,.085,-.18,-.58][i]*spread]}>
          <Digit length={length} r={[.0116,.0118,.0112,.0098][i]} curl={digits?.[i]??(point?(i===0?.045:2.5):curl*(.83+.125*i)+.045*Math.sin(.14*f-i*.39))} color={skin} ring={!!ring&&i===2}/>
        </group>)}
      <group position={[.027,-.026,.008]} rotation={[-.52,-.15,(run||grip)?.43:.88+spread*.52]}>
        <Digit length={.075} r={.0168} curl={digits?.[4]??((run||grip)?1.66:.73+.09*pulse)} thumb color={skin}/>
      </group>
    </group>
  </group>
}
