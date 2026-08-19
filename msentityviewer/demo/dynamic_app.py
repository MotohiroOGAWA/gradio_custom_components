import gradio as gr
import numpy as np
import pandas as pd
from msentity import MSDataset, PeakSeries

from gradio_msentityviewer import MSEntityViewer


def make_dataset(prefix: str, count: int) -> MSDataset:
    metadata = pd.DataFrame(
        {
            "Name": [f"{prefix}_{i:03d}" for i in range(count)],
            "PrecursorMZ": np.linspace(100, 900, count).round(4),
            "Group": [prefix] * count,
        }
    )
    peak_blocks = [
        np.column_stack(
            [np.linspace(30, 500 + i, 12), np.linspace(5, 100, 12) ** 1.2]
        )
        for i in range(count)
    ]
    return MSDataset(
        metadata,
        PeakSeries(
            np.vstack(peak_blocks),
            np.arange(0, (count + 1) * 12, 12),
        ),
        description=f"Dynamically loaded {prefix} dataset",
    )


datasets = {
    "Dataset A (35 rows)": make_dataset("A", 35),
    "Dataset B (73 rows)": make_dataset("B", 73),
}

with gr.Blocks(title="Dynamic MSEntityViewer", fill_width=True) as demo:
    gr.Markdown("# Create empty, then load or replace an MSDataset")
    with gr.Row():
        choice = gr.Dropdown(list(datasets), value="Dataset A (35 rows)", label="Dataset")
        load = gr.Button("Load / replace", variant="primary")

    viewer = MSEntityViewer(
        value=None,
        page_size=15,
        initial_columns=["Name", "PrecursorMZ"],
    )
    load.click(lambda name: datasets[name], inputs=choice, outputs=viewer)

if __name__ == "__main__":
    demo.launch(server_name="0.0.0.0")
