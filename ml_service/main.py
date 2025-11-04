from fastapi import FastAPI
from pydantic import BaseModel
import random

app = FastAPI(title='ML Service - placeholder')

class ImageIn(BaseModel):
    image_url: str | None = None

@app.post('/v1/recognize')
async def recognize(payload: ImageIn):
    # Placeholder response - in production, load a model and return predictions.
    label = random.choice(['producto_generico', 'bebida', 'electrodomestico', 'comestible'])
    confidence = round(random.uniform(0.6, 0.99), 2)
    return {'success': True, 'label': label, 'confidence': confidence}
