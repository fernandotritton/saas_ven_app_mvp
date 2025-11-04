import React, {useState} from 'react'

export default function App(){
  const [imgUrl, setImgUrl] = useState('');
  const [result, setResult] = useState(null);

  async function callRecognize(){
    try {
      const resp = await fetch('/api/images/recognize', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({image_url: imgUrl})
      });
      const data = await resp.json();
      setResult(data);
    } catch (err) {
      setResult({error: ''+err});
    }
  }

  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h2>SaaS IA MVP — Demo</h2>
      <p>Ingresa la URL de una imagen y presiona Recognize (llama al backend que reenvía al ML).</p>
      <input style={{width:'60%'}} value={imgUrl} onChange={e=>setImgUrl(e.target.value)} placeholder="https://..." />
      <button onClick={callRecognize} style={{marginLeft:8}}>Recognize</button>
      <pre style={{background:'#f5f5f5', padding:10, marginTop:10}}>{JSON.stringify(result, null, 2)}</pre>
    </div>
  )
}
