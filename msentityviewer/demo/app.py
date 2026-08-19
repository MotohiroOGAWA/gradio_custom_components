import gradio as gr
import numpy as np
import pandas as pd
from msentity import MSDataset, PeakSeries

from gradio_msentityviewer import MSEntityViewer


metadata = pd.DataFrame(
    {
        "Name": ["Caffeine", "Benzoic acid", "Glucose"],
        "PrecursorMZ": [195.0877, 121.0295, 179.0561],
        "IonMode": ["POSITIVE", "NEGATIVE", "NEGATIVE"],
        "AdductType": ["[M+H]+", "[M-H]-", "[M-H]-"],
    }
)
peaks = np.array(
    [
        [55.0, 8], [110.071, 24], [138.066, 100], [195.088, 62],
        [51.0, 12], [77.039, 100], [105.034, 48], [121.03, 72],
        [59.013, 22], [71.013, 48], [89.024, 100], [179.056, 33],
    ],
    dtype=float,
)
dataset = MSDataset(
    metadata,
    PeakSeries(peaks, np.array([0, 4, 8, 12])),
    description="Small msentity example",
    tags=["demo"],
)

with gr.Blocks(title="MSEntityViewer demo") as demo:
    gr.Markdown("# msentity spectrum browser")
    MSEntityViewer(dataset, label="Mass spectra", page_size=20)

if __name__ == "__main__":
    demo.launch()
