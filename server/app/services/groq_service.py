import os
import logging
from groq import Groq
from app.core.config import settings

logger = logging.getLogger(__name__)

class GroqService:
    def __init__(self):
        self.api_key = settings.GROQ_API_KEY or os.getenv("GROQ_API_KEY", "")
        self.model = settings.GROQ_MODEL or "gemma2-9b-it"
        self._init_client()

    def _init_client(self):
        key = self.api_key or os.getenv("GROQ_API_KEY", "")
        if key and not key.startswith("gsk_your_"):
            try:
                self.client = Groq(api_key=key)
            except Exception as e:
                logger.error(f"Error initializing Groq client: {str(e)}")
                self.client = None
        else:
            self.client = None

    def query(self, system_prompt: str, user_prompt: str, json_mode: bool = True) -> str:
        """
        Executes a completion request to Groq using gemma2-9b-it model.
        """
        if not hasattr(self, 'client') or not self.client:
            self._init_client()

        if not self.client:
            logger.warning("Groq API key not set or fallback mode. Using rule-based fallback response.")
            return ""

        try:
            kwargs = {
                "model": self.model,
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                "temperature": 0.1,
                "max_tokens": 2048,
            }
            if json_mode:
                kwargs["response_format"] = {"type": "json_object"}

            response = self.client.chat.completions.create(**kwargs)
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"Error querying Groq API: {str(e)}")
            return ""

groq_service = GroqService()
