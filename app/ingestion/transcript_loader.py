import os


def load_transcripts(folder):

    transcripts = []

    for file in os.listdir(folder):

        if file.endswith(".txt"):

            with open(
                os.path.join(folder, file),
                encoding="utf-8"
            ) as f:

                transcripts.append(
                    {
                        "source": file,
                        "text": f.read()
                    }
                )

    return transcripts