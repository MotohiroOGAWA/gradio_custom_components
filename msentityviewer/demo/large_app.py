import gradio as gr
import numpy as np
import pandas as pd
from msentity import MSDataset, PeakSeries

from gradio_msentityviewer import MSEntityViewer


rng = np.random.default_rng(42)
n_spectra = 450
n_peaks = 80
metadata = pd.DataFrame(
    {
        "Name": [f"Compound_{i:04d}" for i in range(n_spectra)],
        "LibraryID": [f"LIB-{100000 + i}" for i in range(n_spectra)],
        "PrecursorMZ": rng.uniform(100, 1200, n_spectra).round(5),
        "IonMode": rng.choice(["POSITIVE", "NEGATIVE"], n_spectra),
        "AdductType": rng.choice(["[M+H]+", "[M-H]-", "[M+Na]+"], n_spectra),
        "Formula": rng.choice(["C8H10N4O2", "C7H6O2", "C6H12O6"], n_spectra),
        "Instrument": rng.choice(["Orbitrap", "Q-TOF", "Triple Quad"], n_spectra),
        "CollisionEnergy": rng.integers(10, 60, n_spectra),
        "RetentionTime": rng.uniform(0.5, 25, n_spectra).round(2),
        "Score": rng.uniform(0.7, 1.0, n_spectra).round(4),
        **{f"ExtraColumn_{i}": rng.integers(0, 1000, n_spectra) for i in range(1, 16)},
    }
)
peak_blocks = []
for _ in range(n_spectra):
    mz = np.sort(rng.uniform(20, 1500, n_peaks))
    intensity = rng.lognormal(3, 1.3, n_peaks)
    intensity = intensity / intensity.max() * 1000
    peak_blocks.append(np.column_stack([mz, intensity]))
dataset = MSDataset(
    metadata,
    PeakSeries(np.vstack(peak_blocks), np.arange(0, (n_spectra + 1) * n_peaks, n_peaks)),
    description="450 spectra × 25 metadata columns",
)

with gr.Blocks(title="Large MSEntityViewer demo") as demo:
    gr.Markdown("# Large dataset test")
    MSEntityViewer(dataset, label="Large spectral library", page_size=20)

if __name__ == "__main__":
    demo.launch(server_name="0.0.0.0")

