from typing import Any
from google import genai
from google.genai import types
from google.genai.errors import APIError
from pydantic import BaseModel, Field

from app.core.config import settings


class ErrorServicioGemini(RuntimeError):
    pass


class _EsquemaEjercicio(BaseModel):
    titulo: str = Field(
        description="Título corto y claro del ejercicio práctico en español, máximo 80 caracteres."
    )
    descripcion: str = Field(
        description="Instrucciones concretas y accionables en español: objetivo, pasos breves y qué revisar al terminar, máximo 120 palabras."
    )


def _obtener_cliente() -> genai.Client:
    if not settings.GEMINI_API_KEY:
        raise ErrorServicioGemini("No se configuró GEMINI_API_KEY en el archivo .env.")
    return genai.Client(api_key=settings.GEMINI_API_KEY)


def _normalizar_metricas(metricas: dict[str, Any]) -> dict[str, float]:
    try:
        contraste = float(metricas["contraste"])
        iluminacion = float(metricas["iluminacion"])
        balance_bruto = metricas.get("balance", metricas.get("balance_compositivo"))
        if balance_bruto is None:
            raise KeyError("balance")
        balance = float(balance_bruto)
    except (KeyError, TypeError, ValueError) as error:
        raise ValueError(
            "El diccionario debe incluir valores numéricos para 'contraste', "
            "'iluminacion' y 'balance' (o 'balance_compositivo')."
        ) from error

    return {
        "contraste": round(contraste, 2),
        "iluminacion": round(iluminacion, 2),
        "balance": round(balance, 2),
    }


def generar_critica(metricas: dict[str, Any]) -> str:
    datos = _normalizar_metricas(metricas)
    cliente = _obtener_cliente()

    instruccion_sistema = (
        "Eres un tutor de artes visuales en 'El Espejo del Artista'. "
        "Recibirás tres métricas objetivas de una obra en escala de 0 a 100 "
        "(contraste, iluminación y balance compositivo). "
        "Redacta una crítica constructiva, clara y breve en español: máximo 3 a 4 oraciones "
        "en un solo párrafo, sin títulos, sin asteriscos y sin viñetas, destacando una fortaleza "
        "y el principal aspecto técnico a mejorar."
    )

    prompt_usuario = (
        f"Métricas de la obra:\n"
        f"- Contraste: {datos['contraste']}/100\n"
        f"- Iluminación: {datos['iluminacion']}/100\n"
        f"- Balance compositivo: {datos['balance']}/100\n\n"
        "Genera la crítica corta en español."
    )

    try:
        respuesta = cliente.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=prompt_usuario,
            config=types.GenerateContentConfig(
                system_instruction=instruccion_sistema,
                temperature=0.5,
                max_output_tokens=1024,
            ),
        )
    except APIError as error:
        raise ErrorServicioGemini(
            f"Error al consultar Gemini para la crítica: {error}"
        ) from error

    critica = (respuesta.text or "").strip()
    if not critica:
        raise ErrorServicioGemini("Gemini devolvió una crítica vacía.")
    return critica


def generar_ejercicio(metricas: dict[str, Any], critica: str) -> dict[str, str]:
    datos = _normalizar_metricas(metricas)
    cliente = _obtener_cliente()

    instruccion_sistema = (
        "Eres un instructor práctico de dibujo y composición en 'El Espejo del Artista'. "
        "Diseñas ejercicios breves y aplicables de inmediato para estudiantes."
    )

    prompt_usuario = (
        f"Métricas de la obra:\n"
        f"- Contraste: {datos['contraste']}/100\n"
        f"- Iluminación: {datos['iluminacion']}/100\n"
        f"- Balance compositivo: {datos['balance']}/100\n\n"
        f"Crítica previa:\n{critica}\n\n"
        "Propón un ejercicio práctico enfocado en mejorar el aspecto técnico más débil detectado."
    )

    try:
        respuesta = cliente.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=prompt_usuario,
            config=types.GenerateContentConfig(
                system_instruction=instruccion_sistema,
                temperature=0.6,
                max_output_tokens=1024,
                response_mime_type="application/json",
                response_schema=_EsquemaEjercicio,
            ),
        )
    except APIError as error:
        raise ErrorServicioGemini(
            f"Error al consultar Gemini para el ejercicio: {error}"
        ) from error

    ejercicio_parseado = respuesta.parsed
    if ejercicio_parseado is None:
        texto_json = (respuesta.text or "").strip()
        if not texto_json:
            raise ErrorServicioGemini("Gemini devolvió un ejercicio vacío.")
        ejercicio_parseado = _EsquemaEjercicio.model_validate_json(texto_json)

    return {
        "titulo": ejercicio_parseado.titulo.strip()[:100],
        "descripcion": ejercicio_parseado.descripcion.strip(),
    }