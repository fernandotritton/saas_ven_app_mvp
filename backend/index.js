const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({success:true, message:'SaaS IA Backend - MVP placeholder'});
});

// product creation (placeholder)
app.post('/api/products', (req, res) => {
  const { title, category, image_url } = req.body;
  // In a real app: validate, save to DB, return created resource
  res.json({ success: true, data: { id: 'prod_123', title, category, image_url }});
});

// call ML service example
app.post('/api/images/recognize', async (req, res) => {
  const { image_url } = req.body;
  if (!image_url) return res.status(400).json({success:false, error:'image_url required'});
  try {
    const resp = await fetch('http://ml:8500/v1/recognize', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ image_url })
    });
    const data = await resp.json();
    res.json({ success: true, ml: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'ml service error' });
  }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, ()=> console.log('Backend listening on', PORT));
