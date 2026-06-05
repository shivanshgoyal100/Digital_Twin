import whisper
import numpy as np

# Load the target whisper inference model track once into memory layout workspace
# (Using 'base' or 'tiny' is standard for quick local engineering execution cycles)
model = whisper.load_model("base")

def transcribe_audio(audio_path_or_array) -> str:
    """
    Accepts either a physical string WAV file path location OR a raw normalized 
    float32 numpy array, returning the decoded text string matrix directly.
    """
    try:
        # If your backend passes a string path destination link, we load the array directly
        if isinstance(audio_path_or_array, str):
            # whisper.load_audio extracts data using native tools, but to bypass 
            # the underlying ffmpeg invocation check completely, we can read numpy arrays directly.
            result = model.transcribe(audio_path_or_array, fp16=False)
            return result.get("text", "")
            
        # If it's already a clean numpy data matrix pipeline from our backend engine
        elif isinstance(audio_path_or_array, np.ndarray):
            print("🧠 [Whisper Inference] Parsing raw memory array matrix trace directly...")
            result = model.transcribe(audio_path_or_array, fp16=False)
            return result.get("text", "")
            
    except Exception as err:
        print(f"❌ [Whisper Core Exception Error]: {str(err)}")
        # Ultimate fallback baseline context
        return ""