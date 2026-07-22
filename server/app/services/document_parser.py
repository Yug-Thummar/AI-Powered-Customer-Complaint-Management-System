import io
import PyPDF2
import docx

class DocumentParserService:
    @staticmethod
    def parse_pdf(file_bytes: bytes) -> str:
        try:
            reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
            text = ""
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            return text.strip()
        except Exception as e:
            return f"Error reading PDF: {str(e)}"

    @staticmethod
    def parse_docx(file_bytes: bytes) -> str:
        try:
            doc = docx.Document(io.BytesIO(file_bytes))
            text = [para.text for para in doc.paragraphs if para.text]
            return "\n".join(text)
        except Exception as e:
            return f"Error reading DOCX: {str(e)}"

    @staticmethod
    def parse_txt(file_bytes: bytes) -> str:
        try:
            return file_bytes.decode("utf-8", errors="ignore")
        except Exception as e:
            return f"Error reading TXT: {str(e)}"

    @classmethod
    def extract_text(cls, file_name: str, file_bytes: bytes) -> str:
        name_lower = file_name.lower()
        if name_lower.endswith(".pdf"):
            return cls.parse_pdf(file_bytes)
        elif name_lower.endswith(".docx") or name_lower.endswith(".doc"):
            return cls.parse_docx(file_bytes)
        else:
            return cls.parse_txt(file_bytes)
