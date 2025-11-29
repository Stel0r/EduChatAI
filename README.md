# EduChat AI 🎓

Link del repositorio:https://github.com/Stel0r/EduChatAI.git

Una aplicación educativa inteligente que combina React en el frontend, FastAPI en el backend y Ollama como servicio de IA para proporcionar tutorías de chat personalizadas.

## 📋 Descripción del Proyecto

EduChat AI es una plataforma de tutoría interactiva que permite a los usuarios:

- **Chat de Texto**: Interactuar con un asistente de IA para resolver dudas académicas
- **Chat por Voz**: Utilizar reconocimiento de voz para hacer preguntas
- **Selección de Asignaturas**: Elegir entre diferentes materias (Matemáticas, Física, Química, etc.)
- **Respuestas Contextuales**: El asistente adapta sus respuestas según la asignatura seleccionada

### Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS
- **Backend**: FastAPI (Python)
- **IA**: Ollama (modelos de lenguaje locales)
- **APIs**: Google Generative AI

---

## 🛠️ Instalación de Dependencias

### Requisitos Previos

- **Node.js** (v18 o superior) - [Descargar](https://nodejs.org/)
- **Python** (v3.10 o superior) - [Descargar](https://www.python.org/)
- **Ollama** - [Descargar e instalar](https://ollama.com/download)

### Frontend (React)

```bash
cd educhat-ai
npm install
```

### Backend (FastAPI)

```bash
# Activar el entorno virtual (si existe)
source env/bin/activate  # Linux/macOS
# o
env\Scripts\activate  # Windows

# Instalar dependencias de Python
pip install -r requirements.txt
```

#### Dependencias principales del Backend:
fastapi
uvicorn[standard]
ollama
langchain
langchain-ollama

### Configuración de Ollama

```bash
# Descargar un modelo (ejemplo: Mistral)
ollama pull mistral

# O usar otro modelo disponible
ollama pull llama2
ollama pull neural-chat
```

Para verificar los modelos instalados:
```bash
ollama list
```

---

## 🚀 Ejecución del Proyecto

### 1. Iniciar Ollama

```bash
ollama serve
```

Ollama estará disponible en `http://localhost:11434`

### 2. Iniciar el Backend

```bash
cd Backend
source env/bin/activate  # Activar entorno virtual

# Ejecutar con FastAPI CLI
fastapi dev main.py
```

O con uvicorn directamente:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

El backend estará disponible en `http://localhost:8000`

### 3. Iniciar el Frontend

En otra terminal:

```bash
cd educhat-ai
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 📁 Estructura del Proyecto

```
educhat-ai/
├── components/
│   ├── Sidebar.tsx           # Barra lateral de navegación
│   ├── SubjectSelector.tsx   # Selector de asignaturas
│   ├── TextChat.tsx          # Chat por texto
│   └── VoiceChat.tsx         # Chat por voz
├── services/
│   └── ChatService.tsx       # Servicio de comunicación con backend
├── App.tsx                   # Componente principal
├── types.ts                  # Tipos e interfaces TypeScript
├── index.tsx                 # Punto de entrada
├── vite.config.ts            # Configuración de Vite
└── package.json

Backend/
├── main.py                   # Aplicación FastAPI principal
├── requirements.txt          # Dependencias de Python
└── __pycache__/

env/                          # Entorno virtual de Python
```

---

## 📚 API Endpoints


### Chat Endpoint
```
POST /api/chat
Content-Type: application/json

{
  "message": "¿Cómo resuelvo una ecuación cuadrática?",
  "subject": "Matemáticas",
  "history": []
}
```

---

## 🎯 Características Principales

✅ **Chat Interactivo**: Conversaciones bidireccionales en tiempo real

✅ **Reconocimiento de Voz**: Uso de Web Speech API para entrada por voz

✅ **Múltiples Asignaturas**: Matemáticas, Física, Química, Programación, etc.

✅ **Respuestas Contextuales**: El modelo se adapta al contexto educativo

✅ **Interfaz Responsive**: Diseño adaptable a dispositivos móviles

✅ **Historial de Chat**: Mantiene conversaciones anteriores

---

## 🐛 Troubleshooting

### Error: "Cannot connect to Ollama"
```bash
# Verificar que Ollama está corriendo
ollama serve

# Verificar la URL en Backend/main.py o variables de entorno
```

### Error: "CORS error" en el frontend
```bash
# Asegurar que FastAPI tiene CORS habilitado
# En main.py agregar:
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Error: "Module not found" en Python
```bash
# Reinstalar dependencias
pip install --force-reinstall -r requirements.txt
```

---

## 📝 Notas de Desarrollo

- El frontend utiliza importmaps en `index.html` para cargar librerías desde CDN
- El backend usa `langchain-ollama` para integración con Ollama
- Las respuestas de IA se streamean en tiempo real
- Se utiliza Markdown para formatear las respuestas del asistente

---

## 📄 Licencia

Este proyecto es de código abierto. Consulta el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📞 Soporte

Para reportar problemas o sugerencias, abre un issue en el repositorio.

---

**¡Gracias por usar EduChat AI! 🚀**