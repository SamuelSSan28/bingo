// Execute este código no console de desenvolvedor da página ORIGINAL do bingo.
// Baixa exclusivamente os 100 MP3 de locução sem letras, em ZIP, se estiverem acessíveis.
(async()=>{
  const origin='https://bingo-da-virada-2027.sprybean1024.chatgpt.site';
  if(location.origin!==origin) throw new Error('Abra o site original do bingo, com a sessão autenticada, antes de executar.');
  const encoder=new TextEncoder(), files=[], failed=[];
  const crc32=bytes=>{let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0};
  const header=(size,write)=>{const a=new Uint8Array(size),v=new DataView(a.buffer);write(v);return a};
  const u16=(v,o,n)=>v.setUint16(o,n,true),u32=(v,o,n)=>v.setUint32(o,n,true);
  for(let n=1;n<=100;n++){
    const path='audio/normal-'+n+'.mp3';
    try{
      const r=await fetch('/'+path+'?v=5',{credentials:'same-origin'});
      if(!r.ok)throw new Error('HTTP '+r.status);
      const data=new Uint8Array(await r.arrayBuffer());if(data.length<1000||!(r.headers.get('content-type')||'').includes('audio')&&!(data[0]===73&&data[1]===68&&data[2]===51)&&!(data[0]===255&&(data[1]&224)===224))throw new Error('Resposta não é MP3');
      files.push({name:encoder.encode(path),data,crc:crc32(data)});
      console.log('Recuperado '+n+'/100');
    }catch(e){failed.push(path);console.warn(path,e)}
  }
  if(!files.length)throw new Error('Nenhum MP3 recuperado. Verifique a sessão e o endereço do site.');
  const parts=[],central=[];let pos=0,cdSize=0;
  for(const f of files){
    const local=header(30,v=>{u32(v,0,0x04034b50);u16(v,4,20);u16(v,6,0x800);u32(v,14,f.crc);u32(v,18,f.data.length);u32(v,22,f.data.length);u16(v,26,f.name.length)});
    const entry=header(46,v=>{u32(v,0,0x02014b50);u16(v,4,20);u16(v,6,20);u16(v,8,0x800);u32(v,16,f.crc);u32(v,20,f.data.length);u32(v,24,f.data.length);u16(v,28,f.name.length);u32(v,42,pos)});
    parts.push(local,f.name,f.data);central.push(entry,f.name);pos+=local.length+f.name.length+f.data.length;cdSize+=entry.length+f.name.length;
  }
  const end=header(22,v=>{u32(v,0,0x06054b50);u16(v,8,files.length);u16(v,10,files.length);u32(v,12,cdSize);u32(v,16,pos)});
  const blob=new Blob([...parts,...central,end],{type:'application/zip'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='audios-bingo.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  console.log(files.length+' MP3 recuperados; falhas: '+failed.length,failed);
})();