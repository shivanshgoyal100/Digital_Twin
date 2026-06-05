from pathlib import Path


def load_tex_files(folder):

    docs = []

    for file in Path(folder).rglob("*.tex"):

        try:

            content = file.read_text(
                encoding="utf-8",
                errors="ignore"
            )

            docs.append(
                {
                    "source": str(file),
                    "text": content
                }
            )

        except Exception:
            pass

    return docs