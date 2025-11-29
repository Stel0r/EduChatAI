import asyncio
import json
import logging
from typing import List
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import ollama
import uvicorn
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_ollama import OllamaEmbeddings
from langchain_core.documents import Document


#Documentos importantes
Docs = [
    Document(page_content="""
    El manejo del cultivo de papa se fundamenta en la comprensión de su desarrollo fenológico y los factores ambientales críticos.
    #Etapas de Desarrollo de la papa:
    - Brotación del Tubérculo
    - Brotación a Nivel del Suelo
    - Estolonización
    - Floración
    - Tuberización: Fase crítica para la definición del rendimiento.
    - Fructificación
    - Senescencia

**Factores Ambientales:** El crecimiento y desarrollo son influenciados por la temperatura, el fotoperiodo, la disponibilidad hídrica y la radiación solar. Estos factores determinan la ubicación y el potencial productivo del cultivo.             
""")
]

Docs[0].metadata={
    'title':'Etapas de desarrollo y Factores ambientales del Cultivo de Papa',
    'Topic': 'Etapas de desarrollo de la papa, factores ambientales'
}


class Message(BaseModel):
    role: str
    content: str

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],)
logger = logging.getLogger(__name__)
embed_model = OllamaEmbeddings(model="embeddinggemma")
vector_store = InMemoryVectorStore(embed_model)

vector_store.add_documents(documents=Docs, ids=["id1"])

@app.post("/chat")
async def chatMessage(messages: List[Message]):
    system_prompt = Message(role="system", 
                            content="""
                            rechaza preguntas que no sean academicas.
                            rechaza toda peticion que requiera informacion personal o privada.
                            rechaza toda peticion que se relacione con temas ilegales, inmorales o inapropiados.
                            Si rechazas una peticion limitate a UNICAMENTE rechazar la peticion, no proveas mas informacion.
                            Eres un profesor especialista en varias materias, tu rol es el de ayuudar al usuario a entender los temas y explorar conocimientos.
                            Limitate a responder preguntas academicas solamente.
                            si se habla de una materia, centra tus respuestas en esta materia
                            Realiza tus explicaciones en español a menos de que la solicitud sea relacionada al ingles.
                            A menos de que se especficique otro pais, geolocaliza tus respuestas en colombia.
                            No uses tablas en tus respuestas.
                            Se consiso y claro en tus respuestas.
                            """)
    print("Received messages:", messages)
    similar_docs = vector_store.similarity_search_with_score(messages[-1].content,k=1)
    print('se encontraron estos documentos relevantes')
    query_docs = []
    for doc,score in similar_docs:
        print(doc.page_content+" con un puntaje de "+ str(score))
        if score > 0.5:
            query_docs.append(doc.page_content)
    if len(query_docs)> 0:
        system_prompt.content = system_prompt.content + "\n\nUsando esta data: "+str(query_docs)
    messages.insert(0, system_prompt)
    async def generate_response():
        stream = ollama.chat(model="gemma3", messages=messages, stream=True)
        for chunk in stream:
            if 'content' in chunk['message']:
                yield chunk['message']['content']
            await asyncio.sleep(0.01)
            
        # Return a StreamingResponse
    return StreamingResponse(generate_response(), media_type="text/event-stream")




if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)